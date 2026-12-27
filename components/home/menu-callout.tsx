import Link from "next/link";
import { getT } from "../../features/i18n/server";
import { categories } from "../../features/menu/catalog";
import { Reveal } from "../motion/reveal";
import { Decoration } from "./decoration";

export async function MenuCallout() {
  const { t } = await getT();
  return (
    <section
      id="odkrywaj"
      className="relative isolate overflow-hidden bg-[#f6e8ce] px-5 py-16 text-[#17251d] sm:px-8 sm:py-22 lg:px-12"
    >
      <Decoration name="rafflesia-sumatra" className="-right-14 -top-12 -z-10 w-64 opacity-14" />
      <Decoration name="banana-leaves" className="-left-20 -bottom-16 -z-10 w-72 opacity-18" />
      <Decoration
        name="rumah-gadang-silhouette"
        kind="decorations"
        className="bottom-4 left-8 -z-10 hidden w-80 opacity-[0.08] lg:block"
      />

      <div className="mx-auto grid w-full max-w-[72rem] items-center gap-10 md:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#963d27]">
              {t("callout.eyebrow")}
            </p>
            <h2 className="font-[family-name:var(--font-eb-garamond)] text-[clamp(2.9rem,5.4vw,5.4rem)] leading-[0.88] tracking-tight">
              {t("callout.heading")}
              <span className="text-[#963d27]">?</span>
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="mt-6 max-w-md leading-7 text-[#48544c]">{t("callout.body")}</p>
            <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#963d27]">
              {t("callout.note")}
            </p>
          </Reveal>
          <Reveal delay={100}>
            <Link
              href="/menu"
              className="group mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#0c241b] px-6 text-sm font-semibold text-[#faf2df] shadow-[0_10px_24px_rgba(12,36,27,0.2)] hover:bg-[#174331] motion-safe:transition-[background-color,transform] motion-safe:duration-200 active:scale-[0.98]"
            >
              <span>{t("callout.cta")}</span>
            </Link>
          </Reveal>
        </div>

        <div className="border-t border-[#0c241b]/18">
          {categories.map((category, index) => (
            <Reveal key={category.id} delay={Math.min(index * 35, 180)}>
              <Link
                id={`preview-category-${category.id}`}
                data-menu-category
                href={`/menu#${category.id}`}
                className="group flex items-center gap-4 border-b border-[#0c241b]/18 px-2 py-3.5 hover:rounded-xl hover:bg-[#efe0c0]/70 hover:text-[#963d27] motion-safe:transition-[background-color,color,padding] motion-safe:duration-200 sm:py-4"
              >
                <span className="w-6 shrink-0 text-[11px] font-bold tabular-nums text-[#963d27]">
                  0{index + 1}
                </span>
                <span className="flex-1 font-[family-name:var(--font-eb-garamond)] text-2xl leading-none sm:text-[2.1rem]">
                  {t(`catalog.${category.id}.title`)}
                </span>
                <span className="hidden rounded-full border border-[#0c241b]/12 bg-white/45 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-[#48544c] sm:inline-block">
                  {t("callout.itemsCount", { count: category.items.length })}
                </span>
                <span
                  aria-hidden="true"
                  className="text-lg text-[#963d27] motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
