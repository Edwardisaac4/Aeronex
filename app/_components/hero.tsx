import { HERO_SLIDES } from "@/content/home";
import { HeroSlider } from "./hero-slider";

export function Hero() {
  return <HeroSlider slides={HERO_SLIDES} />;
}
