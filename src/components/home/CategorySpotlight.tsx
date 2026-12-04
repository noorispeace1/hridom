import Link from "next/link";
import { ArrowRight } from "lucide-react";

const MENS_CATEGORIES = [
  {
    title: "Panjabis & Traditional",
    description: "Combed Egyptian cotton & cotton-silk jacquards",
    href: "/category/men?sub=Panjabis",
    count: "02+ Styles",
  },
  {
    title: "Shirts & Polos",
    description: "European flax linen & mercerized Pima cotton",
    href: "/category/men?sub=Shirts+%26+Polos",
    count: "02+ Styles",
  },
  {
    title: "Blazers & Outerwear",
    description: "Brushed suede blazers & architectural overshirts",
    href: "/category/men?sub=Blazers+%26+Outerwear",
    count: "02+ Styles",
  },
  {
    title: "Knitwear & Trousers",
    description: "Fine-gauge merino mock-necks & pleated tailoring",
    href: "/category/men?sub=Knitwear",
    count: "02+ Styles",
  },
];

export function CategorySpotlight() {
  return (
    <section className="border-t border-[#ece6dd] bg-[#fcfaf7]">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.26em] text-[#8a7d6f] uppercase">
              CURATED DEPARTMENTS
            </p>
            <h2 className="mt-1.5 text-xl font-normal tracking-[-0.01em] text-[#171412] sm:text-2xl">
              Shop HRIDOM Men by Category
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MENS_CATEGORIES.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group flex flex-col justify-between border border-[#e6dfd5] bg-[#f8f4ee]/60 p-6 transition-all hover:border-[#171412] hover:bg-[#f4efe8]"
            >
              <div>
                <span className="text-[10px] tracking-[0.18em] text-[#8a7d6f] uppercase">
                  {cat.count}
                </span>
                <h3 className="mt-2 text-sm font-medium tracking-[0.04em] text-[#171412]">
                  {cat.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6f675f]">
                  {cat.description}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-[#171412] uppercase transition-all group-hover:gap-3">
                Browse <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
