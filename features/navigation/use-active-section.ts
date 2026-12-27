"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const sectionIds = ["historia", "specjalnosci", "rytual", "kontakt"] as const;

export function useActiveSection() {
  const pathname = usePathname();
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    if (pathname !== "/" || !("IntersectionObserver" in window)) {
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));
    if (!elements.length) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = sectionIds.find((id) => visible.has(id)) ?? "";
        setActive(current);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0 },
    );

    for (const element of elements) observer.observe(element);
    return () => observer.disconnect();
  }, [pathname]);

  return pathname === "/" ? active : "";
}
