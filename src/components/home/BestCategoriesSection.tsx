import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface BestCategoryTile {
  label: string;
  href: string;
  image: string;
  imageClass: string;
}

const BEST_CATEGORIES: BestCategoryTile[] = [
  {
    label: "Casual Shirt Full",
    href: "/category/men?sub=Shirts+%26+Polos",
    image: "/images/prod-jacket-espresso.jpg",
    imageClass: "object-[center_26%] scale-[1.08]",
  },
  {
    label: "Polo Shirt Half",
    href: "/category/men?sub=Shirts+%26+Polos",
    image: "/images/hero-editorial.jpg",
    imageClass: "object-[72%_32%] scale-[1.28]",
  },
  {
    label: "Ladies Two Piece",
    href: "/category/women?sub=Co-ords",
    image: "/images/col-women.jpg",
    imageClass: "object-[center_28%] scale-[1.05]",
  },
  {
    label: "Ladies Sweatshirt",
    href: "/category/women?sub=Knitwear",
    image: "/images/col-women.jpg",
    imageClass: "object-[center_42%] scale-[1.22]",
  },
  {
    label: "Men's Blazer",
    href: "/category/men?sub=Blazers+%26+Outerwear",
    image: "/images/hero-editorial.jpg",
    imageClass: "object-[70%_38%] scale-[1.35]",
  },
  {
    label: "Cotton Pant",
    href: "/category/men?sub=Trousers",
    image: "/images/prod-jacket-espresso.jpg",
    imageClass: "object-[center_78%] scale-[1.15]",
  },
  {
    label: "Jeans Pant",
    href: "/category/men?sub=Trousers",
    image: "/images/hero-editorial.jpg",
    imageClass: "object-[70%_78%] scale-[1.25]",
  },
  {
    label: "Jacket",
    href: "/category/men?sub=Blazers+%26+Outerwear",
    image: "/images/prod-jacket-espresso.jpg",
    imageClass: "object-[center_36%] scale-[1.12]",
  },
  {
    label: "Sweater Long Sleeve",
    href: "/category/men?sub=Knitwear",
    image: "/images/hero-editorial.jpg",
    imageClass: "object-[72%_30%] scale-[1.38]",
  },
  {
    label: "Formal Shirt Full",
    href: "/category/men?sub=Shirts+%26+Polos",
    image: "/images/prod-jacket-espresso.jpg",
    imageClass: "object-[center_22%] scale-[1.05]",
  },
];

export function BestCategoriesSection() {
  return (
    <section className="w-full border-t border-[#e6dfd5] bg-white pt-14 pb-2 sm:pt-18">
      {/* Centered Header (matching reference screenshot) */}
      <div className="px-4 text-center">
        <h2 className="text-xl font-normal tracking-[-0.01em] text-[#171412] sm:text-2xl lg:text-[26px]">
          Best Categories For You
        </h2>
        <Link
          href="/shop"
          className="mt-2 inline-flex items-center gap-1.5 border-b border-[#171412]/70 pb-0.5 text-[9px] font-medium tracking-[0.18em] text-[#3a342e] uppercase transition-opacity hover:opacity-65 sm:text-[10px]"
        >
          <span>VIEW ALL CATEGORIES</span>
          <ArrowRight className="h-2.5 w-2.5 stroke-[1.6]" />
        </Link>
      </div>

      {/* 5-Column x 2-Row Full-Width Tile Grid */}
      <div className="mt-8 grid grid-cols-2 gap-[2px] bg-white sm:grid-cols-3 lg:grid-cols-5">
        {BEST_CATEGORIES.map((cat) => (
          <Link
            key={cat.label}
            href={cat.href}
            className="group relative aspect-[4/5] overflow-hidden bg-[#ece6dd]"
          >
            <Image
              src={cat.image}
              alt={cat.label}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              className={`object-cover ${cat.imageClass} transition-transform duration-700 group-hover:scale-[1.42]`}
            />

            {/* Default subtle bottom gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent transition-colors duration-300 group-hover:bg-black/35" />

            {/* Default Bottom Label (fades out on hover) */}
            <div className="pointer-events-none absolute inset-x-3 bottom-4 text-center transition-opacity duration-300 group-hover:opacity-0">
              <span className="text-[12px] font-normal tracking-[0.03em] text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)] sm:text-[13px]">
                {cat.label}
              </span>
            </div>

            {/* Hover State: Title on Top + EXPLORE NOW Underlined at Bottom */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between px-3 py-5 text-center text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
              <span className="-translate-y-1 text-[12px] font-normal tracking-[0.04em] drop-shadow-[0_1px_10px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:translate-y-0 sm:text-[13px]">
                {cat.label}
              </span>
              <span className="translate-y-1 border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] uppercase drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:translate-y-0">
                EXPLORE NOW
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
