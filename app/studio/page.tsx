import Link from "next/link";
import ProductPlacer from "@/components/product-placer";

export const metadata = {
  title: "Studio — Stanza",
  description:
    "Upload a room photo, remove clutter with a prompt, then place 3D furniture from your catalogue.",
};

export default function StudioPage() {
  return (
    <div className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-8">
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-background">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="6" />
                <path d="m20 20-4.5-4.5" strokeLinecap="round" />
              </svg>
            </span>
            <div>
              <p className="font-display text-lg leading-none">Stanza</p>
              <p className="mt-1 text-[11px] tracking-wide text-muted">studio — edit &amp; place</p>
            </div>
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/admin"
            className="rounded-full border border-line px-4 py-1.5 text-xs text-muted transition hover:text-foreground"
          >
            Manage models
          </Link>
          <Link
            href="/vitra"
            className="rounded-full border border-line px-4 py-1.5 text-xs text-muted transition hover:text-foreground"
          >
            Vitra demo
          </Link>
        </div>
      </header>

      <main className="mt-6">
        <ProductPlacer />
      </main>
    </div>
  );
}
