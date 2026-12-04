"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const STACK_IMAGES = [
  { src: "/images/col-women.jpg", alt: "HRIDOM & SOFIRA Lifestyle" },
  { src: "/images/hero-editorial.jpg", alt: "HRIDOM Architectural Tailoring" },
  { src: "/images/prod-jacket-espresso.jpg", alt: "HRIDOM Outerwear Craft" },
  { src: "/images/kids-girl-printed-tee.jpg", alt: "PAPPA by HRIDOM" },
];

const SOCIAL_LOOKBOOK = [
  {
    src: "/images/hero-editorial.jpg",
    alt: "HRIDOM Golden Archway Campaign",
    pos: "object-[70%_20%]",
  },
  {
    src: "/images/prod-jacket-espresso.jpg",
    alt: "HRIDOM Espresso Suede Look",
    pos: "object-top",
  },
  {
    src: "/images/col-women.jpg",
    alt: "SOFIRA Linen Tailoring",
    pos: "object-top",
  },
  {
    src: "/images/kids-boy-winter-jacket.jpg",
    alt: "PAPPA Winter Outerwear",
    pos: "object-center",
  },
  {
    src: "/images/kids-boy-terracotta-knit.jpg",
    alt: "PAPPA Knitwear Detail",
    pos: "object-top",
  },
];

export function AboutAndSocialSection() {
  const [frontIdx, setFrontIdx] = useState(0);

  const cycleStack = () => {
    setFrontIdx((prev) => (prev + 1) % STACK_IMAGES.length);
  };

  return (
    <>
      {/* 1. "At Hridom, we craft more than just clothing..." Stacked Editorial Block */}
      <section className="w-full bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 px-6 md:grid-cols-12 md:gap-12">
          {/* Left: Cascading 4-Card Layered Photo Stack */}
          <div className="flex justify-center md:col-span-6 md:justify-end">
            <button
              type="button"
              onClick={cycleStack}
              aria-label="Cycle HRIDOM lifestyle cards"
              className="relative ml-10 h-[320px] w-[235px] cursor-pointer text-left sm:ml-14 sm:h-[380px] sm:w-[275px]"
            >
              {STACK_IMAGES.map((img, i) => {
                // Depth 0 = front card, Depth 1..3 = cards peeking behind to the left
                const depth =
                  (i - frontIdx + STACK_IMAGES.length) % STACK_IMAGES.length;

                const layerStyles = [
                  "z-40 translate-x-0 scale-100 opacity-100 shadow-[0_14px_35px_rgba(0,0,0,0.12)]",
                  "z-30 -translate-x-5 scale-[0.94] opacity-95 shadow-md sm:-translate-x-6",
                  "z-20 -translate-x-10 scale-[0.88] opacity-90 shadow-sm sm:-translate-x-12",
                  "z-10 -translate-x-14 scale-[0.82] opacity-85 sm:-translate-x-17",
                ][depth];

                return (
                  <div
                    key={img.src}
                    className={`absolute inset-0 overflow-hidden bg-[#f2ece3] transition-all duration-500 ease-out ${layerStyles}`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="280px"
                      className="object-cover object-top"
                    />
                  </div>
                );
              })}
            </button>
          </div>

          {/* Right: Editorial Brand Story Copy */}
          <div className="md:col-span-6">
            <h2 className="text-[22px] font-normal leading-[1.32] tracking-[-0.01em] text-[#171412] sm:text-[26px] lg:text-[28px]">
              At Hridom,
              <br />
              we craft more than just clothing; we
              <br />
              create a lifestyle
            </h2>

            <p className="mt-5 max-w-md text-[11px] leading-relaxed text-[#6f675f] sm:text-xs">
              Our designs strike a neat balance between modern allure and
              classic elegance, letting you show off your unique style with
              confidence. Check out our journey and be part of the Hridom
              fashion wave!
            </p>

            <Link
              href="/about"
              className="group mt-6 inline-flex items-center gap-2 border-b border-[#171412] pb-1 text-[10px] font-medium tracking-[0.18em] text-[#171412] uppercase transition-opacity hover:opacity-70"
            >
              <span>MORE ABOUT US</span>
              <ArrowRight className="h-3 w-3 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. "Follow Us @Hridom" + 5-Column Lookbook Strip */}
      <section className="w-full border-t border-[#efebe4] bg-[#fafafa] pt-12 pb-10 sm:pt-16 sm:pb-12">
        <div className="px-4 text-center">
          <h2 className="text-xl font-normal tracking-[-0.01em] text-[#171412] sm:text-2xl">
            Follow Us @Hridom
          </h2>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            className="mt-1.5 inline-block text-[9px] font-medium tracking-[0.22em] text-[#8a7d6f] uppercase transition-colors hover:text-[#171412]"
          >
            FACEBOOK
          </a>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-0 sm:grid-cols-3 lg:grid-cols-5">
          {SOCIAL_LOOKBOOK.map((item, idx) => (
            <a
              key={`${item.src}-${idx}`}
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className={`group relative aspect-[3/4] overflow-hidden bg-[#eae4dc] ${
                idx === 4 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                className={`object-cover ${item.pos} transition-transform duration-700 group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
