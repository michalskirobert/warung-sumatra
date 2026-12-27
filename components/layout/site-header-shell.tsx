"use client";

import type { ReactNode } from "react";
import { useCompactHeader } from "../../features/navigation/use-compact-header";

export function SiteHeaderShell({ children }: { children: ReactNode }) {
  const { marker, progressBar, compact } = useCompactHeader();

  return (
    <>
      <span ref={marker} aria-hidden="true" className="pointer-events-none absolute top-6 left-0 h-px w-px print:hidden" />
      <header className="sticky top-0 z-40 isolate h-[68px] md:h-[74px] [--focus-color:#e5b76a] text-[#f4eee1] print:hidden">
        <div
          aria-hidden="true"
          data-compact={compact}
          className="pointer-events-none absolute -z-10 overflow-hidden border inset-0 rounded-none border-transparent border-b-[#e5b76a]/20 bg-[#0c241b] shadow-none data-[compact=true]:inset-y-[6px] data-[compact=true]:inset-x-[max(8px,calc((100%_-_78rem)/2))] data-[compact=true]:rounded-full data-[compact=true]:border-[#e5b76a]/30 data-[compact=true]:bg-[#0e2d22]/96 data-[compact=true]:shadow-[0_10px_28px_rgba(4,18,13,0.45)] data-[compact=true]:backdrop-blur-md motion-safe:transition-[inset,border-radius,background-color,border-color,box-shadow] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(.22,1,.36,1)]"
        >
          <span
            ref={progressBar}
            style={{ transform: "scaleX(0)" }}
            className="hidden md:block absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#e5b76a]/30 via-[#e5b76a] to-[#f4d493]/90"
          />
        </div>
        {children}
      </header>
    </>
  );
}
