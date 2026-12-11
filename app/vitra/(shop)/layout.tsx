import Link from "next/link";
import { VITRA_BRAND } from "@/lib/vitra-data";

const NAV = [
  { label: "Living", href: "/vitra/living" },
  { label: "Office", href: "/vitra/living" },
  { label: "Professionals", href: "/vitra/living" },
  { label: "Projects", href: "/vitra/living" },
  { label: "Magazine", href: "/vitra" },
  { label: "Shop", href: "/vitra/living" },
];

const FOOTER = [
  {
    title: "Products",
    links: ["Living", "Office", "Outdoor", "Lighting", "Accessories"],
  },
  {
    title: "Company",
    links: ["About Vitra", "Designers", "Sustainability", "Careers"],
  },
  {
    title: "Support",
    links: ["Contact", "Delivery", "Returns", "Care & repair"],
  },
];

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f4f3ef] text-[#141414]">
      <header className="sticky top-0 z-40 border-b border-[#dcdad3] bg-[#f4f3ef]/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8">
          <Link
            href="/vitra"
            className="text-[22px] font-medium tracking-[0.3em] text-[#141414]"
          >
            {VITRA_BRAND}
          </Link>
          <nav className="hidden items-center gap-7 text-[13px] tracking-wide text-[#3a3a3a] lg:flex">
            {NAV.map((n) => (
              <Link key={n.label} href={n.href} className="transition hover:text-black">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button
              aria-label="Search"
              className="hidden h-9 w-9 items-center justify-center rounded-full text-[#3a3a3a] transition hover:bg-black/5 sm:flex"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" strokeLinecap="round" />
              </svg>
            </button>
            <Link
              href="/vitra/design"
              className="rounded-full bg-[#141414] px-5 py-2 text-[12px] font-medium tracking-wide text-[#f4f3ef] transition hover:bg-black"
            >
              Design your room
            </Link>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="mt-24 border-t border-[#dcdad3]">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
            <div>
              <p className="text-[20px] font-medium tracking-[0.3em]">{VITRA_BRAND}</p>
              <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-[#6b6961]">
                Furniture and design objects from a family company, developed with
                leading designers and built to last for generations.
              </p>
            </div>
            {FOOTER.map((col) => (
              <div key={col.title}>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8a877e]">
                  {col.title}
                </p>
                <ul className="mt-4 space-y-2 text-[13px] text-[#3a3a3a]">
                  {col.links.map((l) => (
                    <li key={l}>
                      <Link href="/vitra/living" className="transition hover:text-black">
                        {l}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col gap-2 border-t border-[#dcdad3] pt-6 text-[11px] text-[#8a877e] sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {VITRA_BRAND}. Demo recreation for a product pitch.</p>
            <p className="flex gap-4">
              <span>Privacy</span>
              <span>Terms</span>
              <span>Imprint</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
