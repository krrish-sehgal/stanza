import Link from "next/link";

export const metadata = {
  title: "Stanza — see any brand in your room",
  description:
    "Pick a furniture brand and see its pieces in your own room, at true scale.",
};

type Brand = {
  name: string;
  note: string;
  slug: string;
  live: boolean;
  tint: string;
};

const BRANDS: Brand[] = [
  { name: "Vitra", note: "Swiss design house", slug: "vitra", live: true, tint: "linear-gradient(150deg,#e7e2d6,#b9a98f)" },
  { name: "Arper", note: "Italian contract furniture", slug: "arper", live: false, tint: "linear-gradient(150deg,#d9d2c5,#a89a83)" },
  { name: "Muuto", note: "Scandinavian design", slug: "muuto", live: false, tint: "linear-gradient(150deg,#dfe0d6,#aeb4a2)" },
  { name: "Cassina", note: "Italian modern classics", slug: "cassina", live: false, tint: "linear-gradient(150deg,#d7d2c9,#9c9384)" },
  { name: "Poliform", note: "Italian made-to-measure", slug: "poliform", live: false, tint: "linear-gradient(150deg,#cfc8bb,#877d6d)" },
  { name: "Molteni&C", note: "Italian design & systems", slug: "molteni", live: false, tint: "linear-gradient(150deg,#d8cec0,#9b8b74)" },
  { name: "B&B Italia", note: "Italian contemporary", slug: "bebitalia", live: false, tint: "linear-gradient(150deg,#c9c4bb,#807a6f)" },
  { name: "Vittoria Frigerio", note: "Italian luxury furniture", slug: "vittoria-frigerio", live: false, tint: "linear-gradient(150deg,#ded5c6,#a9997f)" },
  { name: "Kartell", note: "Italian plastic icons", slug: "kartell", live: false, tint: "linear-gradient(150deg,#d6d6d0,#9a9a92)" },
  { name: "Lusso Stone", note: "Stone baths & basins", slug: "lusso-stone", live: false, tint: "linear-gradient(150deg,#d3d3cf,#8f908c)" },
];

export default function StanzasHome() {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-8">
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
            <p className="mt-1 text-[11px] tracking-wide text-muted">any brand, in your room</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/admin"
            className="rounded-full border border-line px-4 py-1.5 text-xs text-muted transition hover:text-foreground"
          >
            Manage models
          </Link>
          <Link
            href="/studio"
            className="rounded-full border border-line px-4 py-1.5 text-xs text-muted transition hover:text-foreground"
          >
            Open studio
          </Link>
        </div>
      </header>

      <main className="mt-12">
        <section className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-accent">
            For furniture brands
          </p>
          <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            Put any brand&apos;s furniture in <em className="text-accent">your</em> room.
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
            Pick a brand to explore its collection, then open its room designer — products
            on the left, your space on the right. Built as a white-label layer you can embed
            on a brand&apos;s own site.
          </p>
        </section>

        <section className="mt-12">
          <div className="flex items-center gap-3">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
              Brands
            </h2>
            <span className="h-px flex-1 bg-line" />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {BRANDS.map((brand) => {
              const card = (
                <div className="group flex h-full flex-col">
                  <div
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl"
                    style={{ background: brand.tint }}
                  >
                    <span className="absolute inset-0 flex items-center justify-center font-display text-2xl tracking-[0.04em] text-black/45">
                      {brand.name.split(" ")[0]}
                    </span>
                    {brand.live ? (
                      <span className="absolute left-3 top-3 rounded-full bg-black/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-white">
                        Live
                      </span>
                    ) : (
                      <span className="absolute left-3 top-3 rounded-full bg-white/70 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-black/60">
                        Soon
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-lg leading-none">{brand.name}</p>
                      <p className="mt-1 text-xs text-muted">{brand.note}</p>
                    </div>
                    {brand.live && (
                      <span className="mt-1 shrink-0 text-xs text-accent transition group-hover:translate-x-0.5">
                        Open →
                      </span>
                    )}
                  </div>
                </div>
              );

              return brand.live ? (
                <Link key={brand.slug} href={`/${brand.slug}`} className="block">
                  {card}
                </Link>
              ) : (
                <div key={brand.slug} className="cursor-not-allowed opacity-70">
                  {card}
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-12 rounded-3xl border border-line bg-panel p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl">Try the room designer</h3>
              <p className="mt-1 max-w-lg text-sm text-muted">
                Upload a photo, clear clutter with a prompt, and place 3D products at true
                scale — the same engine that powers every brand page.
              </p>
            </div>
            <div className="flex gap-2">
              <Link
                href="/vitra/design"
                className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-background transition hover:brightness-110"
              >
                Open Vitra designer
              </Link>
              <Link
                href="/studio"
                className="rounded-full border border-line px-5 py-2.5 text-sm text-muted transition hover:text-foreground"
              >
                Studio
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
