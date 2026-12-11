import Link from "next/link";
import ProductPlacer from "@/components/product-placer";

export const metadata = {
  title: "Design your room — Vitra",
  description: "Products on the left, your room on the right.",
};

export default function VitraDesignPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Planner top bar (IKEA-style) */}
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <div className="flex items-center gap-3 text-sm">
          <Link
            href="/vitra"
            aria-label="Back"
            className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition hover:bg-panel-2 hover:text-foreground"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="m14 6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <span className="font-display text-lg leading-none">Stanza</span>
          <span className="text-muted">·</span>
          <span className="text-muted">Untitled Design</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <Link
            href="/vitra/living"
            className="rounded-full border border-line px-3 py-1.5 text-muted transition hover:text-foreground"
          >
            Back to catalogue
          </Link>
          <Link
            href="/vitra"
            className="rounded-full border border-line px-3 py-1.5 text-muted transition hover:text-foreground"
          >
            Back to Vitra
          </Link>
        </div>
      </div>

      <div className="flex-1 px-3 py-3">
        <ProductPlacer />
      </div>
    </div>
  );
}
