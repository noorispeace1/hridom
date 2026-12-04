import { PRODUCTS } from "@/data/products";
import { CollectionSplitShowcase } from "@/components/home/CollectionSplitShowcase";

export function WinterShowcaseSection() {
  const menProducts = PRODUCTS.filter((p) => p.category === "men");
  const womenProducts = PRODUCTS.filter((p) => p.category === "women");
  const kidsProducts = PRODUCTS.filter((p) => p.category === "kids");

  return (
    <>
      {/* 1. HRIDOM MEN'S COLLECTION: Sticky Photo Left + 8 Products Right */}
      <CollectionSplitShowcase
        titleLines={["HRIDOM", "MEN'S", "COLLECTION"]}
        ctaLabel="VIEW ALL COLLECTION"
        ctaHref="/category/men"
        image="/images/prod-jacket-espresso.jpg"
        imageAlt="HRIDOM Men's Collection"
        imagePosition="object-top"
        products={menProducts}
        imageSide="left"
      />

      {/* 2. SOFIRA WOMEN'S COLLECTION: 8 Products Left + Sticky Photo Right */}
      <CollectionSplitShowcase
        titleLines={["SOFIRA", "WOMEN'S", "COLLECTION"]}
        ctaLabel="VIEW ALL COLLECTION"
        ctaHref="/category/women"
        image="/images/col-women.jpg"
        imageAlt="SOFIRA Women's Collection"
        imagePosition="object-top"
        products={womenProducts}
        imageSide="right"
      />

      {/* 3. PAPPA KID'S BEST COLLECTION: Sticky Photo Left + 8 Products Right */}
      <CollectionSplitShowcase
        titleLines={["PAPPA KID'S", "BEST COLLECTION"]}
        ctaLabel="VIEW ALL COLLECTION"
        ctaHref="/category/kids"
        image="/images/kids-girl-printed-tee.jpg"
        imageAlt="PAPPA Kid's Best Collection"
        imagePosition="object-center"
        products={kidsProducts}
        imageSide="left"
      />
    </>
  );
}
