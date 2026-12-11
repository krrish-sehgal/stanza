import Link from "next/link";
import { ProductTile } from "@/components/vitra/product-tile";
import { VITRA_PRODUCTS } from "@/lib/vitra-data";

export default function VitraHome() {
  const featured = VITRA_PRODUCTS[0];
  const newReleases = VITRA_PRODUCTS.slice(1, 5);
  const classics = VITRA_PRODUCTS.slice(5, 9);

  return (
    <div className="bg-white">
      {/* Hero — full-bleed photographic */}
      <section className="relative h-[calc(100vh-114px)] min-h-[560px] w-full overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 100% at 32% 18%, #565b60 0%, #33383d 42%, #1b1e21 100%)",
          }}
        />
        {/* bokeh */}
        <div className="absolute right-[16%] top-[26%] h-24 w-24 rounded-full bg-[#d8c79a]/35 blur-[3px]" />
        <div className="absolute right-[10%] top-[40%] h-14 w-14 rounded-full bg-[#d8c79a]/25 blur-[2px]" />
        <div className="absolute right-[23%] top-[48%] h-10 w-10 rounded-full bg-[#d8c79a]/20 blur-[2px]" />
        <div className="absolute right-[30%] top-[60%] h-16 w-16 rounded-full bg-[#d8c79a]/15 blur-[3px]" />
        {/* texture */}
        <div
          className="absolute inset-0 opacity-[0.14] mix-blend-overlay"
          style={{
            backgroundImage: "radial-gradient(#fff 0.5px, transparent 0.6px)",
            backgroundSize: "4px 4px",
          }}
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
          <h1 className="font-serif text-[clamp(34px,5.2vw,70px)] font-normal leading-[1.05] tracking-[-0.01em] drop-shadow-sm">
            {featured.name} Classic Gold
          </h1>
          <p className="mt-4 text-[clamp(16px,1.7vw,22px)] font-light text-white/90">
            Limited Edition 2026
          </p>
          <div className="mt-10 h-px w-44 bg-white/55" />
          <Link
            href={`/vitra/product/${featured.slug}`}
            className="mt-5 text-[17px] text-white underline-offset-8 transition hover:underline"
          >
            Buy now
          </Link>
        </div>

        <div className="absolute bottom-8 left-6 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 text-[11px] text-white">
            00
          </span>
          <span className="h-px w-10 bg-white/40" />
        </div>
      </section>

      {/* New releases */}
      <section className="mx-auto max-w-[1600px] px-6 pt-16">
        <div className="flex items-end justify-between">
          <h2 className="text-[13px] uppercase tracking-[0.18em] text-[#6b6b6b]">New releases</h2>
          <Link href="/vitra/living" className="text-[13px] text-[#1d1d1d] underline-offset-4 hover:underline">
            View all
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {newReleases.map((p) => (
            <ProductTile key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Editorial split */}
      <section className="mx-auto mt-20 max-w-[1600px] px-6">
        <div className="grid items-stretch overflow-hidden border border-[#ececec] lg:grid-cols-2">
          <div
            className="relative min-h-[420px]"
            style={{ background: "linear-gradient(160deg, #cfc7b8, #a99c86)" }}
          >
            <div
              className="absolute inset-0 opacity-[0.12] mix-blend-multiply"
              style={{
                backgroundImage: "radial-gradient(#000 0.6px, transparent 0.7px)",
                backgroundSize: "9px 9px",
              }}
            />
          </div>
          <div className="flex flex-col justify-center bg-[#f6f5f2] p-8 sm:p-14">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#9a9a9a]">The Vitra story</p>
            <h3 className="mt-4 max-w-md font-serif text-[clamp(26px,3vw,42px)] font-normal leading-[1.08]">
              Design that outlives trends.
            </h3>
            <p className="mt-5 max-w-md text-[14px] leading-relaxed text-[#5c5c5c]">
              For over sixty years Vitra has worked with the world&apos;s most influential
              designers — the Eameses, Prouvé, Panton, Morrison — to make objects that
              improve with age and stay in families for generations.
            </p>
            <Link
              href="/vitra/living"
              className="mt-7 w-fit border-b border-[#0d0d0d] pb-1 text-[13px] text-[#0d0d0d] transition hover:opacity-60"
            >
              Explore collections
            </Link>
          </div>
        </div>
      </section>

      {/* Classics */}
      <section className="mx-auto max-w-[1600px] px-6 pt-20">
        <div className="flex items-end justify-between">
          <h2 className="text-[13px] uppercase tracking-[0.18em] text-[#6b6b6b]">Classics</h2>
          <Link href="/vitra/living" className="text-[13px] text-[#1d1d1d] underline-offset-4 hover:underline">
            View all
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {classics.map((p) => (
            <ProductTile key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto mt-20 max-w-[1600px] px-6">
        <div className="grid gap-6 border-y border-[#ececec] py-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h3 className="font-serif text-[clamp(24px,2.6vw,36px)] leading-tight">Stay in the loop.</h3>
            <p className="mt-2 max-w-md text-[13px] text-[#6b6b6b]">
              New releases, stories and events — a few times a year, never more.
            </p>
          </div>
          <div className="flex w-full max-w-md gap-2 lg:ml-auto">
            <input
              placeholder="Your email address"
              className="flex-1 border-b border-[#0d0d0d]/25 bg-transparent px-1 py-2.5 text-[14px] outline-none placeholder:text-[#9a9a9a] focus:border-[#0d0d0d]"
            />
            <button className="rounded-full bg-[#0d0d0d] px-6 py-2.5 text-[13px] font-medium text-white transition hover:bg-black">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
