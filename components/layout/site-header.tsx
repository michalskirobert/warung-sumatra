import Image from "next/image";
import Link from "next/link";
import { getT } from "../../features/i18n/server";
import { DesktopNav } from "../navigation/desktop-nav";
import { LanguageSwitcher } from "../navigation/language-switcher";
import { MobileNav } from "../navigation/mobile-nav";
import { SiteHeaderShell } from "./site-header-shell";

export async function SiteHeader({ menu = false }: { menu?: boolean }) {
  const { t } = await getT();
  return (
    <SiteHeaderShell>
      <div className="mx-auto flex h-full max-w-[78rem] items-center justify-between gap-2 px-5 sm:px-6 md:px-4 lg:gap-3 lg:px-12">
        <Link href="/" aria-label={t("nav.homeLabel")} className="group flex min-w-0 shrink-0 items-center gap-2">
          <Image
            src="/logo/red_logo_comprassed.png"
            alt=""
            width={42}
            height={42}
            className="size-9 shrink-0 rounded-full bg-[#f4ebda] object-contain p-0.5 ring-1 ring-[#e5b76a]/55 md:size-10 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
          />
          <span className="min-w-0">
            <span className="block truncate font-[family-name:var(--font-eb-garamond)] text-lg font-semibold leading-none tracking-[0.02em] text-[#faf2df] md:text-[1.12rem] lg:text-[1.32rem]">
              Warung Sumatra
            </span>
            <span className="mt-1 hidden text-[9px] font-semibold uppercase tracking-[0.18em] text-[#e5b76a]/85 lg:block">
              {t("nav.subtitle")}
            </span>
          </span>
        </Link>

        <DesktopNav menu={menu} />

        <div className="flex shrink-0 items-center gap-2 lg:gap-3">
          <div className="hidden md:block">
            <LanguageSwitcher tone="dark" />
          </div>
          <span aria-hidden="true" className="hidden h-5 w-px bg-[#e5b76a]/25 lg:block" />
          {!menu && (
            <Link
              href="/menu"
              className="group hidden min-h-10 items-center gap-1 whitespace-nowrap rounded-full bg-[#e5b76a] px-3 text-xs font-bold tracking-[0.02em] text-[#0c241b] shadow-[0_4px_14px_rgba(229,183,106,0.22)] hover:bg-[#f1cd8d] md:inline-flex lg:gap-1.5 lg:px-4 motion-safe:transition-[background-color,transform] motion-safe:duration-200 active:scale-[0.98]"
            >
              <span>{t("nav.fullMenu")}</span>
              <span aria-hidden="true" className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">↗</span>
            </Link>
          )}
          {menu && (
            <Link
              href="/menu"
              aria-current="page"
              className="hidden min-h-10 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#e5b76a]/55 bg-[#e5b76a]/12 px-3 text-xs font-semibold tracking-[0.02em] text-[#f6d99d] md:inline-flex lg:gap-2 lg:px-4"
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[#e5b76a]" />
              <span>{t("nav.fullMenu")}</span>
            </Link>
          )}
          <MobileNav menu={menu} />
        </div>
      </div>
    </SiteHeaderShell>
  );
}
