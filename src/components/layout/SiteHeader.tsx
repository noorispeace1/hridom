"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { useStore } from "@/context/StoreContext";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { isCartOpen, isSearchOpen, isMenuOpen } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hoveringNav, setHoveringNav] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      // Turn solid white once user starts scrolling down into content
      setScrolled(y > 36);

      // Hide navbar cleanly after scrolling past the hero + winter banner showcase
      const hideThreshold = isHome
        ? Math.round(window.innerHeight * 1.15)
        : 320;
      setHidden(y > hideThreshold);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [isHome]);

  const anyDrawerOpen = isCartOpen || isSearchOpen || isMenuOpen;
  const shouldHide = hidden && !hoveringNav && !anyDrawerOpen;
  const isTransparent = isHome && !scrolled && !hoveringNav;

  return (
    <header
      className={`${
        isHome ? "fixed top-0 left-0 right-0" : "sticky top-0"
      } z-40 transition-all duration-300 ease-out ${
        shouldHide
          ? "-translate-y-full opacity-0 pointer-events-none"
          : "translate-y-0 opacity-100"
      }`}
    >
      <AnnouncementBar />
      <Navbar
        isTransparent={isTransparent}
        onHoverChange={setHoveringNav}
      />
    </header>
  );
}
