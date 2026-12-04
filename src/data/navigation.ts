import type { CategoryMeta, StoreLocation } from "@/types/store";

export const ANNOUNCEMENT_TEXT =
  "2 DAYS. BIG SAVINGS. 4th & 5th December Online Only.";

export interface NavItem {
  label: string;
  href: string;
  featuredCategories?: { label: string; href: string }[];
}

export const LEFT_NAV_ITEMS: NavItem[] = [
  {
    label: "HRIDOM",
    href: "/category/men",
    featuredCategories: [
      { label: "New Arrivals", href: "/category/men" },
      { label: "Panjabis & Traditional", href: "/category/men?sub=Panjabis" },
      { label: "Shirts & Polos", href: "/category/men?sub=Shirts+%26+Polos" },
      { label: "Blazers & Outerwear", href: "/category/men?sub=Blazers+%26+Outerwear" },
      { label: "Knitwear & Sweaters", href: "/category/men?sub=Knitwear" },
      { label: "Trousers & Chinos", href: "/category/men?sub=Trousers" },
    ],
  },
  {
    label: "SOFIRA",
    href: "/category/women",
    featuredCategories: [
      { label: "Crafted for Her", href: "/category/women" },
      { label: "Tailored Blazers", href: "/category/women?sub=Blazers" },
      { label: "Silk & Tunics", href: "/category/women?sub=Tunics" },
      { label: "Contemporary Co-ords", href: "/category/women?sub=Co-ords" },
    ],
  },
  {
    label: "PAPPA",
    href: "/category/kids",
    featuredCategories: [
      { label: "Little Styles, Big Smiles", href: "/category/kids" },
      { label: "Boys Shirts & Blazers", href: "/category/kids?sub=Shirts" },
      { label: "Festive Panjabis", href: "/category/kids?sub=Panjabis" },
    ],
  },
  {
    label: "SHOP",
    href: "/shop",
  },
];

export const CATEGORY_META: Record<string, CategoryMeta> = {
  men: {
    slug: "men",
    title: "Men's Collection",
    brandLabel: "HRIDOM",
    eyebrow: "HRIDOM MENSWEAR",
    subtitle:
      "Refined silhouettes crafted in breathable cottons, brushed suede, and tailored wool blends — designed for effortless presence.",
    subCategories: [
      "All",
      "Panjabis",
      "Shirts & Polos",
      "Blazers & Outerwear",
      "Knitwear",
      "Trousers",
    ],
  },
  women: {
    slug: "women",
    title: "Sofira — Women's Collection",
    brandLabel: "SOFIRA BY HRIDOM",
    eyebrow: "CRAFTED FOR HER",
    subtitle:
      "Understated elegance in linen suiting, fluid silk blends, and contemporary fusion silhouettes.",
    subCategories: ["All", "Blazers", "Tunics", "Co-ords", "Knitwear", "Trousers"],
  },
  kids: {
    slug: "kids",
    title: "Pappa — Kids' Best Collection",
    brandLabel: "PAPPA BY HRIDOM",
    eyebrow: "LITTLE STYLES, BIG SMILES",
    subtitle:
      "Soft breathable tailoring and miniature heritage pieces crafted for comfort and occasion.",
    subCategories: ["All", "Shirts", "Panjabis", "Dresses", "Outerwear", "Co-ords"],
  },
};

export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: "banani-flagship",
    name: "HRIDOM Flagship — Banani",
    city: "Dhaka",
    address: "Road 11, Block F, House 42, Banani C/A, Dhaka-1213",
    phone: "+880 1711-004820",
    hours: "10:30 AM – 10:00 PM (Daily)",
    type: "Flagship",
  },
  {
    id: "dhanmondi-boutique",
    name: "HRIDOM Boutique — Dhanmondi",
    city: "Dhaka",
    address: "Satmasjid Road, House 78, Dhanmondi, Dhaka-1209",
    phone: "+880 1711-004821",
    hours: "10:30 AM – 9:30 PM (Daily)",
    type: "Boutique",
  },
  {
    id: "gulshan-atelier",
    name: "HRIDOM & SOFIRA Atelier — Gulshan 2",
    city: "Dhaka",
    address: "Gulshan Avenue, Level 2, North Tower, Dhaka-1212",
    phone: "+880 1711-004822",
    hours: "11:00 AM – 10:00 PM (Daily)",
    type: "Flagship",
  },
  {
    id: "jamuna-future-park",
    name: "HRIDOM — Jamuna Future Park",
    city: "Dhaka",
    address: "Zone A, Level 1, Bashundhara R/A, Dhaka-1229",
    phone: "+880 1711-004823",
    hours: "11:00 AM – 9:30 PM (Closed Wednesday)",
    type: "Boutique",
  },
  {
    id: "chattogram-gec",
    name: "HRIDOM Flagship — Chattogram",
    city: "Chattogram",
    address: "CDA Avenue, GEC Circle, Chattogram-4000",
    phone: "+880 1711-004824",
    hours: "10:30 AM – 10:00 PM (Daily)",
    type: "Flagship",
  },
  {
    id: "sylhet-zindabazar",
    name: "HRIDOM — Sylhet Zindabazar",
    city: "Sylhet",
    address: "Al-Hamra Shopping City, Ground Floor, Sylhet-3100",
    phone: "+880 1711-004825",
    hours: "10:30 AM – 9:30 PM (Daily)",
    type: "Boutique",
  },
];

export const FOOTER_COLUMNS = {
  navigate: [
    { label: "Shop All", href: "/shop" },
    { label: "HRIDOM Men", href: "/category/men" },
    { label: "SOFIRA Women", href: "/category/women" },
    { label: "PAPPA Kids", href: "/category/kids" },
    { label: "About HRIDOM", href: "/about" },
    { label: "Store Locator", href: "/stores" },
    { label: "Contact", href: "/contact" },
  ],
  account: [
    { label: "Sign In / Register", href: "/account" },
    { label: "My Orders", href: "/track-order" },
    { label: "Track Order", href: "/track-order" },
    { label: "Wishlist", href: "/wishlist" },
  ],
  policies: [
    { label: "Terms & Conditions", href: "/about#terms" },
    { label: "Privacy Policy", href: "/about#privacy" },
    { label: "Shipping & Returns", href: "/about#shipping" },
    { label: "Help Center", href: "/contact" },
    { label: "Gift Vouchers", href: "/shop" },
  ],
  socials: [
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "TikTok", href: "https://tiktok.com" },
  ],
};
