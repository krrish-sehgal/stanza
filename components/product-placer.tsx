"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { prepareImageFile } from "@/lib/image";
import {
  analyzeScene,
  depthMetersAt,
  focalPx,
  removeByPrompt,
  rowOcclusionDisparity,
  type SceneScan,
} from "@/lib/vision-client";
import type { LampRenderer } from "@/lib/lamp3d";
import {
  BUILTIN_MODEL,
  BUILTIN_MODELS,
  fetchCatalog,
  productDims,
  type CatalogModel,
} from "@/lib/catalog-client";

const BUILTIN_CUTOUT = "/products/lamp.png";
const NEAR_METERS = 1.4;

type Placement = { x: number; y: number };
type HistoryEntry = { image: string; scan: SceneScan | null };

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("image failed to load"));
    img.src = src;
  });
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

// On a flat floor, disparity ≈ k·(row − horizonRow): it hits zero at the true
// horizon. Fit that over the lower (floor) part of the image and extrapolate —
// this finds eye level even when a wall hides the horizon (unlike the floor
// mask's top edge, which is the wall base).
function estimateHorizonFraction(scan: SceneScan): number | null {
  const { width: dw, height: dh, disparity } = scan.depth;
  const start = Math.floor(dh * 0.62);
  const ys: number[] = [];
  const ds: number[] = [];
  for (let y = start; y < dh; y++) {
    const vals: number[] = [];
    for (let x = 0; x < dw; x += 2) vals.push(disparity[y * dw + x]);
    if (!vals.length) continue;
    vals.sort((a, b) => a - b);
    const med = vals[Math.floor(vals.length * 0.5)];
    if (med > 0.02) {
      ys.push(y);
      ds.push(med);
    }
  }
  if (ys.length < 10) return null;
  const n = ys.length;
  let sumY = 0;
  let sumD = 0;
  let sumYY = 0;
  let sumYD = 0;
  for (let i = 0; i < n; i++) {
    sumY += ys[i];
    sumD += ds[i];
    sumYY += ys[i] * ys[i];
    sumYD += ys[i] * ds[i];
  }
  const denom = n * sumYY - sumY * sumY;
  if (Math.abs(denom) < 1e-6) return null;
  const a = (n * sumYD - sumY * sumD) / denom;
  const b = (sumD - a * sumY) / n;
  // Disparity must increase downward (a > 0); horizon is where it reaches 0.
  if (!(a > 1e-6)) return null;
  const yh = -b / a;
  if (!Number.isFinite(yh)) return null;
  const frac = yh / dh;
  if (frac < 0.05 || frac > 0.95) return null;
  return frac;
}


// biased to the nearest surface so a single bad pixel (wall/background at edges)
// can't make the object collapse. Falls back to null when depth is unusable.
function floorMetersAt(scan: SceneScan, x01: number, y01: number): number | null {
  const near = scan.floor.nearDisparity;
  if (near <= 0.01) return null;
  const { width: dw, height: dh, disparity } = scan.depth;
  const cx = Math.min(dw - 1, Math.max(0, Math.round(x01 * dw)));
  const cy = Math.min(dh - 1, Math.max(0, Math.round(y01 * dh)));
  const nx = Math.max(2, Math.round(dw * 0.08));
  const ny = Math.max(1, Math.round(dh * 0.02));
  const vals: number[] = [];
  for (let y = Math.max(0, cy - ny); y <= Math.min(dh - 1, cy + ny); y++) {
    for (let x = Math.max(0, cx - nx); x <= Math.min(dw - 1, cx + nx); x++) {
      vals.push(disparity[y * dw + x]);
    }
  }
  if (!vals.length) return null;
  vals.sort((a, b) => a - b);
  const disp = vals[Math.floor(vals.length * 0.7)];
  if (disp <= 0.01) return null;
  return depthMetersAt(near, disp);
}

