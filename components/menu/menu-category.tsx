"use client";

import { useT } from "next-i18next/client";
import Image from "next/image";
import { categoryDecorations, filterCatalog } from "../../features/menu/catalog";
import { Decoration } from "../home/decoration";

type Category = ReturnType<typeof filterCatalog>[number];

export function MenuCategory({ category }: { category: Category }) {
  const { t } = useT();
  return (
    <section
      id={category.id}
      className="relative isolate scroll-mt-48 lg:scroll-mt-36 overflow-hidden rounded-3xl border border-[#21372b]/14 bg-white/75 p-5 shadow-[0_8px_28px_rgba(12,36,27,0.04)] sm:p-8"
    >
      <Decoration name="ukiran-corner" kind="decorations" className="left-2.5 top-2.5 -z-10 w-10 opacity-35" />
      <Image
        src={`/design/botanical/${categoryDecorations[category.id]}.svg`}
        width={250}
        height={250}
        alt=""
        unoptimized
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 -z-10 h-auto w-40 opacity-12 sm:w-56"
      />
      <header className="mb-5 border-b border-[#09291c]/15 pb-5">
        {category.subtitle && (
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#963d27]">
            {category.subtitle}
          </p>
        )}
        <h2 tabIndex={-1} className="font-[family-name:var(--font-eb-garamond)] text-4xl leading-none text-[#17251d] sm:text-5xl">
          {category.title}
        </h2>
        {category.lead && <p className="mt-3 max-w-lg text-sm leading-6 text-[#48544c]">{category.lead}</p>}
      </header>
      {!!category.items.length && (
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {category.items.map((item, itemIndex) => (
            <li
              key={`${category.id}-${itemIndex}`}
              className="flex items-start justify-between gap-3 rounded-lg border-b border-[#09291c]/10 px-2 -mx-2 py-3 hover:bg-[#f7ebd4]/45 motion-safe:transition-colors"
            >
              <div className="min-w-0">
                <p className="font-semibold leading-6 text-[#17251d]">{item[0]}</p>
                {item[2] && <p className="mt-1 text-sm leading-6 text-[#48544c]">{item[2]}</p>}
              </div>
              {item[1] && (
                <span className="shrink-0 rounded-full bg-[#f7ebd4]/70 px-2.5 py-0.5 text-sm font-bold tabular-nums text-[#963d27]">
                  {item[1]}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
      {!!category.displayedExtras.length && (
        <div className="mt-6 rounded-2xl border border-[#21372b]/10 bg-[#ebeede] p-4 sm:p-5">
          <h3 className="mb-3 font-[family-name:var(--font-eb-garamond)] text-2xl font-semibold text-[#17251d]">
            {category.extrasTitle ?? t("menu.extras")}
          </h3>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {category.displayedExtras.map(([name, price]) => (
              <li key={name} className="flex justify-between gap-3 border-b border-[#09291c]/10 py-2 text-sm">
                <span>{name}</span>
                {price && <span className="shrink-0 font-semibold tabular-nums text-[#963d27]">{price}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
