import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductTile } from "@/components/vitra/product-tile";
import {
  VITRA_PRODUCTS,
  formatEuro,
  getProduct,
} from "@/lib/vitra-data";

export const instant = false;

export default async function VitraProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = VITRA_PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category === product.category,
  ).slice(0, 3);
  const fallbackRelated = VITRA_PRODUCTS.filter(
    (p) => p.slug !== product.slug,
  ).slice(0, 3);
  const also = related.length ? related : fallbackRelated;

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8">
      <div className="flex items-center gap-2 text-[12px] text-[#8a877e]">
        <Link href="/vitra" className="hover:text-[#141414]">Home</Link>
        <span>/</span>
        <Link href="/vitra/living" className="hover:text-[#141414]">Living</Link>
        <span>/</span>
        <span className="text-[#3a3a3a]">{product.name}</span>
      </div>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_1fr]">
        {/* Gallery */}
        <div>
          <div
            className="relative aspect-[4/5] w-full overflow-hidden"
            style={{
              background: `linear-gradient(150deg, ${product.tint[0]}, ${product.tint[1]})`,
            }}
          >
            <div className="absolute inset-0 opacity-[0.1] mix-blend-multiply [background-image:radial-gradient(circle_at_50%_35%,#000_0.5px,transparent_0.6px)] [background-size:8px_8px]" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[clamp(22px,4vw,46px)] font-[350] uppercase tracking-[0.3em] text-black/20">
              {product.name.split(" ")[0]}
            </span>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="aspect-square overflow-hidden"
                style={{
                  background: `linear-gradient(${140 + i * 12}deg, ${product.tint[0]}, ${product.tint[1]})`,
                  opacity: 0.9 - i * 0.08,
                }}
              />
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8a877e]">
            {product.category}
          </p>
          <h1 className="mt-2 font-[350] text-[clamp(28px,3.4vw,46px)] leading-[1.02]">
            {product.name}
          </h1>
          <p className="mt-2 text-[14px] text-[#6b6961]">{product.designer}</p>
          <p className="mt-5 text-[18px] text-[#141414]">{formatEuro(product.price)}</p>

          <p className="mt-6 max-w-md text-[14px] leading-relaxed text-[#4c4a43]">
            {product.blurb}
          </p>

          {/* Colours */}
          <div className="mt-7">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#8a877e]">
              Finishes
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {product.colors.map((c) => (
                <div key={c.name} className="flex items-center gap-2">
                  <span
                    className="h-7 w-7 rounded-full border border-black/10"
                    style={{ background: c.hex }}
                  />
                  <span className="text-[12px] text-[#3a3a3a]">{c.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/vitra/design"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#141414] px-6 py-3.5 text-[14px] font-medium text-[#f4f3ef] transition hover:bg-black"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M4 9V4h5M20 15v5h-5M20 9V4h-5M4 15v5h5" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="8" y="8" width="8" height="8" rx="1" />
              </svg>
              Design your room
            </Link>
            <button className="w-full rounded-full border border-[#141414]/25 px-6 py-3.5 text-[14px] font-medium text-[#141414] transition hover:border-[#141414]">
              Add to cart
            </button>
            <a
              href="#specs"
              className="w-full rounded-full border border-transparent px-6 py-2 text-center text-[13px] text-[#6b6961] underline-offset-4 hover:underline"
            >
              Downloads &amp; planning data
            </a>
          </div>

          {/* Specs */}
          <div id="specs" className="mt-10 border-t border-[#dcdad3] pt-6">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#8a877e]">
              Specifications
            </p>
            <dl className="mt-4 divide-y divide-[#e4e1d9]">
              {product.specs.map((s) => (
                <div key={s.label} className="flex justify-between gap-6 py-2.5">
                  <dt className="text-[13px] text-[#6b6961]">{s.label}</dt>
                  <dd className="text-right text-[13px] text-[#141414]">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Related */}
      <section className="mt-24">
        <h2 className="text-[13px] uppercase tracking-[0.2em] text-[#6b6961]">
          You may also like
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {also.map((p) => (
            <ProductTile key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
