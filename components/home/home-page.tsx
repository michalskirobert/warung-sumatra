import { HomeMain } from "./home-main";
import { SiteFooter } from "../layout/site-footer";
import { SiteHeader } from "../layout/site-header";
import { FeaturedDishSection } from "./featured-dish-section";
import { HomeHero } from "./home-hero";
import { MenuCallout } from "./menu-callout";
import { StorySection } from "./story-section";
import { RitualSection } from "./ritual-section";
import { VisitSection } from "./visit-section";

export default function HomePage() {
  return <><SiteHeader /><HomeMain><HomeHero /><StorySection /><FeaturedDishSection /><RitualSection /><MenuCallout /><VisitSection /></HomeMain><SiteFooter /></>;
}
