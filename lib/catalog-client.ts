export type CatalogModel = {
  key: string;
  name: string;
  url: string;
  size: number;
  builtin?: boolean;
  widthCm?: number;
  heightCm?: number;
};

export type BuiltinModel = CatalogModel & {
  widthCm: number;
  heightCm: number;
  builtin: true;
};

// Built-in product models are served from S3 (public-read) so the app deploys
// without shipping ~165 MB of GLBs in the repo.
const S3_PRODUCTS = "https://stanza-models-301375147921.s3.ap-south-1.amazonaws.com/products";

function builtin(
  key: string,
  name: string,
  file: string,
  widthCm: number,
  heightCm: number,
): BuiltinModel {
  return {
    key,
    name,
    url: `${S3_PRODUCTS}/${file}`,
    size: 0,
    builtin: true,
    widthCm,
    heightCm,
  };
}

export const BUILTIN_MODELS: BuiltinModel[] = [
  builtin("builtin:lamp", "Ceramic Table Lamp", "lamp.glb", 15, 32),
  builtin("builtin:bascule", "Bascule Lowback", "bascule-lowback.glb", 90, 76),
  builtin("builtin:grand-repos", "Grand Repos", "grand-repos.glb", 74, 110),
  builtin("builtin:mikado-armchair", "Mikado Armchair", "mikado-armchair.glb", 59, 81),
  builtin("builtin:courier", "Courier", "courier.glb", 120, 90),
  builtin("builtin:slow-chair", "Slow Chair", "slow-chair.glb", 95, 89),
  builtin("builtin:abalon-sofa", "Abalon Sofa", "abalon-sofa.glb", 220, 108),
  builtin("builtin:acx-soft", "ACX Soft", "acx-soft.glb", 59, 104),
  builtin("builtin:abalon-table", "Abalon Table", "abalon-table.glb", 90, 34),
  builtin("builtin:mynt-soft", "Mynt Soft", "mynt-soft.glb", 69.5, 84.5),
  builtin("builtin:scout-meet", "Scout Meet", "scout-meet.glb", 200, 74),
  builtin("builtin:scout-work", "Scout Work", "scout-work.glb", 137, 130),
  builtin("builtin:acx-pad", "ACX Pad", "acx-pad.glb", 59, 111),
  builtin("builtin:reset-platform", "Reset Platform", "reset-platform.glb", 75, 31.5),
  builtin("builtin:repos", "Repos", "repos.glb", 74, 112),
  builtin("builtin:ea108", "Aluminium Chair EA 108", "ea108.glb", 58, 83),
  builtin("builtin:ea222", "Soft Pad Chair EA 222", "ea222.glb", 65, 100.5),
  builtin("builtin:ea124", "Aluminium Chair EA 124", "ea124.glb", 65, 98.5),
  builtin("builtin:organic-highback", "Organic Highback", "organic-highback.glb", 85, 107),
  builtin("builtin:nelson-bench", "Nelson Bench 1220", "nelson-bench-1220.glb", 122, 35.3),
  builtin("builtin:efc-dsw", "Eames DSW", "efc-dsw.glb", 46.5, 83),
  builtin("builtin:tyde-desk", "Tyde 2 Home Desk", "tyde-2-home-desk.glb", 120, 74),
];

export const BUILTIN_MODEL = BUILTIN_MODELS[0];

function prettyName(fileName: string): string {
  const stripped = fileName
    .replace(/^[0-9a-z]+-[0-9a-z]+-/, "")
    .replace(/\.(glb|gltf)$/i, "")
    .replace(/[-_]+/g, " ")
    .trim();
  return stripped ? stripped.replace(/\b\w/g, (c) => c.toUpperCase()) : "3D model";
}

export function productDims(model: CatalogModel): { widthCm: number; heightCm: number } {
  if (typeof model.widthCm === "number" && typeof model.heightCm === "number") {
    return { widthCm: model.widthCm, heightCm: model.heightCm };
  }
  // Generic default for arbitrary catalogue models; the size nudge corrects it.
  return { widthCm: 55, heightCm: 80 };
}

export async function fetchCatalog(): Promise<{
  configured: boolean;
  models: CatalogModel[];
}> {
  try {
    const res = await fetch("/api/models", { cache: "no-store" });
    const json = (await res.json()) as {
      configured: boolean;
      models: { key: string; name: string; url: string; size: number }[];
    };
    const models = (json.models ?? []).map((m) => ({
      key: m.key,
      name: prettyName(m.name),
      url: m.url,
      size: m.size,
    }));
    return { configured: !!json.configured, models };
  } catch {
    return { configured: false, models: [] };
  }
}
