"use client";

import { useEffect, useRef } from "react";
import { observeReveal } from "./reveal-observer";

export function useReveal(delay: number, distance: number, duration: number) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window) || !element.animate) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const rect = element.getBoundingClientRect();
    if (preference.matches || rect.top < window.innerHeight + 48) return;

    element.dataset.reveal = "pending";
    let animation: Animation | undefined;
    const stop = observeReveal(element, () => {
      delete element.dataset.reveal;
      animation = element.animate(
        [
          { opacity: 0, transform: `translate3d(0, ${distance}px, 0) scale(0.985)` },
          { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
        ],
        { duration, delay, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "backwards" },
      );
    });

    function showImmediately() {
      stop();
      animation?.cancel();
      if (element) delete element.dataset.reveal;
    }

    function onPreferenceChange() {
      if (preference.matches) showImmediately();
    }

    element.addEventListener("focusin", showImmediately);
    preference.addEventListener("change", onPreferenceChange);
    return () => {
      showImmediately();
      element.removeEventListener("focusin", showImmediately);
      preference.removeEventListener("change", onPreferenceChange);
    };
  }, [delay, distance, duration]);

  return ref;
}
