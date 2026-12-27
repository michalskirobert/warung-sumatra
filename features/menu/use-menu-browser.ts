"use client";

import { useT } from "next-i18next/client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { categories, filterCatalog } from "./catalog";
import { localizeCatalog } from "./localized-catalog";

export type DietFilter = "all" | "vegan" | "gf";

function hasMarker(entry: readonly (string | undefined)[], marker: "**" | "*") {
  const text = entry.slice(0, 3).filter(Boolean).join(" ");
  if (marker === "**") return text.includes("**");
  return /(^|[,(\s])\*(?=[,)\s]|$)/.test(text);
}

export function useMenuBrowser() {
  const { t } = useT();
  const [query, setQuery] = useState("");
  const [diet, setDiet] = useState<DietFilter>("all");
  const [active, setActive] = useState(categories[0].id);
  const categoryJump = useRef<number | null>(null);
  const search = useRef<HTMLInputElement>(null);
  const catalog = useMemo(() => localizeCatalog(t), [t]);

  const groups = useMemo(() => {
    const searched = filterCatalog(query, catalog);
    if (diet === "all") return searched;
    const marker = diet === "vegan" ? "**" : "*";
    return searched
      .map((category) => {
        const items = category.items.filter((item) => hasMarker(item, marker));
        const displayedExtras = category.displayedExtras.filter((extra) => hasMarker(extra, marker));
        return { ...category, items, displayedExtras };
      })
      .filter((category) => category.items.length || category.displayedExtras.length);
  }, [query, diet, catalog]);

  const isFiltering = Boolean(query.trim()) || diet !== "all";

  useEffect(() => {
    const focusCategory = () => {
      const category = categories.find(({ id }) => window.location.hash === `#${id}`);
      if (category) document.getElementById(category.id)?.querySelector("h2")?.focus({ preventScroll: true });
    };
    focusCategory();
    window.addEventListener("hashchange", focusCategory);
    return () => window.removeEventListener("hashchange", focusCategory);
  }, []);

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        event.key === "/" &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !target?.closest("input, textarea, select, [contenteditable=true], dialog[open]")
      ) {
        event.preventDefault();
        search.current?.focus();
      }
      if (event.key === "Escape" && document.activeElement === search.current) setQuery("");
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (categoryJump.current !== null) return;
      const sections = groups
        .map((group) => document.getElementById(group.id))
        .filter((element): element is HTMLElement => Boolean(element));
      const threshold = 240;
      const current = sections.filter((section) => section.getBoundingClientRect().top <= threshold).at(-1) ?? sections[0];
      if (current) setActive(current.id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const finishJump = () => {
      if (categoryJump.current === null) return;
      window.clearTimeout(categoryJump.current);
      categoryJump.current = null;
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("scrollend", finishJump);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("scrollend", finishJump);
      cancelAnimationFrame(frame);
    };
  }, [groups]);

  useEffect(() => () => {
    if (categoryJump.current !== null) window.clearTimeout(categoryJump.current);
  }, []);

  const chooseCategory = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (categoryJump.current !== null) window.clearTimeout(categoryJump.current);
    categoryJump.current = window.setTimeout(() => {
      categoryJump.current = null;
    }, 1200);
    setActive(id);
    document.getElementById(id)?.querySelector("h2")?.focus({ preventScroll: true });
  };

  function clearSearch() {
    setQuery("");
    setDiet("all");
    search.current?.focus();
  }

  return { query, setQuery, diet, setDiet, isFiltering, active, search, groups, chooseCategory, clearSearch };
}
