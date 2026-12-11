import Link from "next/link";
import { formatEuro, type VitraProduct } from "@/lib/vitra-data";

export function ProductTile({
  product,
  size = "default",
}: {
  product: VitraProduct;
  size?: "default" | "large";
}) {
  return (
    <Link href={`/vitra/product/${product.slug}`} className="group block">
      <div
        className={`relative overflow-hidden ${
          size === "large" ? "aspect-[4/5]" : "aspect-[3/4]"
        }`}
        style={{
          background: `linear-gradient(150deg, ${product.tint[0]}, ${product.tint[1]})`,
        }}
      >
        <div className="absolute inset-0 opacity-[0.12] mix-blend-multiply [background-image:radial-gradient(circle_at_50%_35%,#000_0.5px,transparent_0.6px)] [background-size:7px_7px]" />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-[350] uppercase tracking-[0.28em] text-black/25 [font-size:clamp(14px,2vw,22px)]">
          {product.name.split(" ")[0]}
        </span>
        <span className="absolute bottom-3 right-3 rounded-full bg-black/0 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-black/0 transition group-hover:bg-black/80 group-hover:text-white">
          View →
        </span>
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <p className="text-[15px] leading-tight text-[#141414]">{product.name}</p>
          <p className="mt-0.5 text-[12px] text-[#7a7871]">{product.designer}</p>
        </div>
        <p className="shrink-0 text-[13px] text-[#141414]">{formatEuro(product.price)}</p>
      </div>
    </Link>
  );
}
