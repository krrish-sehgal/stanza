export const VITRA_BRAND = "VITRA";

export type VitraProduct = {
  slug: string;
  name: string;
  designer: string;
  category: "Seating" | "Tables" | "Storage" | "Lighting" | "Outdoor";
  year: string;
  price: number;
  tint: [string, string];
  blurb: string;
  colors: { name: string; hex: string }[];
  specs: { label: string; value: string }[];
};

export const VITRA_CATEGORIES: ("All" | VitraProduct["category"])[] = [
  "All",
  "Seating",
  "Tables",
  "Storage",
  "Lighting",
  "Outdoor",
];

export const VITRA_PRODUCTS: VitraProduct[] = [
  {
    slug: "panton-chair",
    name: "Panton Chair",
    designer: "Verner Panton, 1967",
    category: "Seating",
    year: "1967",
    price: 375,
    tint: ["#e7e1d4", "#cdc3b1"],
    blurb:
      "The first chair to be made from a single piece of plastic — a cantilevered, sculptural icon of pop-era design.",
    colors: [
      { name: "Classic Red", hex: "#b5372c" },
      { name: "White", hex: "#efece4" },
      { name: "Mustard", hex: "#c79a3a" },
      { name: "Ocean Blue", hex: "#2f4c63" },
    ],
    specs: [
      { label: "Material", value: "Polypropylene, dyed through" },
      { label: "Dimensions", value: "W 50 × D 61 × H 83 cm" },
      { label: "Seat height", value: "41 cm" },
      { label: "Stackable", value: "Yes, up to 6" },
    ],
  },
  {
    slug: "eames-lounge-chair",
    name: "Lounge Chair & Ottoman",
    designer: "Charles & Ray Eames, 1956",
    category: "Seating",
    year: "1956",
    price: 7900,
    tint: ["#e3ddd2", "#bfb3a0"],
    blurb:
      "A moulded plywood shell cradled in a cast-aluminium frame — the definitive mid-century lounge statement.",
    colors: [
      { name: "Walnut / Black", hex: "#5b4632" },
      { name: "Santos Palisander", hex: "#7a5236" },
      { name: "White Ash", hex: "#d8cbb6" },
    ],
    specs: [
      { label: "Material", value: "Plywood, leather, aluminium" },
      { label: "Dimensions", value: "W 84 × D 85 × H 84 cm" },
      { label: "Seat height", value: "38 cm" },
      { label: "Made in", value: "USA" },
    ],
  },
  {
    slug: "alcove-sofa",
    name: "Alcove Sofa",
    designer: "Ronan & Erwan Bouroullec, 2006",
    category: "Seating",
    year: "2006",
    price: 8500,
    tint: ["#dcdcd6", "#b7b8b1"],
    blurb:
      "A room within a room: a high-backed sofa that carves out a private, sheltered space in open interiors.",
    colors: [
      { name: "Stone", hex: "#c3c1b6" },
      { name: "Charcoal", hex: "#3b3b3b" },
      { name: "Sand", hex: "#cfc2ab" },
    ],
    specs: [
      { label: "Material", value: "Steel, moulded foam, textile" },
      { label: "Dimensions", value: "W 220 × D 95 × H 85 cm" },
      { label: "Seat height", value: "42 cm" },
      { label: "Modules", value: "2 and 3 seat" },
    ],
  },
  {
    slug: "standard-chair",
    name: "Standard Chair",
    designer: "Jean Prouvé, 1934",
    category: "Seating",
    year: "1934",
    price: 990,
    tint: ["#e6e2d8", "#c4bca9"],
    blurb:
      "Prouvé's engineering logic made visible: a thin tube frame meets a robust, load-bearing sheet-metal seat.",
    colors: [
      { name: "Tricorn Black", hex: "#22201d" },
      { name: "Bleu Dynastie", hex: "#3d4b57" },
      { name: "Blanc Colombe", hex: "#e7e2d6" },
    ],
    specs: [
      { label: "Material", value: "Steel tube, sheet steel, oak" },
      { label: "Dimensions", value: "W 42 × D 49 × H 82 cm" },
      { label: "Seat height", value: "46 cm" },
      { label: "Stackable", value: "No" },
    ],
  },
  {
    slug: "hal-chair",
    name: "HAL Chair",
    designer: "Jasper Morrison, 2010",
    category: "Seating",
    year: "2010",
    price: 490,
    tint: ["#e8e6df", "#c9c7bd"],
    blurb:
      "A reduced, quietly precise shell chair — Morrison at his most pragmatic, comfortable and light.",
    colors: [
      { name: "Ice Grey", hex: "#cfd0cb" },
      { name: "Black", hex: "#2a2a2a" },
      { name: "White", hex: "#f0eee7" },
    ],
    specs: [
      { label: "Material", value: "Recycled polypropylene" },
      { label: "Dimensions", value: "W 54 × D 52 × H 79 cm" },
      { label: "Seat height", value: "43 cm" },
      { label: "Stackable", value: "Yes" },
    ],
  },
  {
    slug: "softshell-chair",
    name: "Softshell Chair",
    designer: "Ronan & Erwan Bouroullec, 2008",
    category: "Seating",
    year: "2008",
    price: 1200,
    tint: ["#e1ded6", "#bcb8ac"],
    blurb:
      "An elastic, quilted shell that flexes with the sitter — comfort engineered into a single surface.",
    colors: [
      { name: "Nero", hex: "#2c2b29" },
      { name: "Grey", hex: "#8b8b85" },
      { name: "Brick", hex: "#9a5a48" },
    ],
    specs: [
      { label: "Material", value: "Polyamide, fibreglass, upholstery" },
      { label: "Dimensions", value: "W 56 × D 55 × H 82 cm" },
      { label: "Base", value: "Four-star or cantilever" },
      { label: "Swivel", value: "Optional" },
    ],
  },
  {
    slug: "jugate-table",
    name: "Jugate Table",
    designer: "Jasper Morrison, 2010",
    category: "Tables",
    year: "2010",
    price: 2100,
    tint: ["#e4ddcf", "#c3b69f"],
    blurb:
      "A quiet, well-proportioned table with a slender top and warm solid-wood legs.",
    colors: [
      { name: "Natural Oak", hex: "#c6a882" },
      { name: "Walnut", hex: "#6b4a32" },
      { name: "Black", hex: "#2c2a27" },
    ],
    specs: [
      { label: "Material", value: "Solid wood, MDF top" },
      { label: "Dimensions", value: "W 160 × D 80 × H 74 cm" },
      { label: "Finishes", value: "Oak, walnut, black" },
      { label: "Seats", value: "6" },
    ],
  },
  {
    slug: "suita-sofa",
    name: "Suita Sofa",
    designer: "Antonio Citterio, 2015",
    category: "Seating",
    year: "2015",
    price: 5600,
    tint: ["#dedcd5", "#b9b7ae"],
    blurb:
      "A compact, architectural sofa family with crisp lines and generous, tailored comfort.",
    colors: [
      { name: "Ash", hex: "#b7b2a6" },
      { name: "Petrol", hex: "#31474e" },
      { name: "Cognac", hex: "#9a6a45" },
    ],
    specs: [
      { label: "Material", value: "Upholstery, metal frame" },
      { label: "Dimensions", value: "W 230 × D 92 × H 78 cm" },
      { label: "Seat height", value: "42 cm" },
      { label: "Modules", value: "2, 3 seat, chaise" },
    ],
  },
  {
    slug: "uten-silo",
    name: "Uten.Silo",
    designer: "Dorothee Becker, 1969",
    category: "Storage",
    year: "1969",
    price: 340,
    tint: ["#e9e6dd", "#cbc7bb"],
    blurb:
      "The original wall organiser — a playful landscape of pockets that brought order to everyday things.",
    colors: [
      { name: "White", hex: "#efede6" },
      { name: "Charcoal", hex: "#33322f" },
    ],
    specs: [
      { label: "Material", value: "ABS plastic" },
      { label: "Dimensions", value: "W 52 × H 67 cm" },
      { label: "Mounting", value: "Wall-mounted" },
      { label: "Pockets", value: "25" },
    ],
  },
  {
    slug: "toolbox",
    name: "Toolbox",
    designer: "Arik Levy, 2010",
    category: "Storage",
    year: "2010",
    price: 210,
    tint: ["#e3ddd3", "#c1b8a9"],
    blurb:
      "A modular storage system of trays and boxes that grows and reconfigures with your space.",
    colors: [
      { name: "Black", hex: "#2b2a27" },
      { name: "White", hex: "#eeece4" },
      { name: "Moss", hex: "#5c6b54" },
    ],
    specs: [
      { label: "Material", value: "Powder-coated steel" },
      { label: "Modules", value: "Tray, box, frame" },
      { label: "Stackable", value: "Yes" },
      { label: "Use", value: "Indoor / office" },
    ],
  },
  {
    slug: "akari-lantern",
    name: "Akari Lantern",
    designer: "Studio Vitra, 2021",
    category: "Lighting",
    year: "2021",
    price: 460,
    tint: ["#efe9da", "#d6cdb8"],
    blurb:
      "A soft, sculptural paper lantern that pools warm, diffuse light into a room.",
    colors: [
      { name: "Natural", hex: "#e7dec9" },
      { name: "Ink", hex: "#39362f" },
    ],
    specs: [
      { label: "Material", value: "Washi paper, bamboo" },
      { label: "Dimensions", value: "Ø 40 × H 55 cm" },
      { label: "Bulb", value: "E27, max 60W" },
      { label: "Cable", value: "2.5 m" },
    ],
  },
  {
    slug: "vegetal-chair",
    name: "Vegetal Chair",
    designer: "Ronan & Erwan Bouroullec, 2008",
    category: "Outdoor",
    year: "2008",
    price: 680,
    tint: ["#e2e0d3", "#b9bca6"],
    blurb:
      "An organic, branch-like chair grown from a single moulded part — at home indoors and out.",
    colors: [
      { name: "Moss", hex: "#6f7a58" },
      { name: "Clay", hex: "#b08b6a" },
      { name: "Graphite", hex: "#3a3a38" },
    ],
    specs: [
      { label: "Material", value: "Polyamide (fibreglass)" },
      { label: "Dimensions", value: "W 50 × D 54 × H 82 cm" },
      { label: "Seat height", value: "46 cm" },
      { label: "Weather", value: "Outdoor suitable" },
    ],
  },
];

export function getProduct(slug: string): VitraProduct | undefined {
  return VITRA_PRODUCTS.find((p) => p.slug === slug);
}

export function formatEuro(value: number): string {
  return `€ ${value.toLocaleString("en-GB")}`;
}
