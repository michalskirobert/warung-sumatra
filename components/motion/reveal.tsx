"use client";

import type { ReactNode } from "react";
import { useReveal } from "../../features/motion/use-reveal";

export function Reveal({ children, className = "", delay = 0, distance = 14, duration = 460 }: { children: ReactNode; className?: string; delay?: number; distance?: number; duration?: number }) {
  const ref = useReveal(delay, distance, duration);
  return <div ref={ref} className={`motion-safe:data-[reveal=pending]:opacity-0 ${className}`}>{children}</div>;
}
