"use client";

import type { ReactNode } from "react";
import { useHomeMenuReturn } from "../../features/navigation/use-home-menu-return";

export function HomeMain({ children }: { children: ReactNode }) {
  const rememberMenuLink = useHomeMenuReturn();

  return (
    <main id="main-content" tabIndex={-1} className="isolate" onClick={rememberMenuLink}>
      {children}
    </main>
  );
}
