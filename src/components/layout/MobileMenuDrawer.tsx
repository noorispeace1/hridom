"use client";

import Link from "next/link";
import { X, ArrowRight, MapPin, User, Heart, Package } from "lucide-react";
import { LEFT_NAV_ITEMS } from "@/data/navigation";
import { useStore } from "@/context/StoreContext";

export function MobileMenuDrawer() {
  const { isMenuOpen, setIsMenuOpen, wishlistCount, isSignedIn } = useStore();

  if (!isMenuOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px] transition-opacity"
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col justify-between bg-[#fcfaf7] p-7 text-[#171412] shadow-2xl overflow-y-auto">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#e6dfd5] pb-5">
            <span className="font-[family-name:var(--font-syncopate)] text-sm tracking-[0.38em] uppercase">
              HRIDOM
            </span>
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
              className="p-1 text-[#171412]/70 hover:text-[#171412] cursor-pointer"
            >
              <X className="h-5 w-5 stroke-[1.4]" />
            </button>
          </div>

          {/* Primary Brands & Categories */}
          <div className="mt-7 space-y-6">
            {LEFT_NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="border-b border-[#ece6dd] pb-5 last:border-b-0"
              >
                <Link
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-between text-xs font-semibold tracking-[0.2em] uppercase hover:text-[#9a6b3b]"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                </Link>

                {item.featuredCategories && (
                  <ul className="mt-3.5 space-y-2.5 pl-1">
                    {item.featuredCategories.map((sub) => (
                      <li key={sub.label}>
                        <Link
                          href={sub.href}
                          onClick={() => setIsMenuOpen(false)}
                          className="text-[13px] text-[#5c544b] transition-colors hover:text-[#171412]"
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Utility Links */}
        <div className="mt-8 space-y-3 border-t border-[#e6dfd5] pt-6 text-xs tracking-[0.12em] uppercase">
          <Link
            href="/stores"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-3 py-1.5 text-[#3a342e] hover:text-[#9a6b3b]"
          >
            <MapPin className="h-4 w-4 stroke-[1.4]" />
            <span>Find a Store</span>
          </Link>
          <Link
            href="/track-order"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-3 py-1.5 text-[#3a342e] hover:text-[#9a6b3b]"
          >
            <Package className="h-4 w-4 stroke-[1.4]" />
            <span>Track Order</span>
          </Link>
          <Link
            href="/wishlist"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-3 py-1.5 text-[#3a342e] hover:text-[#9a6b3b]"
          >
            <Heart className="h-4 w-4 stroke-[1.4]" />
            <span>Wishlist ({wishlistCount})</span>
          </Link>
          <Link
            href="/account"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-3 py-1.5 text-[#3a342e] hover:text-[#9a6b3b]"
          >
            <User className="h-4 w-4 stroke-[1.4]" />
            <span>{isSignedIn ? "My Account" : "Sign In / Register"}</span>
          </Link>
        </div>
      </aside>
    </div>
  );
}
