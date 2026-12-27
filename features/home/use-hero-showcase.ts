"use client";

import { type KeyboardEvent, useRef, useState } from "react";

export const heroSlides = [
  {
    id: "feast",
    src: "/hero/set_1.jpg",
    titleKey: "hero.slide0.title",
    captionKey: "hero.slide0.caption",
    objectPosition: "50% 50%",
  },
  {
    id: "goreng",
    src: "/og-image-goreng.jpeg",
    titleKey: "hero.slide1.title",
    captionKey: "hero.slide1.caption",
    objectPosition: "50% 50%",
  },
  {
    id: "soup",
    src: "/foods/panko_soup.jpeg",
    titleKey: "hero.slide2.title",
    captionKey: "hero.slide2.caption",
    objectPosition: "50% 54%",
  },
] as const;

export function useHeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    let nextIndex = -1;
    if (event.key === "ArrowRight") nextIndex = (activeIndex + 1) % heroSlides.length;
    else if (event.key === "ArrowLeft") nextIndex = (activeIndex - 1 + heroSlides.length) % heroSlides.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = heroSlides.length - 1;
    if (nextIndex < 0) return;
    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  return {
    activeIndex,
    activeSlide: heroSlides[activeIndex],
    tabRefs,
    select: setActiveIndex,
    onKeyDown,
  };
}
