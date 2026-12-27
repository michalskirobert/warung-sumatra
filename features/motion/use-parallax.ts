"use client";

import { useEffect, useRef } from "react";
import { registerParallax } from "./parallax-controller";

export function useParallax(strength: number) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    return registerParallax(node, strength);
  }, [strength]);

  return ref;
}
