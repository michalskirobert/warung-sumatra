"use client";

import { type KeyboardEvent, useRef, useState } from "react";

export const rempahSpices = [
  { id: "serai", svg: "lemongrass-bundle", angle: 0 },
  { id: "lengkuas", svg: "turmeric-galangal", angle: 72 },
  { id: "cabai", svg: "red-chilies", angle: 144 },
  { id: "bungaLawang", svg: "star-anise", angle: 216 },
  { id: "ladaHitam", svg: "pepper-vine", angle: 288 },
] as const;

export function useRempahShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    let nextIndex = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (activeIndex + 1) % rempahSpices.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (activeIndex - 1 + rempahSpices.length) % rempahSpices.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = rempahSpices.length - 1;
    if (nextIndex < 0) return;
    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  return {
    activeIndex,
    activeSpice: rempahSpices[activeIndex],
    tabRefs,
    select: setActiveIndex,
    onKeyDown,
  };
}
