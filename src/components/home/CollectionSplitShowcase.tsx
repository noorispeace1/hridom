import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/types/store";
import { ProductCard } from "@/components/catalog/ProductCard";

interface CollectionSplitShowcaseProps {
  titleLines: string[];
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  products: Product[];
  imageSide?: "left" | "right";
}

export function CollectionSplitShowcase({
  titleLines,
  ctaLabel,
  ctaHref,
  image,
  imageAlt,
  imagePosition = "object-top",
  products,
  imageSide = "left",
}: CollectionSplitShowcaseProps) {
  const isRight = imageSide === "right";
  const eightProducts = products.slice(0, 8);

  return (
    <section className="w-full border-t border-[#e6dfd5]/60 bg-[#fcfaf7]">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Sticky Editorial Image Column (stays static until all 8 products finish scrolling) */}
        <div
          className={`relative lg:sticky lg:top-0 lg:h-[100svh] ${
            isRight ? "order-1 lg:order-2" : "order-1 lg:order-1"
          }`}
        >
          <Link
            href={ctaHref}
            className="group relative block aspect-[4/5] w-full overflow-hidden bg-[#2b241d] sm:aspect-[16/10] lg:h-full lg:aspect-auto"
          >
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={`object-cover ${imagePosition} transition-transform duration-700 group-hover:scale-[1.03]`}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/45" />

            <div className="relative z-10 flex h-full flex-col items-center justify-between px-6 py-12 text-center text-white sm:py-16 lg:py-20">
              <div className="mt-4 sm:mt-8">
                <h2 className="text-2xl font-light leading-tight tracking-[0.06em] uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-3xl lg:text-[36px]">
                  {titleLines.map((line, i) => (
                    <span key={line}>
                      {line}
                      {i < titleLines.length - 1 && <br />}
                    </span>
                  ))}
                </h2>
              </div>

              <span className="inline-flex items-center gap-2.5 border-b border-white/85 pb-1.5 text-[10px] font-medium tracking-[0.2em] uppercase drop-shadow-[0_1px_10px_rgba(0,0,0,0.5)] transition-all group-hover:gap-3.5 sm:text-[11px]">
                <span>{ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5 stroke-[1.6]" />
              </span>
            </div>
          </Link>
        </div>

        {/* 8-Product 2x4 Scrollable Grid Column */}
        <div
          className={`grid grid-cols-2 gap-[2px] bg-[#fcfaf7] pt-[2px] lg:pt-0 ${
            isRight ? "order-2 lg:order-1 lg:pr-[2px]" : "order-2 lg:order-2 lg:pl-[2px]"
          }`}
        >
          {eightProducts.map((product) => (
            <ProductCard key={product.id} product={product} compact />
          ))}
        </div>
      </div>
    </section>
  );
}
