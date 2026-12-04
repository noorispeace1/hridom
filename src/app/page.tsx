import { HeroSection } from "@/components/home/HeroSection";
import { WinterShowcaseSection } from "@/components/home/WinterShowcaseSection";
import { BestCategoriesSection } from "@/components/home/BestCategoriesSection";
import { AboutAndSocialSection } from "@/components/home/AboutAndSocialSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WinterShowcaseSection />
      <BestCategoriesSection />
      <AboutAndSocialSection />
    </>
  );
}
