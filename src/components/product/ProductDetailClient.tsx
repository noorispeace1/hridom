"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Check, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import type { Product, ProductSize } from "@/types/store";
import { formatBDT } from "@/lib/format";
import { useStore } from "@/context/StoreContext";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedSize, setSelectedSize] = useState<ProductSize>(
    product.sizes[0]
  );
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name || "Default"
  );
  const [addedFeedback, setAddedFeedback] = useState(false);

  const saved = isWishlisted(product.id);
  const gallery = Array.from(new Set([product.image, product.hoverImage]));

  const handleAdd = () => {
    addToCart(product, selectedSize, selectedColor, 1);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-[11px] tracking-[0.14em] text-[#8a7d6f] uppercase">
        <Link href="/" className="hover:text-[#171412]">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/category/${product.category}`}
          className="hover:text-[#171412]"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="truncate text-[#171412]">{product.title}</span>
      </nav>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left Gallery */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
            <div className="order-2 flex gap-3 sm:order-1 sm:col-span-2 sm:flex-col">
              {gallery.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImage(img)}
                  className={`relative aspect-[3/4] w-20 overflow-hidden border sm:w-full cursor-pointer ${
                    selectedImage === img
                      ? "border-[#171412]"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.title} view ${idx + 1}`}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="order-1 relative aspect-[3/4] overflow-hidden bg-[#f4efe8] sm:order-2 sm:col-span-10">
              <Image
                src={selectedImage}
                alt={product.title}
                fill
                preload={true}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Right Sticky Product Details */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <p className="text-[10px] font-semibold tracking-[0.24em] text-[#9a6b3b] uppercase">
              {product.brand.toUpperCase()} · {product.subCategory}
            </p>
            <h1 className="mt-2 text-2xl font-normal tracking-[-0.01em] text-[#171412] sm:text-3xl">
              {product.title}
            </h1>
            <p className="mt-1.5 text-[11px] tracking-[0.14em] text-[#8a7d6f] uppercase">
              SKU: {product.sku}
            </p>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-xl font-medium text-[#171412]">
                {formatBDT(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-[#9b9186] line-through">
                  {formatBDT(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[#5c544b] sm:text-sm">
              {product.description}
            </p>

            {/* Color Selector */}
            <div className="mt-7">
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase">
                Color: <span className="font-normal text-[#6f675f]">{selectedColor}</span>
              </span>
              <div className="mt-3 flex items-center gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    aria-label={c.name}
                    style={{ backgroundColor: c.hex }}
                    className={`h-7 w-7 rounded-full border transition-transform cursor-pointer ${
                      selectedColor === c.name
                        ? "scale-110 ring-2 ring-[#171412] ring-offset-2"
                        : "border-black/20"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-[0.18em] uppercase">
                  Select Size
                </span>
                <span className="text-[11px] tracking-[0.1em] text-[#6f675f] underline underline-offset-4">
                  {product.fit}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-5 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`border py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                      selectedSize === size
                        ? "border-[#171412] bg-[#171412] text-white"
                        : "border-[#ded6ca] bg-white text-[#171412] hover:border-[#171412]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="flex flex-1 items-center justify-center gap-2 bg-[#171412] py-4 text-[11px] font-semibold tracking-[0.22em] text-white uppercase transition-colors hover:bg-[#2f2721] cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <span>Add to Bag</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Save to wishlist"
                className="flex w-14 items-center justify-center border border-[#ded6ca] bg-white transition-colors hover:border-[#171412] cursor-pointer"
              >
                <Heart
                  className={`h-4 w-4 stroke-[1.5] ${
                    saved ? "fill-[#171412] text-[#171412]" : "text-[#171412]"
                  }`}
                />
              </button>
            </div>

            {/* Fabric & Care Details */}
            <div className="mt-8 space-y-4 border-t border-[#e6dfd5] pt-6 text-xs">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[#8a7d6f] uppercase">
                  Fabric &amp; Composition
                </p>
                <p className="mt-1 text-[#3a342e]">{product.fabric}</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[#8a7d6f] uppercase">
                  Care Instructions
                </p>
                <ul className="mt-1 list-disc space-y-1 pl-4 text-[#5c544b]">
                  {product.care.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Service Highlights */}
            <div className="mt-7 grid grid-cols-3 gap-3 border-t border-[#e6dfd5] pt-6 text-center text-[10px] tracking-[0.1em] text-[#6f675f] uppercase">
              <div className="flex flex-col items-center gap-1.5">
                <Truck className="h-4 w-4 stroke-[1.3] text-[#171412]" />
                <span>Dhaka 24h Dispatch</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <RotateCcw className="h-4 w-4 stroke-[1.3] text-[#171412]" />
                <span>7-Day Exchange</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 stroke-[1.3] text-[#171412]" />
                <span>Atelier Quality</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
