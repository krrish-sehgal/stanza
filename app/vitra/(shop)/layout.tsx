import Link from "next/link";
import { VITRA_BRAND } from "@/lib/vitra-data";

const NAV = [
  { label: "Products", href: "/vitra/living" },
  { label: "Inspirations", href: "/vitra/living" },
  { label: "Services", href: "/vitra/living" },
  { label: "Professionals", href: "/vitra/living" },
  { label: "Magazine", href: "/vitra" },
  { label: "Vitra Campus", href: "/vitra" },
  { label: "About Vitra", href: "/vitra" },
];

const FOOTER = [
  { title: "Products", links: ["Living", "Office", "Outdoor", "Lighting", "Accessories"] },
  { title: "Company", links: ["About Vitra", "Designers", "Sustainability", "Careers"] },
  { title: "Support", links: ["Contact", "Delivery", "Returns", "Care & repair"] },
];

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-[#0d0d0d]">
      {/* Utility bar */}
      <div className="border-b border-[#ececec]">
        <div className="mx-auto flex h-10 max-w-[1600px] items-center justify-end gap-6 px-6 text-[12px] text-[#5a5a5a]">
          <span className="hidden items-center gap-1.5 sm:flex">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
              <circle cx="12" cy="10" r="2.4" />
            </svg>
            Find Vitra
          </span>
          <Link href="/vitra/living" className="transition hover:text-black">Contact</Link>
          <Link href="/vitra/design" className="text-[#d24b3a] transition hover:underline">
            Design your room
          </Link>
        </div>
      </div>

      {/* Main header */}
      <header className="sticky top-0 z-40 border-b border-[#f0f0f0] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[74px] max-w-[1600px] items-center gap-10 px-6">
          <Link
            href="/vitra"
            className="shrink-0 text-[34px] font-bold leading-none tracking-[-0.05em] text-[#0d0d0d]"
          >
            {VITRA_BRAND.toLowerCase()}.
          </Link>
          <nav className="hidden items-center gap-7 text-[15px] text-[#1d1d1d] lg:flex">
            {NAV.map((n) => (
              <Link key={n.label} href={n.href} className="transition hover:text-[#d24b3a]">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-5 text-[#1d1d1d]">
            <button aria-label="Search" className="transition hover:opacity-60">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" strokeLinecap="round" />
              </svg>
            </button>
            <button aria-label="Account" className="hidden transition hover:opacity-60 sm:block">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5" strokeLinecap="round" />
              </svg>
            </button>
            <button aria-label="Language" className="transition hover:opacity-60">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c2.5 2.5 2.5 15.5 0 18M12 3c-2.5 2.5-2.5 15.5 0 18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="mt-24 border-t border-[#ececec]">
        <div className="mx-auto max-w-[1600px] px-6 py-14">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
            <div>
              <p className="text-[26px] font-bold tracking-[-0.05em]">{VITRA_BRAND.toLowerCase()}.</p>
              <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-[#6b6b6b]">
                Furniture and design objects from a family company, developed with
                leading designers and built to last for generations.
              </p>
            </div>
            {FOOTER.map((col) => (
              <div key={col.title}>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#9a9a9a]">{col.title}</p>
                <ul className="mt-4 space-y-2 text-[13px] text-[#3a3a3a]">
                  {col.links.map((l) => (
                    <li key={l}>
                      <Link href="/vitra/living" className="transition hover:text-black">{l}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col gap-2 border-t border-[#ececec] pt-6 text-[11px] text-[#9a9a9a] sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {VITRA_BRAND}. Demo recreation for a product pitch.</p>
            <p className="flex gap-4"><span>Privacy</span><span>Terms</span><span>Imprint</span></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
