"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SlidersHorizontal, Grid2X2, LayoutGrid } from "lucide-react";
import type { CategoryMeta, Product, ProductSize } from "@/types/store";
import { ProductCard } from "@/components/catalog/ProductCard";
import { FilterDrawer } from "@/components/catalog/FilterDrawer";

interface CategoryBrowserProps {
  meta: CategoryMeta;
  products: Product[];
  initialSubCategory?: string;
}

type SortOption = "featured" | "newest" | "price-asc" | "price-desc";

export function CategoryBrowser({
  meta,
  products,
  initialSubCategory = "All",
}: CategoryBrowserProps) {
  const [activeSub, setActiveSub] = useState(
    meta.subCategories.includes(initialSubCategory)
      ? initialSubCategory
      : "All"
  );
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [columns, setColumns] = useState<3 | 4>(4);
  const [filterOpen, setFilterOpen] = useState(false);

  const maxProductPrice = useMemo(
    () => Math.max(...products.map((p) => p.price), 10000),
    [products]
  );

  const availableSizes = useMemo(() => {
    const set = new Set<ProductSize>();
    products.forEach((p) => p.sizes.forEach((s) => set.add(s)));
    return Array.from(set);
  }, [products]);

  const [selectedSizes, setSelectedSizes] = useState<ProductSize[]>([]);
  const [priceCap, setPriceCap] = useState<number>(maxProductPrice);
  const [inStockOnly, setInStockOnly] = useState(false);

  const toggleSize = (size: ProductSize) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const resetFilters = () => {
    setActiveSub("All");
    setSelectedSizes([]);
    setPriceCap(maxProductPrice);
    setInStockOnly(false);
  };

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      if (activeSub !== "All" && p.subCategory !== activeSub) return false;
      if (
        selectedSizes.length > 0 &&
        !selectedSizes.some((s) => p.sizes.includes(s))
      ) {
        return false;
      }
      if (p.price > priceCap) return false;
      if (inStockOnly && !p.inStock) return false;
      return true;
    });

    if (sortBy === "newest") {
      list = [...list].sort(
        (a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival))
      );
    } else if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [products, activeSub, selectedSizes, priceCap, inStockOnly, sortBy]);

  const activeFilterCount =
    selectedSizes.length +
    (priceCap < maxProductPrice ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-[11px] tracking-[0.14em] text-[#8a7d6f] uppercase"
      >
        <Link href="/" className="hover:text-[#171412]">
          Home
        </Link>
        <span>/</span>
        <span className="text-[#171412]">{meta.title}</span>
      </nav>

      {/* Editorial Category Header */}
      <div className="mt-6 border-b border-[#e6dfd5] pb-8">
        <p className="text-[10px] font-semibold tracking-[0.26em] text-[#9a6b3b] uppercase">
          {meta.eyebrow}
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="text-2xl font-normal tracking-[-0.01em] text-[#171412] sm:text-4xl">
              {meta.brandLabel} — {meta.title}
            </h1>
            <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-[#6f675f] sm:text-sm">
              {meta.subtitle}
            </p>
          </div>
          <span className="text-[11px] tracking-[0.16em] text-[#6f675f] uppercase">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "Piece" : "Pieces"}
          </span>
        </div>

        {/* Sub-category Horizontal Tabs */}
        <div className="mt-7 flex flex-wrap items-center gap-2">
          {meta.subCategories.map((sub) => {
            const active = activeSub === sub;
            return (
              <button
                key={sub}
                type="button"
                onClick={() => setActiveSub(sub)}
                className={`border px-4 py-2 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                  active
                    ? "border-[#171412] bg-[#171412] text-white"
                    : "border-[#ded6ca] bg-[#fcfaf7] text-[#3a342e] hover:border-[#171412]"
                }`}
              >
                {sub}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter & Sort Toolbar (Matches Gentle Park Category Toolbar) */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-5">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setFilterOpen(true)}
            className="inline-flex items-center gap-2 border border-[#ded6ca] px-4 py-2 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors hover:border-[#171412] cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 stroke-[1.5]" />
            <span>
              Filter{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
            </span>
          </button>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-[11px] tracking-[0.12em] text-[#6f675f] uppercase underline underline-offset-4 hover:text-[#171412] cursor-pointer"
            >
              Clear All
            </button>
          )}
        </div>

        <div className="flex items-center gap-5">
          {/* Desktop Grid Switcher */}
          <div className="hidden items-center gap-1.5 border border-[#e6dfd5] p-1 lg:flex">
            <button
              type="button"
              onClick={() => setColumns(3)}
              aria-label="3 column grid"
              className={`p-1.5 transition-colors cursor-pointer ${
                columns === 3
                  ? "bg-[#171412] text-white"
                  : "text-[#6f675f] hover:text-[#171412]"
              }`}
            >
              <Grid2X2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setColumns(4)}
              aria-label="4 column grid"
              className={`p-1.5 transition-colors cursor-pointer ${
                columns === 4
                  ? "bg-[#171412] text-white"
                  : "text-[#6f675f] hover:text-[#171412]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Sort By Select */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="sort-by"
              className="text-[10px] font-semibold tracking-[0.18em] text-[#8a7d6f] uppercase"
            >
              Sort By:
            </label>
            <select
              id="sort-by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="border border-[#ded6ca] bg-[#fcfaf7] px-3 py-2 text-[11px] font-medium tracking-[0.1em] text-[#171412] uppercase focus:border-[#171412] focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="border border-[#e6dfd5] bg-[#f8f4ee]/60 py-20 text-center">
          <p className="text-sm font-medium tracking-[0.12em] uppercase text-[#171412]">
            No pieces match your current filters
          </p>
          <p className="mt-2 text-xs text-[#6f675f]">
            Try clearing a size or increasing the maximum price range.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 border border-[#171412] px-6 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase hover:bg-[#171412] hover:text-white cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          className={`grid grid-cols-2 gap-4 sm:gap-6 ${
            columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
          }`}
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Filter Drawer */}
      <FilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        availableSizes={availableSizes}
        selectedSizes={selectedSizes}
        onToggleSize={toggleSize}
        maxPrice={maxProductPrice}
        priceCap={priceCap}
        onPriceChange={setPriceCap}
        inStockOnly={inStockOnly}
        onToggleInStock={() => setInStockOnly((v) => !v)}
        onReset={resetFilters}
      />
    </div>
  );
}
