import Link from "next/link";
import { ProductTile } from "@/components/vitra/product-tile";
import { VITRA_PRODUCTS } from "@/lib/vitra-data";

export default function VitraHome() {
  const featured = VITRA_PRODUCTS[0];
  const newReleases = VITRA_PRODUCTS.slice(1, 5);
  const classics = VITRA_PRODUCTS.slice(5, 9);

  return (
    <div>
      {/* Hero */}
      <section className="relative">
        <div
          className="relative h-[72vh] min-h-[520px] w-full overflow-hidden"
          style={{
            background:
              "linear-gradient(150deg, #e7e2d6 0%, #d3cbbb 45%, #bcb2a1 100%)",
          }}
        >
          <div className="absolute inset-0 opacity-[0.1] mix-blend-multiply [background-image:radial-gradient(circle_at_50%_35%,#000_0.5px,transparent_0.6px)] [background-size:8px_8px]" />
          <div className="absolute left-1/2 top-1/2 h-[52%] w-[38%] -translate-x-1/2 -translate-y-[52%] rounded-t-[42%] bg-gradient-to-b from-[#f3efe6] to-[#cdc2ae] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.35)]" />
          <div className="absolute left-1/2 top-1/2 h-[30%] w-[30%] -translate-x-1/2 -translate-y-[120%] rounded-[46%] bg-[#b9ac97]/70 blur-sm" />
          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#3a362f]">
              New — {featured.designer}
            </p>
            <h1 className="mt-3 max-w-3xl font-[350] text-[clamp(34px,6vw,84px)] leading-[0.98] tracking-[-0.01em] text-[#141414]">
              {featured.name}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Link
                href={`/vitra/product/${featured.slug}`}
                className="rounded-full bg-[#141414] px-6 py-3 text-[13px] font-medium tracking-wide text-[#f4f3ef] transition hover:bg-black"
              >
                Discover the piece
              </Link>
              <Link
                href="/vitra/design"
                className="rounded-full border border-[#141414]/30 px-6 py-3 text-[13px] font-medium tracking-wide text-[#141414] transition hover:border-[#141414]"
              >
                Design your room
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* New releases */}
      <section className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-8">
        <div className="flex items-end justify-between">
          <h2 className="text-[13px] uppercase tracking-[0.2em] text-[#6b6961]">
            New releases
          </h2>
          <Link href="/vitra/living" className="text-[13px] text-[#3a3a3a] underline-offset-4 hover:underline">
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
      <section className="mx-auto mt-24 max-w-[1440px] px-5 sm:px-8">
        <div className="grid items-stretch gap-0 overflow-hidden border border-[#dcdad3] lg:grid-cols-2">
          <div
            className="relative min-h-[380px]"
            style={{ background: "linear-gradient(160deg, #cfc7b8, #a99c86)" }}
          >
            <div className="absolute inset-0 opacity-[0.12] mix-blend-multiply [background-image:radial-gradient(circle_at_50%_40%,#000_0.6px,transparent_0.7px)] [background-size:9px_9px]" />
          </div>
          <div className="flex flex-col justify-center bg-[#efeee9] p-8 sm:p-14">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8a877e]">
              The Vitra story
            </p>
            <h3 className="mt-4 max-w-md font-[350] text-[clamp(26px,3vw,40px)] leading-[1.05] text-[#141414]">
              Design that outlives trends.
            </h3>
            <p className="mt-5 max-w-md text-[14px] leading-relaxed text-[#5c5a52]">
              For over sixty years Vitra has worked with the world&apos;s most
              influential designers — the Eameses, Prouvé, Panton, Morrison — to
              make objects that improve with age and stay in families for
              generations.
            </p>
            <Link
              href="/vitra/living"
              className="mt-7 w-fit rounded-full border border-[#141414]/25 px-6 py-2.5 text-[13px] tracking-wide text-[#141414] transition hover:border-[#141414]"
            >
              Explore collections
            </Link>
          </div>
        </div>
      </section>

      {/* Classics */}
      <section className="mx-auto max-w-[1440px] px-5 pt-24 sm:px-8">
        <div className="flex items-end justify-between">
          <h2 className="text-[13px] uppercase tracking-[0.2em] text-[#6b6961]">
            Classics
          </h2>
          <Link href="/vitra/living" className="text-[13px] text-[#3a3a3a] underline-offset-4 hover:underline">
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
      <section className="mx-auto mt-24 max-w-[1440px] px-5 sm:px-8">
        <div className="grid gap-6 border-y border-[#dcdad3] py-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h3 className="font-[350] text-[clamp(24px,2.6vw,34px)] leading-tight">
              Stay in the loop.
            </h3>
            <p className="mt-2 max-w-md text-[13px] text-[#6b6961]">
              New releases, stories and events — a few times a year, never more.
            </p>
          </div>
          <div className="flex w-full max-w-md gap-2 lg:ml-auto">
            <input
              placeholder="Your email address"
              className="flex-1 border-b border-[#141414]/30 bg-transparent px-1 py-2.5 text-[14px] outline-none placeholder:text-[#8a877e] focus:border-[#141414]"
            />
            <button className="rounded-full bg-[#141414] px-6 py-2.5 text-[13px] font-medium text-[#f4f3ef] transition hover:bg-black">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
