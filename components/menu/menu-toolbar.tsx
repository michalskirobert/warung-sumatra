"use client";

import { useT } from "next-i18next/client";
import Image from "next/image";
import Link from "next/link";
import type { MouseEvent, RefObject } from "react";
import { categories } from "../../features/menu/catalog";
import type { DietFilter } from "../../features/menu/use-menu-browser";

type Props = {
  query: string;
  setQuery: (value: string) => void;
  diet: DietFilter;
  setDiet: (value: DietFilter) => void;
  isFiltering: boolean;
  active: string;
  search: RefObject<HTMLInputElement | null>;
  chooseCategory: (event: MouseEvent<HTMLAnchorElement>, id: string) => void;
  clearSearch: () => void;
};

const dietOptions: readonly { value: DietFilter; labelKey: string }[] = [
  { value: "all", labelKey: "menu.filterAll" },
  { value: "vegan", labelKey: "menu.filterVegan" },
  { value: "gf", labelKey: "menu.filterGlutenFree" },
];

export function MenuToolbar({
  query,
  setQuery,
  diet,
  setDiet,
  isFiltering,
  active,
  search,
  chooseCategory,
  clearSearch,
}: Props) {
  const { t } = useT();
  return (
    <div className="sticky top-[68px] md:top-[74px] z-30 -mx-5 border-b border-[#09291c]/12 bg-[#fcf6e8]/95 px-5 py-2 backdrop-blur-sm sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0 lg:py-3">
      <label htmlFor="menu-search" className="sr-only">
        {t("menu.search")}
      </label>
      <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
        <div className="flex min-w-[180px] flex-1 items-center gap-2 rounded-full border border-[#09291c]/20 bg-white px-3 shadow-[0_2px_10px_rgba(12,36,27,0.04)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#963d27] sm:px-4 lg:max-w-lg">
          <Image src="/design/icons/search.svg" width={18} height={18} alt="" unoptimized className="shrink-0 brightness-0 opacity-70" />
          <input
            ref={search}
            id="menu-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("menu.searchPlaceholder")}
            className="h-10 min-w-0 flex-1 bg-transparent text-sm focus-visible:outline-none sm:h-11"
          />
          <kbd className="hidden rounded border border-[#09291c]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#48544c] sm:block">
            /
          </kbd>
        </div>

        <div
          role="group"
          aria-label={t("menu.filterGroupLabel")}
          className="order-3 flex w-full items-center gap-1 overflow-x-auto rounded-full border border-[#09291c]/15 bg-[#f4e8d0]/70 p-0.5 md:order-none md:inline-flex md:w-auto"
        >
          {dietOptions.map(({ value, labelKey }) => {
            const selected = diet === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={selected}
                onClick={() => setDiet(value)}
                className={`min-h-9 flex-1 shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3 text-xs font-semibold md:flex-none motion-safe:transition-[background-color,color] motion-safe:duration-200 ${
                  selected
                    ? "bg-[#0c241b] text-[#faf2df] shadow-xs"
                    : "text-[#21372b]/80 hover:bg-white/60 hover:text-[#0c241b]"
                }`}
              >
                {t(labelKey)}
              </button>
            );
          })}
        </div>

        {isFiltering && (
          <button
            type="button"
            onClick={clearSearch}
            className="min-h-10 shrink-0 cursor-pointer rounded-full border border-[#963d27]/35 px-3 text-xs font-semibold text-[#963d27] hover:bg-[#963d27]/10 sm:min-h-11"
          >
            {t("menu.clear")}
          </button>
        )}

        <Link
          href="/menu/druk"
          aria-label={t("menu.print")}
          className="ml-auto flex min-h-10 min-w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-[#193a2d] px-3 text-xs font-semibold text-[#faf2df] hover:bg-[#0c241b] sm:min-h-11 sm:px-5 motion-safe:transition-colors"
        >
          <Image src="/design/icons/print.svg" width={18} height={18} alt="" unoptimized className="brightness-0 invert" />
          <span className="sm:hidden">{t("menu.printShort")}</span>
          <span className="hidden sm:inline">{t("menu.print")}</span>
        </Link>
      </div>

      {!isFiltering && (
        <nav aria-label={t("menu.categories")} className="mt-2 flex min-w-0 snap-x gap-1.5 overflow-x-auto px-0.5 pb-0.5 lg:hidden">
          {categories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              aria-current={active === category.id ? "location" : undefined}
              onClick={(event) => chooseCategory(event, category.id)}
              className={`inline-flex min-h-10 shrink-0 snap-start items-center rounded-full px-3 text-xs font-semibold focus-visible:outline-offset-[-3px] motion-safe:transition-colors ${
                active === category.id
                  ? "bg-[#963d27] text-white focus-visible:outline-white"
                  : "border border-[#09291c]/15 text-[#09291c] hover:bg-[#09291c]/10"
              }`}
            >
              {t(`catalog.${category.id}.title`)}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}
