"use client";

import { useState } from "react";
import Link from "next/link";
import { FOOTER_COLUMNS } from "@/data/navigation";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-[#e6dfd5] bg-[#140d0a] text-[#ede7de]">
      {/* Newsletter & Quick Actions Top Strip (Matching Gentle Park Structure) */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 px-6 py-12 lg:flex-row lg:items-center lg:px-10">
          <div className="max-w-lg">
            <h3 className="text-base font-medium tracking-[0.06em] text-white sm:text-lg">
              Never Miss a Moment in Fashion, Style &amp; Crafting
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#b8afa4]">
              Stay informed with HRIDOM&apos;s latest seasonal edits and
              exclusive online savings. We value your privacy — unsubscribe
              anytime, no questions asked.
            </p>
          </div>

          <div className="flex w-full max-w-xl flex-col gap-4 sm:flex-row sm:items-center">
            <form
              onSubmit={handleSubscribe}
              className="flex flex-1 border border-white/25 bg-white/5"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ENTER YOUR EMAIL ADDRESS"
                className="w-full bg-transparent px-4 py-3 text-[11px] tracking-[0.12em] text-white placeholder:text-white/45 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-white px-5 py-3 text-[11px] font-semibold tracking-[0.16em] text-[#140d0a] uppercase transition-colors hover:bg-[#e5d8c6] cursor-pointer"
              >
                {subscribed ? "JOINED" : "SUBSCRIBE"}
              </button>
            </form>

            <div className="flex items-center gap-3">
              <Link
                href="/stores"
                className="whitespace-nowrap border border-white/30 px-4 py-3 text-[10px] font-medium tracking-[0.16em] uppercase transition-colors hover:border-white hover:bg-white hover:text-[#140d0a]"
              >
                FIND A STORE
              </Link>
              <Link
                href="/track-order"
                className="whitespace-nowrap border border-white/30 px-4 py-3 text-[10px] font-medium tracking-[0.16em] uppercase transition-colors hover:border-white hover:bg-white hover:text-[#140d0a]"
              >
                TRACK ORDER
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-column Navigation */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-10 px-6 py-14 sm:grid-cols-3 lg:grid-cols-5 lg:px-10">
        {/* Brand Column */}
        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <span className="font-[family-name:var(--font-syncopate)] text-base tracking-[0.38em] text-white uppercase">
            HRIDOM
          </span>
          <p className="mt-4 text-xs leading-relaxed text-[#b8afa4]">
            Contemporary menswear, tailored heritage panjabis, SOFIRA
            womenswear, and PAPPA kids — crafted in Dhaka for modern occasions.
          </p>
          <div className="mt-5 space-y-1 text-[11px] text-[#9b9186]">
            <p>HRIDOM Flagship House, Road 11, Banani C/A, Dhaka-1213</p>
            <p>care@hridom.com · +880 1711-004820</p>
          </div>
        </div>

        {/* Navigate */}
        <div>
          <h4 className="text-[11px] font-semibold tracking-[0.18em] text-white uppercase">
            Navigate
          </h4>
          <ul className="mt-4 space-y-2.5">
            {FOOTER_COLUMNS.navigate.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-xs text-[#b8afa4] transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* My Account */}
        <div>
          <h4 className="text-[11px] font-semibold tracking-[0.18em] text-white uppercase">
            My Account
          </h4>
          <ul className="mt-4 space-y-2.5">
            {FOOTER_COLUMNS.account.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-xs text-[#b8afa4] transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h4 className="text-[11px] font-semibold tracking-[0.18em] text-white uppercase">
            Client Care
          </h4>
          <ul className="mt-4 space-y-2.5">
            {FOOTER_COLUMNS.policies.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-xs text-[#b8afa4] transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h4 className="text-[11px] font-semibold tracking-[0.18em] text-white uppercase">
            Follow HRIDOM
          </h4>
          <ul className="mt-4 space-y-2.5">
            {FOOTER_COLUMNS.socials.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-[#b8afa4] transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Copyright & Payment Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-6 py-5 text-[11px] text-[#8d847a] sm:flex-row lg:px-10">
          <p>© 2026 HRIDOM. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3 tracking-[0.1em] uppercase">
            <span className="border border-white/15 px-2.5 py-1 text-[10px]">
              VISA
            </span>
            <span className="border border-white/15 px-2.5 py-1 text-[10px]">
              MASTERCARD
            </span>
            <span className="border border-white/15 px-2.5 py-1 text-[10px]">
              bKash
            </span>
            <span className="border border-white/15 px-2.5 py-1 text-[10px]">
              NAGAD
            </span>
            <span className="border border-white/15 px-2.5 py-1 text-[10px]">
              COD
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
