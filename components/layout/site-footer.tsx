import Image from "next/image";
import Link from "next/link";
import { getT } from "../../features/i18n/server";
import { Decoration } from "../home/decoration";

export async function SiteFooter() {
  const { t } = await getT();
  return (
    <footer className="relative isolate overflow-hidden bg-[#061812] [--focus-color:#e5b76a] text-[#f8f4eb]/80 print:hidden">
      <Decoration
        name="padang-songket-border"
        kind="decorations"
        className="inset-x-0 top-0 h-3 w-full object-cover opacity-80"
      />
      <Decoration
        name="rumah-gadang-silhouette"
        kind="decorations"
        className="bottom-0 right-6 -z-10 hidden w-96 opacity-[0.07] md:block"
      />

      <div className="mx-auto max-w-[78rem] px-5 pb-8 pt-12 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 border-b border-[#e5b76a]/15 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/logo/red_logo_comprassed.png"
                alt=""
                width={38}
                height={38}
                className="size-9 rounded-full bg-[#f4ebda] object-contain p-0.5 ring-1 ring-[#e5b76a]/50"
              />
              <span className="font-[family-name:var(--font-eb-garamond)] text-2xl font-semibold text-[#faf2df]">
                Warung Sumatra
              </span>
            </Link>
            <p className="mt-3 text-xs leading-5 text-[#f8f4eb]/70">{t("footer.tagline")}</p>
          </div>

          <nav aria-label={t("nav.quick")} className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold">
            <Link href="/#historia" className="hover:text-[#e5b76a] motion-safe:transition-colors">
              {t("nav.story")}
            </Link>
            <Link href="/#specjalnosci" className="hover:text-[#e5b76a] motion-safe:transition-colors">
              {t("nav.flavours")}
            </Link>
            <Link href="/menu" className="hover:text-[#e5b76a] motion-safe:transition-colors">
              {t("nav.fullMenu")}
            </Link>
            <Link href="/#kontakt" className="hover:text-[#e5b76a] motion-safe:transition-colors">
              {t("nav.contact")}
            </Link>
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-[11px] text-[#f8f4eb]/60">
          <span>{t("footer.copyright")}</span>
          <span className="text-[#f8f4eb]/60">
            {t("footer.credit")}{" "}
            <a
              href="https://nurbyte.dev"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[#e5b76a]/85 underline-offset-4 hover:text-[#e5b76a] hover:underline motion-safe:transition-colors"
            >
              nurbyte.dev
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
