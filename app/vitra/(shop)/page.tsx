import Link from "next/link";
import { VITRA_PRODUCTS } from "@/lib/vitra-data";

const CATEGORIES = [
  "Chairs",
  "Dining tables",
  "Office chairs",
  "Desks",
  "Lounge chairs",
  "Sofas",
  "Coffee & Side Tables",
  "Accessories",
  "Office furniture systems",
  "Café tables",
  "Conference chairs",
  "Conference systems",
  "Micro architecture",
  "Airport seating",
];

function EditorialBand({
  label,
  title,
  body,
  cta,
  href,
  gradient,
}: {
  label: string;
  title: string;
  body?: string;
  cta: string;
  href: string;
  gradient: string;
}) {
  return (
    <section className="relative mt-3 h-[64vh] min-h-[440px] w-full overflow-hidden">
      <div className="absolute inset-0" style={{ background: gradient }} />
      <div
        className="absolute inset-0 opacity-[0.12] mix-blend-overlay"
        style={{
          backgroundImage: "radial-gradient(#fff 0.5px, transparent 0.6px)",
          backgroundSize: "4px 4px",
        }}
      />
      <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-14">
        <p className="text-[11px] uppercase tracking-[0.22em] text-white/75">{label}</p>
        <h2 className="mt-3 max-w-2xl font-serif text-[clamp(26px,3.4vw,50px)] font-normal leading-[1.06] text-white">
          {title}
        </h2>
        {body && <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-white/80">{body}</p>}
        <Link
          href={href}
          className="mt-6 w-fit border-b border-white/70 pb-1 text-[14px] text-white transition hover:border-white"
        >
          {cta}
        </Link>
      </div>
    </section>
  );
}

export default function VitraHome() {
  const featured = VITRA_PRODUCTS[0];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-[calc(100vh-114px)] min-h-[560px] w-full overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 100% at 32% 18%, #565b60 0%, #33383d 42%, #1b1e21 100%)",
          }}
        />
        <div className="absolute right-[16%] top-[26%] h-24 w-24 rounded-full bg-[#d8c79a]/35 blur-[3px]" />
        <div className="absolute right-[10%] top-[40%] h-14 w-14 rounded-full bg-[#d8c79a]/25 blur-[2px]" />
        <div className="absolute right-[23%] top-[48%] h-10 w-10 rounded-full bg-[#d8c79a]/20 blur-[2px]" />
        <div className="absolute right-[30%] top-[60%] h-16 w-16 rounded-full bg-[#d8c79a]/15 blur-[3px]" />
        <div
          className="absolute inset-0 opacity-[0.14] mix-blend-overlay"
          style={{
            backgroundImage: "radial-gradient(#fff 0.5px, transparent 0.6px)",
            backgroundSize: "4px 4px",
          }}
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
          <h1 className="font-serif text-[clamp(34px,5.2vw,70px)] font-normal leading-[1.05] tracking-[-0.01em]">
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

      <EditorialBand
        label="Home Stories"
        title="Swiss interior designer Stephanie Aebischer opens the doors to her home and studio in Bern"
        cta="Discover"
        href="/vitra/living"
        gradient="linear-gradient(160deg, #cdc4b3 0%, #a99b85 55%, #7c6f5c 100%)"
      />

      <EditorialBand
        label="Inspirations"
        title="Find the perfect gift"
        body="Special occasions throughout the year have us searching time and again for the perfect present. With Vitra's Gift Finder, filter your search by colour, price and theme."
        cta="Explore Gift Finder"
        href="/vitra/living"
        gradient="linear-gradient(150deg, #d9cfc0 0%, #b9a891 55%, #8f7d66 100%)"
      />

      <EditorialBand
        label="Verner Panton — 100 Years"
        title="Celebrating one of the most influential architects and designers of his time"
        cta="More details"
        href="/vitra/living"
        gradient="linear-gradient(150deg, #6d4b3a 0%, #4a3128 55%, #2c1d18 100%)"
      />

      {/* Product categories */}
      <section className="mx-auto max-w-[1600px] px-6 pt-20">
        <h2 className="text-[13px] uppercase tracking-[0.2em] text-[#6b6b6b]">
          Product categories
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-x-10 border-t border-[#ececec] sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => (
            <Link
              key={c}
              href="/vitra/living"
              className="group flex items-center justify-between border-b border-[#ececec] py-4 text-[17px] text-[#1d1d1d] transition hover:text-[#d24b3a]"
            >
              <span>{c}</span>
              <span className="text-[#c7c7c7] transition group-hover:translate-x-0.5 group-hover:text-[#d24b3a]">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Two-up: Circle for Contract + beta paper */}
      <section className="mx-auto max-w-[1600px] px-6 pt-16">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-between border border-[#ececec] bg-[#f6f5f2] p-8 sm:p-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#9a9a9a]">
                For business
              </p>
              <h3 className="mt-4 max-w-md font-serif text-[clamp(24px,2.6vw,36px)] leading-[1.1]">
                Circular furniture for your company?
              </h3>
              <p className="mt-4 max-w-md text-[14px] leading-relaxed text-[#5c5c5c]">
                Circle for Contract is aimed at business customers with a range of
                circular and reconditioned furnishings.
              </p>
            </div>
            <Link
              href="/vitra/living"
              className="mt-8 w-fit border-b border-[#0d0d0d] pb-1 text-[13px] text-[#0d0d0d] transition hover:opacity-60"
            >
              More details
            </Link>
          </div>

          <div className="flex flex-col justify-between border border-[#ececec] p-8 sm:p-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#9a9a9a]">
                Workplace study
              </p>
              <h3 className="mt-4 max-w-md font-serif text-[clamp(24px,2.6vw,36px)] leading-[1.1]">
                Read the beta paper now
              </h3>
              <p className="mt-4 max-w-md text-[14px] leading-relaxed text-[#5c5c5c]">
                How work is changing, and how spaces and design can support this
                transformation — insights on experimentation, flexible working and new
                technologies.
              </p>
            </div>
            <Link
              href="/vitra/living"
              className="mt-8 w-fit border-b border-[#0d0d0d] pb-1 text-[13px] text-[#0d0d0d] transition hover:opacity-60"
            >
              Discover
            </Link>
          </div>
        </div>
      </section>

      {/* Design your room band — our real value */}
      <section className="mx-auto mt-16 max-w-[1600px] px-6">
        <div className="relative overflow-hidden bg-[#0d0d0d] p-8 text-white sm:p-14">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/60">
                Augmented reality
              </p>
              <h3 className="mt-3 max-w-xl font-serif text-[clamp(26px,3.2vw,44px)] leading-[1.08]">
                Bring Vitra products into your home.
              </h3>
              <p className="mt-3 max-w-md text-[14px] text-white/70">
                Upload a photo of your room, clear what&apos;s there, and place furniture
                at true scale.
              </p>
            </div>
            <Link
              href="/vitra/design"
              className="shrink-0 rounded-full bg-white px-7 py-3.5 text-[14px] font-medium text-[#0d0d0d] transition hover:bg-white/90"
            >
              Design your room
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
