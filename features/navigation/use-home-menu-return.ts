"use client";

import { useEffect, type MouseEvent } from "react";

const returnKey = "warungMenuReturn";

export function useHomeMenuReturn() {
  useEffect(() => {
    let frame = 0;
    const restore = () => {
      const saved = window.history.state?.[returnKey] as { id: string; top: number; restoration: ScrollRestoration } | undefined;
      if (!saved) return;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const link = document.getElementById(saved.id);
        if (!link?.id) return;

        window.history.replaceState({ ...window.history.state, [returnKey]: null }, "");
        window.history.scrollRestoration = saved.restoration;
        link.focus({ preventScroll: true });
        window.scrollBy({ top: link.getBoundingClientRect().top - saved.top, behavior: "instant" });
      });
    };

    restore();
    window.addEventListener("pageshow", restore);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pageshow", restore);
    };
  }, []);

  return function rememberMenuLink(event: MouseEvent<HTMLElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest<HTMLAnchorElement>("a[data-menu-category]");
    if (!link?.id) return;
    window.history.replaceState({
      ...window.history.state,
      [returnKey]: {
        id: link.id,
        top: link.getBoundingClientRect().top,
        restoration: window.history.scrollRestoration,
      },
    }, "");
    window.history.scrollRestoration = "manual";
  };
}
