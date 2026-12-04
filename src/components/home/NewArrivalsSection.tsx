import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/catalog/ProductCard";

export function NewArrivalsSection() {
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);

  return (
    <section className="border-t border-[#ece6dd] bg-[#f8f4ee]/65">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-22">
        <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.26em] text-[#8a7d6f] uppercase">
              SEASONAL EDIT
            </p>
            <h2 className="mt-2 text-2xl font-normal tracking-[-0.01em] text-[#171412] sm:text-3xl">
              New Arrivals — HRIDOM Men
            </h2>
          </div>
          <Link
            href="/category/men"
            className="inline-flex items-center gap-2 border-b border-[#171412] pb-1 text-[11px] font-medium tracking-[0.18em] uppercase transition-opacity hover:opacity-65"
          >
            <span>SHOP MEN&apos;S COLLECTION</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
