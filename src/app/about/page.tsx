export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-20">
      <p className="text-[10px] font-semibold tracking-[0.26em] text-[#9a6b3b] uppercase">
        THE HOUSE OF HRIDOM
      </p>
      <h1 className="mt-2 text-3xl font-normal text-[#171412] sm:text-4xl">
        Crafted for the Occasion
      </h1>
      <p className="mt-5 text-sm leading-relaxed text-[#4f473f]">
        Born in Dhaka, HRIDOM brings together architectural menswear, SOFIRA
        contemporary womenswear, and PAPPA kidswear under one cohesive design
        language — balancing breathable natural textiles with timeless tailoring.
      </p>

      <div className="mt-12 space-y-10 border-t border-[#e6dfd5] pt-10 text-xs leading-relaxed text-[#5c544b] sm:text-sm">
        <section id="shipping">
          <h2 className="text-sm font-semibold tracking-[0.16em] text-[#171412] uppercase">
            Shipping &amp; Returns
          </h2>
          <p className="mt-2">
            Orders inside Dhaka are dispatched within 24 hours; nationwide
            courier delivery arrives in 2–4 business days. Unworn pieces with
            original tags may be exchanged within 7 days at any HRIDOM boutique.
          </p>
        </section>

        <section id="privacy">
          <h2 className="text-sm font-semibold tracking-[0.16em] text-[#171412] uppercase">
            Privacy Policy
          </h2>
          <p className="mt-2">
            We respect your privacy and protect every personal detail shared
            during browsing, checkout, or newsletter enrollment.
          </p>
        </section>

        <section id="terms">
          <h2 className="text-sm font-semibold tracking-[0.16em] text-[#171412] uppercase">
            Terms &amp; Conditions
          </h2>
          <p className="mt-2">
            All prices are listed in Bangladeshi Taka (BDT) inclusive of
            applicable VAT. Limited seasonal editions are available while
            atelier stock lasts.
          </p>
        </section>
      </div>
    </div>
  );
}
