"use client";

import { useT } from "next-i18next/client";
import type { MouseEvent } from "react";
import { categories } from "../../features/menu/catalog";

export function MenuSidebar({
  active,
  chooseCategory,
}: {
  active: string;
  chooseCategory: (event: MouseEvent<HTMLAnchorElement>, id: string) => void;
}) {
  const { t } = useT();
  return (
    <aside className="hidden lg:sticky lg:top-40 lg:block">
      <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#963d27]">
        {t("menu.explore")}
      </p>
      <nav aria-label={t("menu.index")} className="flex flex-col border-t border-[#09291c]/15">
        {categories.map((category) => {
          const isActive = active === category.id;
          return (
            <a
              key={category.id}
              href={`#${category.id}`}
              aria-current={isActive ? "location" : undefined}
              onClick={(event) => chooseCategory(event, category.id)}
              className={`group relative flex items-center gap-3 border-b border-[#09291c]/15 py-3.5 pl-3 pr-1 text-sm before:absolute before:left-0 before:inset-y-2 before:w-[3px] before:rounded-full before:bg-[#963d27] before:origin-center motion-safe:transition-colors motion-safe:before:transition-transform motion-safe:before:duration-200 ${
                isActive
                  ? "font-semibold text-[#963d27] before:scale-y-100"
                  : "font-medium text-[#48544c] before:scale-y-0 hover:text-[#963d27]"
              }`}
            >
              <span className="flex-1">{t(`catalog.${category.id}.title`)}</span>
              <span
                aria-hidden="true"
                className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
