import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CampaignBanner() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-22">
      <div className="grid grid-cols-1 overflow-hidden bg-[#1e1610] text-white lg:grid-cols-12">
        <div className="relative aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[480px]">
          <Image
            src="/images/hero-editorial.jpg"
            alt="HRIDOM Tailoring Campaign"
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center"
          />
        </div>

        <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-5 lg:p-14">
          <p className="text-[10px] tracking-[0.26em] text-[#d6be9f] uppercase">
            AUTUMN / WINTER CAMPAIGN
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-cormorant)] text-3xl font-normal leading-tight sm:text-4xl">
            Architectural Tailoring &amp; Heritage Craft
          </h2>
          <p className="mt-4 text-xs leading-relaxed text-[#cfc5b9] sm:text-sm">
            From brushed camel suede blazers and fine merino mock-necks to
            breathable cotton Panjabis — every HRIDOM piece is sculpted for
            quiet confidence.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/category/men"
              className="inline-flex items-center gap-2.5 bg-white px-6 py-3 text-[11px] font-semibold tracking-[0.18em] text-[#171412] uppercase transition-colors hover:bg-[#e5d8c6]"
            >
              <span>Explore Men</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/stores"
              className="inline-flex items-center gap-2 border border-white/35 px-6 py-3 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:border-white hover:bg-white/10"
            >
              <span>Visit Flagship</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
