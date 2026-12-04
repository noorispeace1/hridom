"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { formatBDT } from "@/lib/format";
import { useStore } from "@/context/StoreContext";

const QUICK_KEYWORDS = [
  "Blazer",
  "Panjabi",
  "Linen Shirt",
  "Mock-Neck",
  "Sofira",
  "Pappa",
];

export function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.subCategory.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative z-10 w-full border-b border-[#e6dfd5] bg-[#fcfaf7] px-6 py-8 shadow-xl lg:px-12">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex items-center gap-4 border-b border-[#171412] pb-3">
            <Search className="h-4 w-4 stroke-[1.5] text-[#6f675f]" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="SEARCH HRIDOM, SOFIRA, PAPPA — PANJABI, BLAZER, SHIRTS..."
              className="w-full bg-transparent text-xs tracking-[0.1em] text-[#171412] uppercase placeholder:text-[#9c9287] focus:outline-none sm:text-sm"
            />
            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              aria-label="Close search"
              className="p-1 text-[#171412]/70 hover:text-[#171412] cursor-pointer"
            >
              <X className="h-5 w-5 stroke-[1.4]" />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <span className="text-[10px] tracking-[0.18em] text-[#8a7d6f] uppercase">
              Trending:
            </span>
            {QUICK_KEYWORDS.map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={() => setQuery(kw)}
                className="border border-[#e6dfd5] bg-[#f4efe8] px-3 py-1 text-[11px] tracking-[0.06em] text-[#3a342e] transition-colors hover:border-[#171412] cursor-pointer"
              >
                {kw}
              </button>
            ))}
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
            {results.map((item) => (
              <Link
                key={item.id}
                href={`/product/${item.slug}`}
                onClick={() => setIsSearchOpen(false)}
                className="group block"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#f4efe8]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 18vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-2 truncate text-xs font-medium text-[#171412]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[11px] text-[#6f675f]">
                  {formatBDT(item.price)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
