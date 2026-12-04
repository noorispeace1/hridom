"use client";

import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/catalog/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <p className="text-[10px] font-semibold tracking-[0.26em] text-[#9a6b3b] uppercase">
        SAVED EDIT
      </p>
      <div className="mt-2 flex items-end justify-between border-b border-[#e6dfd5] pb-6">
        <h1 className="text-3xl font-normal text-[#171412]">
          Your Wishlist ({savedProducts.length})
        </h1>
        <Link
          href="/category/men"
          className="text-[11px] font-medium tracking-[0.16em] uppercase underline underline-offset-4 hover:opacity-70"
        >
          Continue Browsing
        </Link>
      </div>

      {savedProducts.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#3a342e]">
            No pieces saved yet
          </p>
          <p className="mt-2 text-xs text-[#6f675f]">
            Tap the heart icon on any HRIDOM piece to curate your personal
            wardrobe shortlist.
          </p>
          <Link
            href="/category/men"
            className="mt-6 inline-block border border-[#171412] px-6 py-3 text-[11px] font-medium tracking-[0.18em] uppercase transition-colors hover:bg-[#171412] hover:text-white"
          >
            Explore Men&apos;s Collection
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
