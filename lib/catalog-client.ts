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

export const BUILTIN_MODELS: BuiltinModel[] = [
  {
    key: "builtin:lamp",
    name: "Ceramic Table Lamp",
    url: "/products/lamp.glb",
    size: 0,
    builtin: true,
    widthCm: 15,
    heightCm: 32,
  },
  {
    key: "builtin:bascule",
    name: "Bascule Lowback",
    url: "/products/bascule-lowback.glb",
    size: 0,
    builtin: true,
    widthCm: 90,
    heightCm: 76,
  },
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
