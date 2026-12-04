import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const BRAND_CARDS = [
  {
    name: "HRIDOM",
    subtitle: "Tailored Menswear & Heritage Panjabis",
    href: "/category/men",
    image: "/images/prod-jacket-espresso.jpg",
    tag: "MENSWEAR",
  },
  {
    name: "SOFIRA",
    subtitle: "Crafted for Her — Fluid Linen & Silk",
    href: "/category/women",
    image: "/images/col-women.jpg",
    tag: "WOMENSWEAR",
  },
  {
    name: "PAPPA",
    subtitle: "Little Styles, Big Smiles",
    href: "/category/kids",
    image: "/images/kids-girl-printed-tee.jpg",
    tag: "KIDSWEAR",
  },
];

export function BrandLinesSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-22">
      <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.26em] text-[#8a7d6f] uppercase">
            THE HOUSE OF HRIDOM
          </p>
          <h2 className="mt-2 text-2xl font-normal tracking-[-0.01em] text-[#171412] sm:text-3xl">
            Three Signatures, One Aesthetic
          </h2>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 border-b border-[#171412] pb-1 text-[11px] font-medium tracking-[0.18em] uppercase transition-opacity hover:opacity-65"
        >
          <span>VIEW FULL CATALOG</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {BRAND_CARDS.map((card) => (
          <Link
            key={card.name}
            href={card.href}
            className="group relative aspect-[3/4] overflow-hidden bg-[#efe8de]"
          >
            <Image
              src={card.image}
              alt={`${card.name} — ${card.subtitle}`}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white">
              <p className="text-[10px] tracking-[0.24em] text-white/75 uppercase">
                {card.tag}
              </p>
              <h3 className="mt-1.5 font-[family-name:var(--font-syncopate)] text-lg tracking-[0.26em] uppercase">
                {card.name}
              </h3>
              <p className="mt-1.5 text-xs text-white/85">{card.subtitle}</p>
              <span className="mt-4 inline-flex items-center gap-2 border-b border-white/70 pb-0.5 text-[10px] tracking-[0.2em] uppercase transition-all group-hover:gap-3">
                Explore <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
