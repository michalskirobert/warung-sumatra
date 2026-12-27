"use client";

import { useT } from "next-i18next/client";
import { useMenuBrowser } from "../../features/menu/use-menu-browser";
import { MenuAllergens } from "./menu-allergens";
import { MenuCategory } from "./menu-category";
import { MenuEmptyState } from "./menu-empty-state";
import { MenuSidebar } from "./menu-sidebar";
import { MenuToolbar } from "./menu-toolbar";

export function MenuBrowser() {
  const { t } = useT();
  const { query, setQuery, diet, setDiet, isFiltering, active, search, groups, chooseCategory, clearSearch } =
    useMenuBrowser();
  return (
    <>
      <MenuToolbar
        query={query}
        setQuery={setQuery}
        diet={diet}
        setDiet={setDiet}
        isFiltering={isFiltering}
        active={active}
        search={search}
        chooseCategory={chooseCategory}
        clearSearch={clearSearch}
      />
      <div className={`grid min-w-0 items-start gap-8 pt-6 xl:gap-12 ${isFiltering ? "" : "lg:grid-cols-[220px_minmax(0,1fr)]"}`}>
        {!isFiltering && <MenuSidebar active={active} chooseCategory={chooseCategory} />}
        <div className="min-w-0">
          <p aria-live="polite" className="sr-only">
            {groups.length ? t("menu.results", { count: groups.length }) : t("menu.noResults")}
          </p>
          {groups.length ? (
            <div className="space-y-6">
              {groups.map((category) => (
                <MenuCategory key={category.id} category={category} />
              ))}
            </div>
          ) : (
            <MenuEmptyState onClear={clearSearch} />
          )}
          <MenuAllergens />
        </div>
      </div>
    </>
  );
}
