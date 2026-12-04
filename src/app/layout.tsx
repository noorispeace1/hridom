import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Syncopate,
  Cormorant_Garamond,
} from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MobileMenuDrawer } from "@/components/layout/MobileMenuDrawer";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { Footer } from "@/components/layout/Footer";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const syncopate = Syncopate({
  variable: "--font-syncopate",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "HRIDOM — Contemporary Menswear, Sofira & Pappa",
  description:
    "Own the Occasion. Wear Hridom. Explore contemporary menswear, tailored heritage panjabis, blazers, Sofira womenswear, and Pappa kidswear.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${syncopate.variable} ${cormorant.variable} h-full`}
    >
      <body className="flex min-h-full flex-col overflow-x-clip bg-[#fcfaf7] text-[#171412]">
        <StoreProvider>
          <SiteHeader />
          <MobileMenuDrawer />
          <SearchOverlay />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
