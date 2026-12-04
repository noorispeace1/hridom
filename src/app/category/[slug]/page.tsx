import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CATEGORY_META } from "@/data/navigation";
import { getProductsByCategory } from "@/data/products";
import { CategoryBrowser } from "@/components/catalog/CategoryBrowser";

export function generateStaticParams() {
  return Object.keys(CATEGORY_META).map((slug) => ({ slug }));
}

async function CategoryContent({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sub?: string }>;
}) {
  const { slug } = await params;
  const { sub } = await searchParams;
  const meta = CATEGORY_META[slug];

  if (!meta) {
    notFound();
  }

  const products = getProductsByCategory(slug);

  return (
    <CategoryBrowser
      meta={meta}
      products={products}
      initialSubCategory={sub || "All"}
    />
  );
}

export default function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sub?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-6 py-16 text-xs tracking-[0.18em] text-[#8a7d6f] uppercase">
          Loading HRIDOM Collection...
        </div>
      }
    >
      <CategoryContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
