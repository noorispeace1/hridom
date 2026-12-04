"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Bookmark } from "lucide-react";
import type { Product, ProductSize } from "@/types/store";
import { formatBDT, getDiscountPercent } from "@/lib/format";
import { useStore } from "@/context/StoreContext";

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [hovered, setHovered] = useState(false);
  const saved = isWishlisted(product.id);
  const discountPct = getDiscountPercent(product.price, product.originalPrice);

  const handleQuickAdd = (e: React.MouseEvent, size: ProductSize) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, size, product.colors[0]?.name);
  };

  return (
    <article
      className="group relative flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#eae7e2]">
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <Image
            src={hovered && product.hoverImage ? product.hoverImage : product.image}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Top-left discount/editorial badge (matching screenshot style) */}
        {(discountPct || product.badge) && (
          <div className="pointer-events-none absolute top-2.5 left-2.5">
            <span className="inline-block bg-white/95 px-2 py-0.5 text-[10px] font-medium tracking-[0.06em] text-[#b4232c] uppercase shadow-2xs">
              {discountPct ? `${discountPct}% OFF` : product.badge}
            </span>
          </div>
        )}

        {/* Quick-Add Size Bar on Hover (Desktop) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-2 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 sm:block">
          <div className="border-t border-[#ece7df] bg-white/95 px-2.5 py-2 backdrop-blur-sm">
            <p className="mb-1.5 text-center text-[10px] font-medium tracking-[0.12em] text-[#2b2623]">
              Add to Cart +
            </p>
            <div className="flex flex-wrap items-center justify-center gap-1">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={(e) => handleQuickAdd(e, size)}
                  className="min-w-7 border border-[#ded6ca] px-1.5 py-1 text-[10px] font-medium text-[#171412] transition-colors hover:border-[#171412] hover:bg-[#171412] hover:text-white cursor-pointer"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Footer Info (Title + Price + Bookmark matching reference screenshot) */}
      <div
        className={`flex items-start justify-between gap-2 ${
          compact ? "px-2.5 pt-2.5 pb-4 sm:px-3" : "pt-3 pb-1"
        }`}
      >
        <div className="min-w-0 flex-1">
          <Link
            href={`/product/${product.slug}`}
            className="block truncate text-[12px] font-normal text-[#2b2623] transition-colors hover:text-[#9a6b3b] sm:text-[13px]"
          >
            {product.title}
          </Link>

          <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] sm:text-xs">
            <span
              className={`font-medium ${
                product.originalPrice ? "text-[#b4232c]" : "text-[#171412]"
              }`}
            >
              {formatBDT(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-[11px] text-[#9b9186] line-through">
                {formatBDT(product.originalPrice)}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={saved ? "Remove from saved" : "Save item"}
          className="mt-0.5 shrink-0 p-1 text-[#2b2623] transition-opacity hover:opacity-65 cursor-pointer"
        >
          <Bookmark
            className={`h-4 w-4 stroke-[1.4] ${
              saved ? "fill-[#171412] text-[#171412]" : ""
            }`}
          />
        </button>
      </div>
    </article>
  );
}