export default function ProductPlacer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const roomRef = useRef<HTMLImageElement | null>(null);
  const productRef = useRef<HTMLImageElement | null>(null);
  const rendererRef = useRef<LampRenderer | null>(null);
  const dragRef = useRef<{ offX: number; offY: number } | null>(null);

  const [ready, setReady] = useState(0);
  const [hasImage, setHasImage] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preparing, setPreparing] = useState(false);
  const [roomDataUrl, setRoomDataUrl] = useState<string | null>(null);
  const [past, setPast] = useState<HistoryEntry[]>([]);
  const [future, setFuture] = useState<HistoryEntry[]>([]);

  const [removePrompt, setRemovePrompt] = useState("");
  const [promptRemoving, setPromptRemoving] = useState(false);
  const [editNote, setEditNote] = useState<string | null>(null);

  const [placement, setPlacement] = useState<Placement>({ x: 0.5, y: 0.82 });
  const [width01, setWidth01] = useState(0.16);
  const [nudge, setNudge] = useState(1);
  const [tiltDeg, setTiltDeg] = useState<number | null>(null);
  const [lens, setLens] = useState<"normal" | "wide">("normal");
  const lensScale = lens === "wide" ? 0.48 : 1;
  const [eyeHeight, setEyeHeight] = useState(1.4);
  const [flip, setFlip] = useState(false);
  const [shadow, setShadow] = useState(true);
  const [hover, setHover] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [placed, setPlaced] = useState(true);

  const [scan, setScan] = useState<SceneScan | null>(null);
  const [scanning, setScanning] = useState(false);
  const depthAware = true;

  const [models, setModels] = useState<CatalogModel[]>([...BUILTIN_MODELS]);
  const [selectedKey, setSelectedKey] = useState<string>(BUILTIN_MODELS[0].key);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogConfigured, setCatalogConfigured] = useState(false);
  const [query, setQuery] = useState("");

  const [readyKey, setReadyKey] = useState<string | null>(null);
  const [rendererVersion, setRendererVersion] = useState(0);
  const [use3D, setUse3D] = useState(true);
  const [yaw, setYaw] = useState(0);
  const [spriteImg, setSpriteImg] = useState<HTMLImageElement | null>(null);

  const activeModel =
    models.find((m) => m.key === selectedKey) ?? BUILTIN_MODEL;
  const dims = productDims(activeModel);
  const heightM = dims.heightCm / 100;
  const rendererReady = readyKey === activeModel.key;

  // Estimate the room photo's camera pitch from its horizon line (degrees).
  // A manual tilt override can replace it per photo.
  // Prefer the horizon inferred from the floor's depth gradient; fall back to
  // the depth service's estimator. A manual tilt override can replace it.
  const horizonFrac = useMemo(() => {
    if (!scan) return 0.5;
    const est = estimateHorizonFraction(scan);
    const f = est ?? scan.floor.horizonY;
    if (!Number.isFinite(f) || f <= 0.02 || f >= 0.98) return 0.5;
    return f;
  }, [scan]);

  const autoPitchDeg = useMemo(() => {
    if (!scan) return 9;
    const W = scan.imageWidth || 1;
    const H = scan.imageHeight || 1;
    const f = focalPx(W) * lensScale;
    const horizonPx = horizonFrac * H;
    const cy = 0.5 * H;
    const raw = Math.atan2(cy - horizonPx, f);
    return Math.min(32, Math.max(0, (raw * 180) / Math.PI));
  }, [scan, horizonFrac, lensScale]);
  const effectivePitchDeg = tiltDeg ?? autoPitchDeg;
  const cameraPitch = (effectivePitchDeg * Math.PI) / 180;

  useEffect(() => {
    void loadImage(BUILTIN_CUTOUT)
      .then((img) => {
        productRef.current = img;
        setReady((v) => v + 1);
      })
      .catch(() => null);
  }, []);

  useEffect(() => {
    let cancelled = false;
    void fetchCatalog().then(({ configured, models: list }) => {
      if (cancelled) return;
      setCatalogConfigured(configured);
      setModels([...BUILTIN_MODELS, ...list]);
      setCatalogLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const key = activeModel.key;
    void import("@/lib/lamp3d")
      .then((m) => m.createLampRenderer(activeModel.url, heightM))
      .then((r) => {
        if (cancelled) {
          r.dispose();
          return;
        }
        rendererRef.current?.dispose();
        rendererRef.current = r;
        setSpriteImg(null);
        setReadyKey(key);
        setRendererVersion((v) => v + 1);
        if (activeModel.key !== BUILTIN_MODEL.key) setUse3D(true);
        if (!activeModel.builtin && !r.usedModel) {
          setEditNote("Couldn't load that model — check the S3 CORS settings.");
        }
      })
      .catch(() => null);
    return () => {
      cancelled = true;
    };
  }, [activeModel.url, activeModel.builtin, activeModel.key, heightM]);

  useEffect(
    () => () => {
      rendererRef.current?.dispose();
      rendererRef.current = null;
    },
    [],
  );

  // Apply the estimated/manual camera pitch without reloading the model.
  useEffect(() => {
    if (!rendererReady) return;
    rendererRef.current?.setPitch(cameraPitch);
  }, [cameraPitch, rendererReady]);

  useEffect(() => {
    if (!use3D || !rendererReady) return;
    const r = rendererRef.current;
    if (!r) return;
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (!cancelled) setSpriteImg(img);
    };
    try {
      img.src = r.renderSprite(yaw);
    } catch {
      /* keep previous sprite */
    }
    return () => {
      cancelled = true;
    };
  }, [use3D, rendererReady, yaw, rendererVersion, cameraPitch]);

  const computeGeom = useCallback(
    (W: number, H: number) => {
      const product = use3D && spriteImg ? spriteImg : productRef.current;
      const aspect =
        product?.naturalWidth && product?.naturalHeight
          ? product.naturalWidth / product.naturalHeight
          : 0.494;
      let widthPx = width01 * W;
      let meters: number | null = null;
      if (depthAware && scan && scan.floor.nearDisparity > 0.01) {
        const realW = dims.widthCm / 100;
        const dy = placement.y * H - horizonFrac * H; // pixels below the horizon
        if (dy > 2) {
          // Floor-plane model: apparent size follows the ground plane geometry
          // (how far the base sits below the horizon) and the camera height —
          // smooth and "wall-aware", not a noisy single-pixel depth read.
          meters = clamp((eyeHeight * focalPx(W) * lensScale) / dy, 0.5, 12);
          widthPx = ((realW * dy) / eyeHeight) * nudge;
        } else {
          const m = floorMetersAt(scan, placement.x, placement.y);
          if (m !== null) {
            meters = clamp(m, 0.6, 8);
            widthPx = (focalPx(W) * lensScale * realW) / meters * nudge;
          }
        }
      }
      widthPx = clamp(widthPx, W * 0.06, W * 0.72);
      const heightPx = widthPx / aspect;
      const cx = placement.x * W;
      const baseY = clamp(placement.y * H, heightPx, H);
      return { widthPx, heightPx, cx, baseY, meters, aspect };
    },
    [placement, width01, nudge, depthAware, scan, use3D, spriteImg, dims.widthCm, lensScale, horizonFrac, eyeHeight],
  );

  const paint = useCallback(
    (ctx: CanvasRenderingContext2D, W: number, H: number, showHandles: boolean) => {
      if (!placed) return;

      const product =
        use3D && spriteImg
          ? spriteImg
          : activeModel.key === BUILTIN_MODEL.key
            ? productRef.current
            : null;
      if (!product) return;

      const { widthPx, heightPx, cx, baseY, meters } = computeGeom(W, H);

      if (shadow) {
        const dist = meters ?? 1;
        ctx.save();
        ctx.globalAlpha = clamp(0.4 - (dist - 0.4) * 0.08, 0.12, 0.4);
        ctx.filter = `blur(${Math.max(3, widthPx * 0.03)}px)`;
        ctx.fillStyle = "#000";
        ctx.beginPath();
        ctx.ellipse(cx, baseY - heightPx * 0.01, widthPx * 0.46, heightPx * 0.05, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      const off = document.createElement("canvas");
      off.width = Math.max(2, Math.round(widthPx));
      off.height = Math.max(2, Math.round(heightPx));
      const octx = off.getContext("2d")!;
      if (flip) {
        octx.translate(off.width, 0);
        octx.scale(-1, 1);
      }
      octx.drawImage(product, 0, 0, off.width, off.height);

      if (depthAware && scan && meters !== null && scan.floor.nearDisparity > 0.01) {
        const near = scan.floor.nearDisparity;
        const w01 = widthPx / W;
        const rowStep = 2;
        for (let ry = 0; ry < off.height; ry += rowStep) {
          const t = (off.height - ry) / off.height;
          const rowY01 = (baseY - t * heightPx) / H;
          const rowDepthM = meters + t * (dims.widthCm / 100) * 0.8;
          const dProd = (near * NEAR_METERS) / Math.max(rowDepthM, 1e-3);
          const sceneD = rowOcclusionDisparity(scan.depth, placement.x, w01, rowY01);
          if (sceneD > dProd * 1.12) octx.clearRect(0, ry, off.width, rowStep);
        }
      }

      ctx.drawImage(off, cx - off.width / 2, baseY - off.height, off.width, off.height);

      if (showHandles) {
        ctx.save();
        ctx.strokeStyle = "rgba(201,111,74,0.9)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 4]);
        ctx.strokeRect(cx - widthPx / 2, baseY - heightPx, widthPx, heightPx);
        ctx.setLineDash([]);
        ctx.fillStyle = "rgba(201,111,74,0.95)";
        ctx.beginPath();
        ctx.arc(cx, baseY, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    },
    [computeGeom, flip, shadow, depthAware, scan, placement.x, use3D, spriteImg, activeModel.key, dims.widthCm, placed],
  );

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const room = roomRef.current;
    if (!canvas || !room) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(room, 0, 0, canvas.width, canvas.height);
    paint(ctx, canvas.width, canvas.height, hover || dragging);
  }, [paint, hover, dragging]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const room = roomRef.current;
    if (!canvas || !room) return;
    const maxW = 1600;
    const s = Math.min(1, maxW / room.naturalWidth);
    canvas.width = Math.round(room.naturalWidth * s);
    canvas.height = Math.round(room.naturalHeight * s);
    draw();
  }, [ready, draw]);

  useEffect(() => {
    draw();
  }, [draw]);

  const applyEdited = useCallback(async (dataUrl: string, scanToSet?: SceneScan | null) => {
    const img = await loadImage(dataUrl);
    roomRef.current = img;
    setRoomDataUrl(dataUrl);
    setReady((v) => v + 1);
    if (scanToSet !== undefined) {
      setScan(scanToSet);
      return;
    }
    setScanning(true);
    const s = await analyzeScene(dataUrl).catch(() => null);
    if (s) setScan(s);
    setScanning(false);
  }, []);

  const onUpload = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    setEditNote(null);
    setPreparing(true);
    try {
      const dataUrl = await prepareImageFile(file);
      const img = await loadImage(dataUrl);
      roomRef.current = img;
      setRoomDataUrl(dataUrl);
      setHasImage(true);
      setPast([]);
      setFuture([]);
      setScan(null);
      setPlaced(true);
      setReady((v) => v + 1);
      setPreparing(false);
      setScanning(true);
      void analyzeScene(dataUrl)
        .then((s) => setScan(s))
        .catch(() => null)
        .finally(() => setScanning(false));
    } catch (err) {
      console.error("Room photo upload failed:", err);
      setPreparing(false);
      setError(
        err instanceof Error ? err.message : "Couldn't open that image. Try a JPG or PNG.",
      );
    }
  };

  const removeThing = async () => {
    const thing = removePrompt.trim();
    if (!roomDataUrl || !thing || promptRemoving) return;
    const prev: HistoryEntry = { image: roomDataUrl, scan };
    setPromptRemoving(true);
    setEditNote(null);
    try {
      const out = await removeByPrompt(roomDataUrl, thing);
      setPast((p) => [...p.slice(-19), prev]);
      setFuture([]);
      setRemovePrompt("");
      await applyEdited(out);
    } catch (err) {
      setEditNote(`Removal failed — ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setPromptRemoving(false);
    }
  };

  const undo = async () => {
    if (!past.length || promptRemoving) return;
    const prev = past[past.length - 1];
    const current: HistoryEntry = { image: roomDataUrl ?? prev.image, scan };
    setPast((p) => p.slice(0, -1));
    setFuture((f) => [current, ...f]);
    await applyEdited(prev.image, prev.scan);
  };

  const redo = async () => {
    if (!future.length || promptRemoving) return;
    const next = future[0];
    const current: HistoryEntry = { image: roomDataUrl ?? next.image, scan };
    setFuture((f) => f.slice(1));
    setPast((p) => [...p, current]);
    await applyEdited(next.image, next.scan);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const { widthPx, heightPx, cx, baseY } = computeGeom(canvas.width, canvas.height);
    const inside =
      Math.abs(e.clientX - rect.left - cx) <= widthPx / 2 + 14 &&
      e.clientY - rect.top >= baseY - heightPx - 14 &&
      e.clientY - rect.top <= baseY + 14;

    (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
    dragRef.current = inside
      ? { offX: placement.x - px, offY: placement.y - py }
      : { offX: 0, offY: 0 };
    setDragging(true);
    if (!inside) setPlacement({ x: clamp(px, 0.03, 0.97), y: clamp(py, 0.02, 1) });
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!dragRef.current) {
      const { widthPx, heightPx, cx, baseY } = computeGeom(canvas.width, canvas.height);
      const inside =
        Math.abs(e.clientX - rect.left - cx) <= widthPx / 2 + 14 &&
        e.clientY - rect.top >= baseY - heightPx - 14 &&
        e.clientY - rect.top <= baseY + 14;
      setHover(inside);
      return;
    }
    if (!(e.buttons & 1)) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setPlacement({
      x: clamp(px + dragRef.current.offX, 0.03, 0.97),
      y: clamp(py + dragRef.current.offY, 0.02, 1),
    });
  };

  const endDrag = () => {
    dragRef.current = null;
    setDragging(false);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onWheel = (e: WheelEvent) => {
      if (!roomRef.current) return;
      e.preventDefault();
      if (depthAware && scan) {
        setNudge((n) => clamp(n * (1 - e.deltaY * 0.0012), 0.4, 2));
      } else {
        setWidth01((w) => clamp(w * (1 - e.deltaY * 0.0012), 0.04, 0.95));
      }
    };
    canvas.addEventListener("wheel", onWheel, { passive: false });
    return () => canvas.removeEventListener("wheel", onWheel);
  }, [depthAware, scan]);

  const download = () => {
    const canvas = canvasRef.current;
    const room = roomRef.current;
    if (!canvas || !room) return;
    const off = document.createElement("canvas");
    off.width = canvas.width;
    off.height = canvas.height;
    const octx = off.getContext("2d");
    if (!octx) return;
    octx.drawImage(room, 0, 0, off.width, off.height);
    paint(octx, off.width, off.height, false);
    off.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "stanza-placement.png";
      a.click();
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  const depthAvailable = !!scan && scan.floor.nearDisparity > 0.01;
  const spriteLoading = hasImage && use3D && !spriteImg && activeModel.key !== BUILTIN_MODEL.key;

  return (
    <div
      className="w-full"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        if (!hasImage) void onUpload(e.dataTransfer.files?.[0]);
      }}
    >
      {error && (
        <div className="mb-3 rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
        <aside className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-line bg-panel">
          <div className="flex items-center gap-4 border-b border-line px-4 py-3 text-sm">
            <span className="flex items-center gap-1.5 font-medium text-foreground">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
              </svg>
              Add
            </span>
            <span className="text-muted">List</span>
            <span className="text-muted">Favorites</span>
          </div>
          <div className="p-3">
            <div className="flex items-center gap-2 rounded-full border border-line bg-panel-2 px-3 py-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="text-muted">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search…"
                className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
              />
            </div>
          </div>
          <div className="flex-1 space-y-1 overflow-y-auto px-3 pb-3" style={{ maxHeight: "62vh" }}>
            {models
              .filter((m) => m.name.toLowerCase().includes(query.trim().toLowerCase()))
              .map((model) => {
                const active = model.key === selectedKey;
                return (
                  <button
                    key={model.key}
                    onClick={() => {
                      if (model.key === selectedKey) {
                        setPlaced((p) => !p);
                      } else {
                        setSelectedKey(model.key);
                        setPlaced(true);
                      }
                      setEditNote(null);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl border px-2.5 py-2 text-left transition ${
                      active ? "border-accent bg-accent-soft" : "border-transparent hover:bg-panel-2"
                    }`}
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${
                        active ? "bg-accent text-background" : "bg-panel-2 text-accent"
                      }`}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <path d="M12 3 3 8v8l9 5 9-5V8l-9-5Z" strokeLinejoin="round" />
                        <path d="M3 8l9 5 9-5M12 13v8" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm text-foreground">{model.name}</span>
                      <span className="block text-[11px] text-muted">
                        {model.builtin ? "Built-in" : "Catalogue"}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] ${
                        active ? "border-accent text-accent" : "border-line text-muted"
                      }`}
                    >
                      {active ? (placed ? "Remove" : "Add") : "Add"}
                    </span>
                  </button>
                );
              })}
            {catalogLoading && <p className="px-1 pt-2 text-xs text-muted">Loading models…</p>}
            {!catalogLoading && !catalogConfigured && (
              <p className="px-1 pt-2 text-[11px] text-muted">
                S3 not connected — showing the built-in model.
              </p>
            )}
          </div>
        </aside>

        <section className="min-w-0 space-y-3">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-panel">
        <canvas
          ref={canvasRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={() => setHover(false)}
          className={`mx-auto block h-auto max-h-[64vh] w-auto touch-none object-contain ${
            hasImage
              ? hover || dragging
                ? "cursor-grabbing"
                : "cursor-grab"
              : ""
          }`}
          style={{ display: hasImage ? "block" : "none" }}
        />

        {!hasImage && (
          <label
            onDragOver={(e) => {
              e.preventDefault();
            }}
            onDrop={(e) => {
              e.preventDefault();
              void onUpload(e.dataTransfer.files?.[0]);
            }}
            className="flex min-h-[46vh] cursor-pointer flex-col items-center justify-center gap-3 p-10 text-center"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-accent">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <circle cx="9" cy="10" r="1.6" />
                <path d="m4 18 5-4 4 3 3-2 4 3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="font-display text-lg">Drop in your room photo</span>
            <span className="max-w-sm text-sm text-muted">
              Click to choose, or drag a photo here. JPG, PNG or HEIC.
            </span>
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => void onUpload(e.target.files?.[0])}
            />
          </label>
        )}

        {preparing && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-panel/80 backdrop-blur-sm">
            <span className="rounded-full bg-panel px-5 py-2 text-sm text-muted">
              Preparing photo…
            </span>
          </div>
        )}

        {hasImage && (
          <>
            <div className="absolute right-3 top-3 flex flex-wrap items-center justify-end gap-2">
              <label className="cursor-pointer rounded-full border border-line bg-background/70 px-4 py-1.5 text-xs backdrop-blur transition hover:border-accent">
                Change photo
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => void onUpload(e.target.files?.[0])}
                />
              </label>
              <button
                onClick={download}
                className="rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-background transition hover:brightness-110"
              >
                Download
              </button>
            </div>

            {scanning && (
              <>
                <div className="scanline" />
                <div className="absolute inset-x-0 bottom-4 flex justify-center">
                  <span className="rounded-full bg-panel px-5 py-2 text-sm text-muted">
                    Estimating depth on-device…
                  </span>
                </div>
              </>
            )}

            {spriteLoading && !scanning && (
              <div className="absolute inset-x-0 bottom-4 flex justify-center">
                <span className="rounded-full bg-panel px-5 py-2 text-sm text-muted">
                  Preparing 3D model…
                </span>
              </div>
            )}
          </>
        )}
      </div>

      {hasImage && (
        <>
          <div className="mt-3 rounded-2xl border border-line bg-panel p-3">
            <div className="flex flex-wrap items-center gap-2">
              <input
                value={removePrompt}
                onChange={(e) => setRemovePrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") void removeThing();
                }}
                placeholder="Remove what? e.g. chair, clutter, cable"
                className="min-w-48 flex-1 rounded-xl border border-line bg-panel-2 px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
              />
              <button
                onClick={() => void removeThing()}
                disabled={promptRemoving || !removePrompt.trim()}
                className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-background transition hover:brightness-110 disabled:opacity-50"
              >
                {promptRemoving ? "Removing…" : "Remove"}
              </button>
              <button
                onClick={() => void undo()}
                disabled={past.length === 0 || promptRemoving}
                className="rounded-full border border-line px-4 py-2 text-sm text-muted transition hover:border-accent hover:text-accent disabled:opacity-40"
              >
                ↩ Undo
              </button>
              <button
                onClick={() => void redo()}
                disabled={future.length === 0 || promptRemoving}
                className="rounded-full border border-line px-4 py-2 text-sm text-muted transition hover:border-accent hover:text-accent disabled:opacity-40"
              >
                ↪ Redo
              </button>
            </div>
            {editNote && <p className="mt-2 text-xs text-accent">{editNote}</p>}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted">
            <label className="flex min-w-52 flex-1 items-center gap-2">
              {depthAvailable && depthAware ? "Size nudge" : "Size"}
              {depthAvailable && depthAware ? (
                <input
                  type="range"
                  min={0.4}
                  max={2}
                  step={0.01}
                  value={nudge}
                  onChange={(e) => setNudge(Number(e.target.value))}
                  className="w-full accent-[var(--accent)]"
                />
              ) : (
                <input
                  type="range"
                  min={0.04}
                  max={0.95}
                  step={0.005}
                  value={width01}
                  onChange={(e) => setWidth01(Number(e.target.value))}
                  className="w-full accent-[var(--accent)]"
                />
              )}
            </label>
            <label className="flex min-w-44 flex-1 items-center gap-2">
              Eye height {eyeHeight.toFixed(2)}m
              <input
                type="range"
                min={0.8}
                max={2}
                step={0.05}
                value={eyeHeight}
                onChange={(e) => setEyeHeight(Number(e.target.value))}
                className="w-full accent-[var(--accent)]"
              />
            </label>
            {use3D && (
              <label className="flex min-w-40 flex-1 items-center gap-2">
                Rotate
                <input
                  type="range"
                  min={0}
                  max={360}
                  step={1}
                  value={yaw}
                  onChange={(e) => setYaw(Number(e.target.value))}
                  className="w-full accent-[var(--accent)]"
                />
              </label>
            )}
            <label className="flex min-w-44 flex-1 items-center gap-2">
              Tilt {Math.round(effectivePitchDeg)}°
              <input
                type="range"
                min={-10}
                max={40}
                step={1}
                value={Math.round(effectivePitchDeg)}
                onChange={(e) => setTiltDeg(Number(e.target.value))}
                className="w-full accent-[var(--accent)]"
              />
            </label>
            {tiltDeg !== null && (
              <button
                onClick={() => setTiltDeg(null)}
                className="rounded-full border border-line px-4 py-1.5 text-xs text-muted transition hover:text-foreground"
              >
                Auto tilt
              </button>
            )}
            <button
              onClick={() => setLens((l) => (l === "normal" ? "wide" : "normal"))}
              className={`rounded-full border px-4 py-1.5 text-xs transition ${
                lens === "wide"
                  ? "border-accent text-accent"
                  : "border-line text-muted hover:text-foreground"
              }`}
            >
              Lens: {lens === "wide" ? "Ultra-wide" : "Normal"}
            </button>
            <button
              onClick={() => setFlip((f) => !f)}
              className={`rounded-full border px-4 py-1.5 text-xs transition ${
                flip ? "border-accent text-accent" : "border-line text-muted hover:text-foreground"
              }`}
            >
              Mirror
            </button>
            <button
              onClick={() => setShadow((s) => !s)}
              className={`rounded-full border px-4 py-1.5 text-xs transition ${
                shadow ? "border-accent text-accent" : "border-line text-muted hover:text-foreground"
              }`}
            >
              Shadow
            </button>
            <button
              onClick={() => setUse3D((v) => !v)}
              disabled={!rendererReady || activeModel.key !== BUILTIN_MODEL.key}
              className={`rounded-full border px-4 py-1.5 text-xs transition disabled:opacity-40 ${
                use3D ? "border-accent text-accent" : "border-line text-muted hover:text-foreground"
              }`}
            >
              {use3D ? "3D on" : "3D model"}
            </button>
            <button
              onClick={() => {
                setPlacement({ x: 0.5, y: 0.82 });
                setWidth01(0.16);
                setNudge(1);
                setFlip(false);
                setYaw(0);
                setTiltDeg(null);
                setLens("normal");
                setEyeHeight(1.4);
              }}
              className="rounded-full border border-line px-4 py-1.5 text-xs text-muted transition hover:text-foreground"
            >
              Reset
            </button>
          </div>

          {scan && scan.floor && (
            <p className="text-[11px] text-muted">
              Auto view: <span className="text-foreground">{Math.round(autoPitchDeg)}°</span> ·
              horizon at {Math.round(horizonFrac * 100)}% of image height
              {tiltDeg !== null ? " · manual tilt on" : ""}
            </p>
          )}
        </>
      )}
        </section>
      </div>
    </div>
  );
}
