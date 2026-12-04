"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

interface HeroSlide {
  id: string;
  headline: string;
  ctaLabel: string;
  href: string;
  image: string;
  objectPosition: string;
  align: "center" | "bottom";
  overlayTone: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "occasion",
    headline: "Own the Occasion. Wear Hridom",
    ctaLabel: "EXPLORE NEW ARRIVALS",
    href: "/category/men",
    image: "/images/hero-editorial.jpg",
    objectPosition: "object-[70%_center] sm:object-center",
    align: "center",
    overlayTone: "from-black/35 via-black/15 to-transparent",
  },
  {
    id: "winter-26-27",
    headline: "WINTER COLLECTION 26/27",
    ctaLabel: "EXPLORE OUR WINTER COLLECTION",
    href: "/category/men?sub=Blazers+%26+Outerwear",
    image: "/images/prod-jacket-espresso.jpg",
    objectPosition: "object-[center_18%] sm:object-[center_22%]",
    align: "bottom",
    overlayTone: "from-black/70 via-black/25 to-black/10",
  },
  {
    id: "sofira-edit",
    headline: "SOFIRA — CRAFTED FOR HER",
    ctaLabel: "EXPLORE WOMEN'S COLLECTION",
    href: "/category/women",
    image: "/images/col-women.jpg",
    objectPosition: "object-[center_15%] sm:object-[center_20%]",
    align: "bottom",
    overlayTone: "from-black/65 via-black/20 to-black/10",
  },
  {
    id: "heritage-panjabi",
    headline: "HERITAGE PANJABIS & TAILORING",
    ctaLabel: "SHOP MEN'S COLLECTION",
    href: "/category/men?sub=Panjabis",
    image: "/images/hero-editorial.jpg",
    objectPosition: "object-[65%_center] sm:object-center",
    align: "center",
    overlayTone: "from-black/40 via-black/20 to-transparent",
  },
  {
    id: "pappa-kids",
    headline: "PAPPA — LITTLE STYLES, BIG SMILES",
    ctaLabel: "EXPLORE KIDS COLLECTION",
    href: "/category/kids",
    image: "/images/kids-girl-printed-tee.jpg",
    objectPosition: "object-center",
    align: "bottom",
    overlayTone: "from-black/70 via-black/25 to-black/10",
  },
];

const AUTOPLAY_MS = 5000;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback((index: number) => {
    setActiveIndex((index + HERO_SLIDES.length) % HERO_SLIDES.length);
    setResetKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [resetKey]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 45) {
      goTo(diff < 0 ? activeIndex + 1 : activeIndex - 1);
    }
    touchStartX.current = null;
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="HRIDOM Featured Campaigns"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="group relative h-[88svh] min-h-[540px] w-full overflow-hidden bg-[#2b1f15] sm:h-[100svh]"
    >
      {/* Stacked Cross-Fading Slides */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              isActive
                ? "z-10 opacity-100"
                : "pointer-events-none z-0 opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.headline}
              fill
              preload={idx === 0}
              quality={92}
              sizes="100vw"
              className={`object-cover ${slide.objectPosition} transition-transform duration-[5500ms] ease-out ${
                isActive ? "scale-100" : "scale-[1.04]"
              }`}
            />

            {/* Top soft wash so dark navbar text remains clearly legible */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#efe4d2]/55 via-[#efe4d2]/20 to-transparent"
            />

            {/* Readability overlay */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${slide.overlayTone}`}
            />

            {/* Slide Headline + Underlined CTA */}
            <div
              className={`relative z-10 flex h-full w-full flex-col items-center px-5 text-center sm:px-6 ${
                slide.align === "center"
                  ? "justify-center pt-14"
                  : "justify-end pb-18 sm:pb-22"
              }`}
            >
              <h1 className="max-w-4xl text-[26px] font-normal leading-snug tracking-[-0.01em] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)] sm:text-4xl lg:text-[42px]">
                {slide.headline}
              </h1>

              <Link
                href={slide.href}
                tabIndex={isActive ? 0 : -1}
                className="group/cta mt-4 inline-flex items-center gap-3 border-b border-white/85 pb-1.5 text-[10px] font-medium tracking-[0.2em] text-white uppercase drop-shadow-[0_1px_10px_rgba(0,0,0,0.5)] transition-all hover:border-white hover:opacity-90 sm:mt-5 sm:text-xs sm:tracking-[0.22em]"
              >
                <span>{slide.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5 stroke-[1.6] transition-transform duration-300 group-hover/cta:translate-x-1" />
              </Link>
            </div>
          </div>
        );
      })}

      {/* Subtle Desktop Prev/Next Arrows on Hover */}
      <button
        type="button"
        onClick={() => goTo(activeIndex - 1)}
        aria-label="Previous banner"
        className="absolute top-1/2 left-4 z-20 hidden -translate-y-1/2 rounded-full bg-black/25 p-2.5 text-white/85 opacity-0 backdrop-blur-xs transition-all hover:bg-black/45 hover:text-white group-hover:opacity-100 md:flex cursor-pointer"
      >
        <ChevronLeft className="h-4 w-4 stroke-[1.5]" />
      </button>
      <button
        type="button"
        onClick={() => goTo(activeIndex + 1)}
        aria-label="Next banner"
        className="absolute top-1/2 right-4 z-20 hidden -translate-y-1/2 rounded-full bg-black/25 p-2.5 text-white/85 opacity-0 backdrop-blur-xs transition-all hover:bg-black/45 hover:text-white group-hover:opacity-100 md:flex cursor-pointer"
      >
        <ChevronRight className="h-4 w-4 stroke-[1.5]" />
      </button>

      {/* 5 Pagination Dots (Matching Reference Screenshot) */}
      <div
        role="tablist"
        aria-label="Banner slides"
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5 sm:bottom-8"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show banner ${idx + 1}: ${slide.headline}`}
              onClick={() => goTo(idx)}
              className={`rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? "h-2.5 w-2.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.4)]"
                  : "h-1.5 w-1.5 bg-white/50 hover:bg-white/80"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
