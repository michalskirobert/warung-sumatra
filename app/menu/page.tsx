import type { Metadata } from "next";
import { Decoration } from "../../components/home/decoration";
import { SiteFooter } from "../../components/layout/site-footer";
import { SiteHeader } from "../../components/layout/site-header";
import { MenuBrowser } from "../../components/menu/menu-browser";
import { getT } from "../../features/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("nav.menu"), description: t("menu.meta"), alternates: { canonical: "/menu" } };
}

export default async function MenuPage() {
  const { t } = await getT();
  return (
    <>
      <SiteHeader menu />
      <main id="main-content" tabIndex={-1} className="bg-[#fcf6e8] pb-16">
        <section className="relative isolate overflow-hidden bg-[#f6e8ce] px-5 pb-12 pt-9 text-[#21372b] sm:px-8 sm:pb-14 sm:pt-12 lg:px-12">
          <Decoration name="banana-leaves" className="-right-24 -top-20 -z-10 w-72 opacity-20 md:right-0 md:w-88" />
          <Decoration
            name="rumah-gadang-silhouette"
            kind="decorations"
            className="bottom-3 right-8 -z-10 hidden w-80 opacity-[0.1] lg:block"
          />
          <Decoration
            name="padang-songket-border"
            kind="decorations"
            className="inset-x-0 bottom-0 h-3.5 w-full object-cover opacity-85"
          />
          <div className="mx-auto max-w-[1360px]">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#963d27]">
              {t("menu.eyebrow")}
            </p>
            <h1 className="font-[family-name:var(--font-eb-garamond)] text-[clamp(2.75rem,5.9vw,5.8rem)] leading-[0.94] tracking-tight">
              {t("menu.heading")} <em className="font-normal text-[#963d27]">{t("menu.emphasis")}</em>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-[#3e5044] sm:text-base">
              {t("menu.intro")}
            </p>
          </div>
        </section>
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <MenuBrowser />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
