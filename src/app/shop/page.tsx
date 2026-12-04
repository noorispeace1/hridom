import { Suspense } from "react";
import { PRODUCTS } from "@/data/products";
import { CategoryBrowser } from "@/components/catalog/CategoryBrowser";
import type { CategoryMeta } from "@/types/store";

const SHOP_META: CategoryMeta = {
  slug: "shop",
  title: "All Collections",
  brandLabel: "HOUSE OF HRIDOM",
  eyebrow: "COMPLETE ARCHIVE",
  subtitle:
    "Browse the full seasonal collection across HRIDOM Menswear, SOFIRA Womenswear, and PAPPA Kids.",
  subCategories: [
    "All",
    "Panjabis",
    "Shirts & Polos",
    "Blazers & Outerwear",
    "Knitwear",
    "Trousers",
    "Blazers",
    "Tunics",
    "Shirts",
  ],
};

async function ShopContent({
  searchParams,
}: {
  searchParams: Promise<{ sub?: string }>;
}) {
  const { sub } = await searchParams;
  return (
    <CategoryBrowser
      meta={SHOP_META}
      products={PRODUCTS}
      initialSubCategory={sub || "All"}
    />
  );
}

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ sub?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-6 py-16 text-xs tracking-[0.18em] text-[#8a7d6f] uppercase">
          Loading HRIDOM Catalog...
        </div>
      }
    >
      <ShopContent searchParams={searchParams} />
    </Suspense>
  );
}
