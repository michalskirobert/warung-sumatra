"use client";

import { usePathname } from "next/navigation";
import { type KeyboardEvent, type MouseEvent, useEffect, useRef, useState } from "react";

export function useMobileNav() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const previousOverflow = useRef<string | null>(null);
  const destination = useRef<string | null>(null);
  const motion = useRef<Animation | null>(null);
  const closing = useRef(false);

  function open() {
    const element = dialog.current;
    if (!element || element.open) return;

    destination.current = null;
    previousOverflow.current = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    setExpanded(true);

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      motion.current = element.animate(
        [{ clipPath: "inset(0 0 100% 0 round 24px)" }, { clipPath: "inset(0 0 0% 0 round 24px)" }],
        { duration: 340, easing: "cubic-bezier(.22, 1, .36, 1)" },
      );
    }
  }

  function close() {
    const element = dialog.current;
    if (!element?.open || closing.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.close();
      return;
    }

    const clipPath = getComputedStyle(element).clipPath;
    motion.current?.cancel();
    closing.current = true;
    element.dataset.closing = "true";
    motion.current = element.animate(
      [{ clipPath: clipPath === "none" ? "inset(0 0 0% 0 round 24px)" : clipPath }, { clipPath: "inset(0 0 100% 0 round 24px)" }],
      { duration: 210, easing: "ease-in", fill: "forwards" },
    );
    motion.current.onfinish = () => element.close();
  }

  function restore() {
    if (dialog.current?.open) return;
    closing.current = false;
    dialog.current?.removeAttribute("data-closing");
    motion.current?.cancel();
    setExpanded(false);
    if (previousOverflow.current !== null) {
      document.body.style.overflow = previousOverflow.current;
      previousOverflow.current = null;
    }

    const target = destination.current ? document.getElementById(destination.current) : null;
    destination.current = null;
    if (target) {
      target.focus({ preventScroll: true });
    } else if (trigger.current?.getClientRects().length) {
      trigger.current.focus({ preventScroll: true });
    }
  }

  function cycleFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab" || event.altKey || event.ctrlKey || event.metaKey) return;

    const controls = event.currentTarget.querySelectorAll<HTMLElement>(
      "a[href], button:not([disabled]), select:not([disabled])",
    );
    const first = controls[0];
    const last = controls[controls.length - 1];
    const active = document.activeElement;
    if (event.shiftKey ? active === first : active === last) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }

  function follow(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const url = new URL(event.currentTarget.href);
    if (url.pathname === window.location.pathname && url.hash) {
      destination.current = decodeURIComponent(url.hash.slice(1));
    }
    dialog.current?.close();
  }

  useEffect(() => {
    const hash = window.location.hash;
    if (pathname !== "/" || !["#start", "#historia", "#specjalnosci", "#rytual", "#kontakt"].includes(hash)) return;
    document.getElementById(hash.slice(1))?.focus({ preventScroll: true });
  }, [pathname]);

  useEffect(() => {
    const breakpoint = window.matchMedia("(min-width: 768px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const element = dialog.current;
    const resize = () => { if (breakpoint.matches && element?.open) element.close(); };
    const stopMotion = () => {
      if (!reducedMotion.matches) return;
      if (closing.current) element?.close();
      motion.current?.cancel();
    };
    breakpoint.addEventListener("change", resize);
    reducedMotion.addEventListener("change", stopMotion);
    return () => {
      breakpoint.removeEventListener("change", resize);
      reducedMotion.removeEventListener("change", stopMotion);
      motion.current?.cancel();
      if (previousOverflow.current !== null) document.body.style.overflow = previousOverflow.current;
    };
  }, []);

  return { expanded, dialog, trigger, open, close, restore, follow, cycleFocus };
}
