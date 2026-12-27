import Image from "next/image";
import Link from "next/link";
import { getT } from "../../features/i18n/server";
import { Parallax } from "../motion/parallax";
import { Decoration } from "./decoration";
import { HeroShowcase } from "./hero-showcase";

export async function HomeHero() {
  const { t } = await getT();

  return (
    <section
      id="start"
      tabIndex={-1}
      className="relative isolate overflow-hidden bg-[#0c241b] [--focus-color:#e5b76a] text-[#faf2df]"
    >
      <Parallax strength={0.12} className="pointer-events-none absolute -inset-y-12 inset-x-0 -z-30">
        <Image
          src="/illustrations/sumatra-golden-valley.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-[42%_48%] opacity-52"
        />
      </Parallax>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_72%_46%,rgba(12,36,27,0.28),rgba(12,36,27,0.82)_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-r from-[#0c241b]/95 via-[#0c241b]/72 to-[#0c241b]/32"
      />

      <Parallax strength={0.08} className="pointer-events-none absolute -left-20 -bottom-16 -z-10 hidden w-80 opacity-30 lg:block">
        <Image
          src="/illustrations/banana-rainforest-foliage.webp"
          alt=""
          width={500}
          height={340}
          className="h-auto w-full object-contain"
        />
      </Parallax>
      <Decoration name="palm-frond" className="-right-16 -top-12 -z-10 hidden w-64 rotate-12 opacity-22 md:block" />
      <Decoration name="rafflesia-sumatra" className="bottom-8 left-[38%] -z-10 hidden w-44 opacity-14 lg:block" />
      <Decoration
        name="rumah-gadang-silhouette"
        kind="decorations"
        className="bottom-4 left-1/2 -z-10 hidden w-[640px] -translate-x-1/2 opacity-[0.14] md:block"
      />

      <div className="mx-auto grid max-w-[78rem] gap-8 px-5 pb-14 pt-8 sm:px-8 md:min-h-[min(82svh,760px)] md:grid-cols-[1.08fr_.92fr] md:items-center md:gap-10 md:py-14 lg:gap-14 lg:px-12 lg:py-16">
        <div className="relative z-10">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#e5b76a]/30 bg-[#0d2a20]/70 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e5b76a] backdrop-blur-xs">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#e5b76a]" />
            {t("hero.eyebrow")}
          </p>

          <h1 className="font-[family-name:var(--font-eb-garamond)] text-[clamp(3.3rem,7.8vw,7.1rem)] leading-[0.86] tracking-[-0.04em]">
            {t("hero.heading")}{" "}
            <em className="block font-normal text-[#e5b76a]">{t("hero.emphasis")}</em>
          </h1>

          <p className="mt-5 max-w-md text-sm leading-6 text-[#faf2df]/88 sm:text-base sm:leading-7">
            {t("hero.body")}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-8">
            <Link
              href="/menu"
              className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-[#e5b76a] px-6 text-sm font-bold text-[#0c241b] shadow-[0_10px_28px_rgba(229,183,106,0.28)] hover:bg-[#f2cf91] motion-safe:transition-[background-color,transform] motion-safe:duration-200 active:scale-[0.98]"
            >
              <span>{t("hero.cta")}</span>
            </Link>
            <a
              href="#kontakt"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#faf2df]/92 underline decoration-[#e5b76a]/65 underline-offset-4 hover:text-[#e5b76a] motion-safe:transition-colors"
            >
              {t("nav.visit")} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <HeroShowcase />
      </div>

      <Decoration
        name="padang-songket-border"
        kind="decorations"
        className="inset-x-0 bottom-0 h-4 w-full object-cover opacity-90"
      />
    </section>
  );
}
