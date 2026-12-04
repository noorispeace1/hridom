"use client";

import { X } from "lucide-react";
import type { ProductSize } from "@/types/store";

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  availableSizes: ProductSize[];
  selectedSizes: ProductSize[];
  onToggleSize: (size: ProductSize) => void;
  maxPrice: number;
  priceCap: number;
  onPriceChange: (val: number) => void;
  inStockOnly: boolean;
  onToggleInStock: () => void;
  onReset: () => void;
}

export function FilterDrawer({
  open,
  onClose,
  availableSizes,
  selectedSizes,
  onToggleSize,
  maxPrice,
  priceCap,
  onPriceChange,
  inStockOnly,
  onToggleInStock,
  onReset,
}: FilterDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-start">
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
        onClick={onClose}
      />

      <aside className="relative z-10 flex h-full w-full max-w-sm flex-col justify-between bg-[#fcfaf7] p-6 text-[#171412] shadow-2xl">
        <div className="overflow-y-auto pr-1">
          <div className="flex items-center justify-between border-b border-[#e6dfd5] pb-4">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase">
              Filter Collection
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close filters"
              className="p-1 text-[#171412]/70 hover:text-[#171412] cursor-pointer"
            >
              <X className="h-5 w-5 stroke-[1.4]" />
            </button>
          </div>

          {/* Size Filter */}
          <div className="mt-6 border-b border-[#ece6dd] pb-6">
            <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase">
              Size
            </h4>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {availableSizes.map((size) => {
                const active = selectedSizes.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => onToggleSize(size)}
                    className={`min-w-11 border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "border-[#171412] bg-[#171412] text-white"
                        : "border-[#ded6ca] bg-white text-[#171412] hover:border-[#171412]"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="mt-6 border-b border-[#ece6dd] pb-6">
            <div className="flex items-center justify-between">
              <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase">
                Maximum Price
              </h4>
              <span className="text-xs font-medium text-[#6f675f]">
                Up to ৳ {priceCap.toLocaleString("en-US")}
              </span>
            </div>
            <input
              type="range"
              min={1500}
              max={maxPrice}
              step={250}
              value={priceCap}
              onChange={(e) => onPriceChange(Number(e.target.value))}
              className="mt-4 w-full accent-[#171412] cursor-pointer"
            />
            <div className="mt-1.5 flex justify-between text-[10px] text-[#8a7d6f]">
              <span>৳ 1,500</span>
              <span>৳ {maxPrice.toLocaleString("en-US")}</span>
            </div>
          </div>

          {/* Availability */}
          <div className="mt-6">
            <label className="flex cursor-pointer items-center justify-between">
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase">
                In Stock Only
              </span>
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={onToggleInStock}
                className="h-4 w-4 accent-[#171412]"
              />
            </label>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#e6dfd5] pt-4">
          <button
            type="button"
            onClick={onReset}
            className="border border-[#171412] py-3 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors hover:bg-[#f4efe8] cursor-pointer"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={onClose}
            className="bg-[#171412] py-3 text-[11px] font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#2d2620] cursor-pointer"
          >
            Apply
          </button>
        </div>
      </aside>
    </div>
  );
}
