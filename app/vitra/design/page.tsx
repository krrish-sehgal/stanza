import Link from "next/link";
import ProductPlacer from "@/components/product-placer";

export const metadata = {
  title: "Design your room — Vitra",
  description: "Place furniture in your own room photo, at true scale.",
};

export default function VitraDesignPage() {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-8">
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-background">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="6" />
              <path d="m20 20-4.5-4.5" strokeLinecap="round" />
            </svg>
          </span>
          <div>
            <p className="font-display text-lg leading-none">Stanza</p>
            <p className="mt-1 text-[11px] tracking-wide text-muted">design your room</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/vitra/living"
            className="rounded-full border border-line px-4 py-1.5 text-xs text-muted transition hover:text-foreground"
          >
            Back to catalogue
          </Link>
          <Link
            href="/vitra"
            className="rounded-full border border-line px-4 py-1.5 text-xs text-muted transition hover:text-foreground"
          >
            Back to Vitra
          </Link>
        </div>
      </header>

      <main className="mt-8">
        <div className="mb-5 max-w-xl">
          <h1 className="font-display text-3xl">See it in your space</h1>
          <p className="mt-2 text-sm text-muted">
            Upload a photo of your room, remove what&apos;s there with a prompt, then drop
            in furniture at true scale. Drag to move, scroll to resize, download when
            you&apos;re happy.
          </p>
        </div>
        <ProductPlacer />
      </main>
    </div>
  );
}
