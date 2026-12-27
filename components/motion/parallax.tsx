"use client";

import type { ReactNode } from "react";
import { useParallax } from "../../features/motion/use-parallax";

export function Parallax({
  children,
  className = "",
  strength = 0.08,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useParallax(strength);
  return (
    <div ref={ref} className={`motion-safe:will-change-transform ${className}`}>
      {children}
    </div>
  );
}
