export type BrandLine = "hridom" | "sofira" | "pappa";

export type CategorySlug =
  | "men"
  | "women"
  | "kids"
  | "panjabi"
  | "shirts"
  | "outerwear"
  | "knitwear"
  | "trousers";

export type ProductSize = "S" | "M" | "L" | "XL" | "XXL" | "6Y" | "8Y" | "10Y" | "12Y";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  title: string;
  brand: BrandLine;
  category: "men" | "women" | "kids";
  subCategory: string;
  price: number;
  originalPrice?: number;
  badge?: "NEW" | "LIMITED" | "WINTER EDIT" | "-15%" | "-20%";
  image: string;
  hoverImage: string;
  sizes: ProductSize[];
  colors: ProductColor[];
  inStock: boolean;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  fabric: string;
  fit: string;
  description: string;
  care: string[];
}

export interface CartItem {
  product: Product;
  size: ProductSize;
  color: string;
  quantity: number;
}

export interface StoreLocation {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  type: "Flagship" | "Boutique";
}

export interface CategoryMeta {
  slug: string;
  title: string;
  brandLabel: string;
  eyebrow: string;
  subtitle: string;
  subCategories: string[];
}
