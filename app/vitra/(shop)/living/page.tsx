"use client";

import { useMemo, useState } from "react";
import { ProductTile } from "@/components/vitra/product-tile";
import {
  VITRA_CATEGORIES,
  VITRA_PRODUCTS,
  type VitraProduct,
} from "@/lib/vitra-data";

const DESIGNERS = Array.from(
  new Set(VITRA_PRODUCTS.map((p) => p.designer.split(",")[0].trim())),
).sort();

export default function VitraLiving() {
  const [category, setCategory] = useState<"All" | VitraProduct["category"]>("All");
  const [designer, setDesigner] = useState<string | "All">("All");

  const products = useMemo(
    () =>
      VITRA_PRODUCTS.filter(
        (p) =>
          (category === "All" || p.category === category) &&
          (designer === "All" || p.designer.startsWith(designer)),
      ),
    [category, designer],
  );

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8">
      <div className="flex items-center gap-2 text-[12px] text-[#8a877e]">
        <span>Home</span>
        <span>/</span>
        <span className="text-[#3a3a3a]">Living</span>
      </div>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-[350] text-[clamp(30px,4vw,54px)] leading-none">Living</h1>
        <p className="max-w-sm text-[13px] text-[#6b6961]">
          Seating, tables and objects for the home — designed to be lived with for
          decades.
        </p>
      </div>

      {/* Category chips */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-[#dcdad3] pb-6">
        {VITRA_CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full border px-4 py-1.5 text-[12px] tracking-wide transition ${
              category === c
                ? "border-[#141414] bg-[#141414] text-[#f4f3ef]"
                : "border-[#cfcabf] text-[#3a3a3a] hover:border-[#141414]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[220px_1fr]">
        {/* Filter sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#8a877e]">
              Designer
            </p>
            <ul className="mt-3 space-y-1.5 text-[13px]">
              <li>
                <button
                  onClick={() => setDesigner("All")}
                  className={`text-left transition ${
                    designer === "All" ? "text-[#141414]" : "text-[#6b6961] hover:text-[#141414]"
                  }`}
                >
                  All designers
                </button>
              </li>
              {DESIGNERS.map((d) => (
                <li key={d}>
                  <button
                    onClick={() => setDesigner(d)}
                    className={`text-left transition ${
                      designer === d ? "text-[#141414]" : "text-[#6b6961] hover:text-[#141414]"
                    }`}
                  >
                    {d}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-[#dcdad3] pt-5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#8a877e]">
                Need help deciding?
              </p>
              <p className="mt-2 text-[12px] leading-relaxed text-[#6b6961]">
                See any piece in your own room, at true scale.
              </p>
              <a
                href="/vitra/design"
                className="mt-3 inline-block rounded-full bg-[#141414] px-4 py-2 text-[12px] font-medium text-[#f4f3ef] transition hover:bg-black"
              >
                Design your room
              </a>
            </div>
          </div>
        </aside>

        {/* Grid */}
        <div>
          <p className="mb-4 text-[12px] text-[#8a877e]">
            {products.length} {products.length === 1 ? "product" : "products"}
          </p>
          {products.length === 0 ? (
            <div className="border border-[#dcdad3] p-12 text-center text-[14px] text-[#6b6961]">
              No products match this filter.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3">
              {products.map((p) => (
                <ProductTile key={p.slug} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
