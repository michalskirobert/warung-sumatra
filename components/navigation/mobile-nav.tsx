"use client";

import { useT } from "next-i18next/client";
import Link from "next/link";
import { useMobileNav } from "../../features/navigation/use-mobile-nav";
import source from "../../features/menu/data/menu.json";
import { LanguageSwitcher } from "./language-switcher";

const links = [
  ["nav.ourStory", "/#historia"],
  ["nav.specialities", "/#specjalnosci"],
  ["nav.visit", "/#kontakt"],
] as const;

export function MobileNav({ menu = false }: { menu?: boolean }) {
  const { t } = useT();
  const { expanded, dialog, trigger, open, close, restore, follow, cycleFocus } = useMobileNav();

  return (
    <div className="md:hidden">
      <button ref={trigger} type="button" aria-haspopup="dialog" aria-expanded={expanded} aria-controls="mobile-navigation" aria-label={t("nav.open")} onClick={open} className="grid size-11 place-items-center rounded-full hover:bg-white/10">
        <span aria-hidden="true" className="grid w-6 gap-[5px] text-[#e5b76a]"><span className="h-px w-full bg-current" /><span className="h-px w-full bg-current" /><span className="h-px w-full bg-current" /></span>
      </button>
      <dialog ref={dialog} onClose={restore} onCancel={(event) => { event.preventDefault(); close(); }} onKeyDown={cycleFocus} id="mobile-navigation" aria-label={t("nav.dialog")} className="fixed inset-x-2 top-[max(4rem,env(safe-area-inset-top))] [--focus-color:#963d27] mx-auto my-0 max-h-[calc(100dvh-max(4rem,env(safe-area-inset-top))-max(.5rem,env(safe-area-inset-bottom)))] w-[calc(100%-1rem)] max-w-lg overflow-y-auto overscroll-contain rounded-[1.5rem] border border-[#a97638]/35 bg-[#fbf2df] text-[#21372b] shadow-2xl backdrop:bg-[#16241d]/55 motion-safe:backdrop:transition-colors motion-safe:backdrop:duration-[210ms] motion-safe:starting:backdrop:bg-transparent data-[closing=true]:backdrop:bg-transparent">
        <div className="relative after:pointer-events-none after:absolute after:inset-1 after:rounded-[1.25rem] after:border after:border-[#a97638]/25">
          <div className="relative flex items-center justify-between gap-4 overflow-hidden bg-[#193a2d] px-5 py-2 text-[#f4eee1] [--focus-color:#e5b76a]">
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-[#e5b76a]/55 via-transparent to-[#e5b76a]/55" />
            <Link href="/" onClick={follow} className="inline-flex min-h-11 items-center font-bold">Warung Sumatra</Link>
            <button type="button" aria-label={t("nav.close")} onClick={close} className="grid min-h-11 min-w-11 place-items-center rounded-full border border-[#e5b76a]/45 text-2xl">×</button>
          </div>
          <nav aria-label={t("nav.mobile")} className="grid gap-1 px-5 py-4">
            <Link href="/menu" aria-current={menu ? "page" : undefined} onClick={follow} className="flex min-h-12 items-center justify-between rounded-xl bg-[#963d27] px-4 font-bold text-white">
              {t("nav.fullMenu")} <span aria-hidden="true">↗</span>
            </Link>
            {links.map(([label, href]) => (
              <Link key={href} href={href} onClick={follow} className="flex min-h-12 items-center justify-between gap-4 border-b border-[#21372b]/15 px-1 text-lg font-semibold">
                {t(label)} <span aria-hidden="true" className="text-[#963d27]">→</span>
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#efe5d0] px-5 py-3">
            <a href={`tel:${source.phoneHref}`} className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">{source.phone}</a>
            <LanguageSwitcher tone="light" />
          </div>
        </div>
      </dialog>
    </div>
  );
}
