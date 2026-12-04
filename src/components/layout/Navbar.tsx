"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, Heart, MapPin, User } from "lucide-react";
import { LEFT_NAV_ITEMS } from "@/data/navigation";
import { useStore } from "@/context/StoreContext";

interface NavbarProps {
  isTransparent: boolean;
  onHoverChange?: (hovering: boolean) => void;
}

export function Navbar({ isTransparent, onHoverChange }: NavbarProps) {
  const pathname = usePathname();
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);

  const {
    cartCount,
    wishlistCount,
    isSignedIn,
    setIsCartOpen,
    setIsSearchOpen,
    setIsMenuOpen,
  } = useStore();

  const handleEnter = (label: string | null) => {
    setHoveredMenu(label);
    onHoverChange?.(Boolean(label));
  };

  return (
    <div
      onMouseLeave={() => handleEnter(null)}
      className={`w-full transition-all duration-300 ${
        isTransparent
          ? "bg-gradient-to-b from-[#e8dcc9]/40 via-[#e8dcc9]/15 to-transparent text-[#181411]"
          : "border-b border-[#e8e2d9] bg-white text-[#171412] shadow-[0_2px_16px_rgba(0,0,0,0.04)]"
      }`}
    >
      <div className="mx-auto flex h-13 max-w-[1600px] items-center justify-between px-3.5 sm:h-14 sm:px-6 lg:px-10">
        {/* Left: Minimal Hamburger + Category Nav Links */}
        <div className="flex items-center gap-4 lg:gap-7">
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open navigation menu"
            className="group -ml-1.5 flex h-10 w-9 flex-col items-center justify-center gap-[5px] cursor-pointer"
          >
            <span className="h-[1px] w-5 bg-current transition-all duration-200 group-hover:w-6" />
            <span className="h-[1px] w-4 self-start ml-2 bg-current transition-all duration-200 group-hover:w-6" />
          </button>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-4 md:flex lg:gap-6"
          >
            {LEFT_NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/shop" && pathname.startsWith(item.href));
              return (
                <div
                  key={item.label}
                  onMouseEnter={() =>
                    handleEnter(item.featuredCategories ? item.label : null)
                  }
                  className="relative py-2"
                >
                  <Link
                    href={item.href}
                    className={`text-[11px] font-medium tracking-[0.12em] uppercase transition-opacity hover:opacity-65 ${
                      isActive ? "underline underline-offset-4" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                </div>
              );
            })}
          </nav>
        </div>

        {/* Center: Wide Futuristic Editorial HRIDOM Wordmark */}
        <Link
          href="/"
          aria-label="HRIDOM Home"
          className="absolute left-1/2 -translate-x-1/2 select-none"
        >
          <span className="font-[family-name:var(--font-syncopate)] text-[14px] font-normal tracking-[0.26em] uppercase sm:text-[18px] sm:tracking-[0.38em] lg:text-[21px] lg:tracking-[0.44em]">
            HRIDOM
          </span>
        </Link>

        {/* Right: Utility Navigation */}
        <div className="flex items-center gap-3 lg:gap-6">
          {/* Desktop utility links */}
          <div className="hidden items-center gap-4 xl:flex lg:gap-5">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="text-[11px] font-medium tracking-[0.12em] uppercase transition-opacity hover:opacity-65 cursor-pointer"
            >
              SEARCH
            </button>
            <Link
              href="/stores"
              className="text-[11px] font-medium tracking-[0.12em] uppercase transition-opacity hover:opacity-65"
            >
              FIND STORE
            </Link>
            <Link
              href="/account"
              className="text-[11px] font-medium tracking-[0.12em] uppercase transition-opacity hover:opacity-65"
            >
              {isSignedIn ? "ACCOUNT" : "SIGN IN"}
            </Link>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="text-[11px] font-medium tracking-[0.12em] uppercase transition-opacity hover:opacity-65 cursor-pointer"
            >
              CART ({cartCount})
            </button>
            <Link
              href="/wishlist"
              className="text-[11px] font-medium tracking-[0.12em] uppercase transition-opacity hover:opacity-65"
            >
              WISHLIST ({wishlistCount})
            </Link>
          </div>

          {/* Mobile & Tablet clean icon bar */}
          <div className="flex items-center gap-2 sm:gap-3.5 xl:hidden">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search"
              className="flex h-9 w-8 items-center justify-center transition-opacity hover:opacity-65 cursor-pointer"
            >
              <Search className="h-[17px] w-[17px] stroke-[1.4]" />
            </button>
            <Link
              href="/stores"
              aria-label="Find Store"
              className="hidden h-9 w-8 items-center justify-center transition-opacity hover:opacity-65 sm:inline-flex"
            >
              <MapPin className="h-[17px] w-[17px] stroke-[1.4]" />
            </Link>
            <Link
              href="/account"
              aria-label="Account"
              className="hidden h-9 w-8 items-center justify-center transition-opacity hover:opacity-65 sm:inline-flex"
            >
              <User className="h-[17px] w-[17px] stroke-[1.4]" />
            </Link>
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative flex h-9 w-8 items-center justify-center transition-opacity hover:opacity-65"
            >
              <Heart className="h-[17px] w-[17px] stroke-[1.4]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#171412] px-1 text-[9px] text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Cart"
              className="relative flex h-9 w-8 items-center justify-center transition-opacity hover:opacity-65 cursor-pointer"
            >
              <ShoppingBag className="h-[17px] w-[17px] stroke-[1.4]" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#171412] px-1 text-[9px] text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Hover Sub-navigation Strip */}
      {hoveredMenu && (
        <div className="hidden border-t border-[#e6dfd5] bg-white px-10 py-5 text-[#171412] md:block">
          <div className="mx-auto flex max-w-[1600px] items-center justify-between">
            <div className="flex flex-wrap items-center gap-8">
              <span className="text-[10px] font-semibold tracking-[0.2em] text-[#8a7d6f] uppercase">
                {hoveredMenu} COLLECTION
              </span>
              {LEFT_NAV_ITEMS.find(
                (i) => i.label === hoveredMenu
              )?.featuredCategories?.map((sub) => (
                <Link
                  key={sub.label}
                  href={sub.href}
                  onClick={() => handleEnter(null)}
                  className="text-[12px] tracking-[0.06em] text-[#171412] transition-colors hover:text-[#9a6b3b]"
                >
                  {sub.label}
                </Link>
              ))}
            </div>
            <Link
              href={
                LEFT_NAV_ITEMS.find((i) => i.label === hoveredMenu)?.href ||
                "/shop"
              }
              onClick={() => handleEnter(null)}
              className="text-[11px] font-medium tracking-[0.14em] uppercase underline underline-offset-4 hover:opacity-70"
            >
              VIEW ALL →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
