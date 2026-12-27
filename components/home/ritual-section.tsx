import Image from "next/image";
import { getT } from "../../features/i18n/server";
import { Parallax } from "../motion/parallax";
import { Reveal } from "../motion/reveal";
import { Decoration } from "./decoration";
import { RempahWheel } from "./rempah-wheel";

const heading =
  "text-balance font-[family-name:var(--font-eb-garamond)] text-[clamp(2.65rem,5vw,5.1rem)] leading-[0.94] tracking-tight";

export async function RitualSection() {
  const { t } = await getT();

  return (
    <section
      id="rytual"
      tabIndex={-1}
      className="relative isolate overflow-clip bg-[#082118] [--focus-color:#e5b76a] px-5 text-[#f8f4eb] sm:px-8 lg:px-12"
    >
      <Parallax strength={0.1} className="pointer-events-none absolute -inset-y-12 inset-x-0 -z-20">
        <Image
          src="/illustrations/sumatra-golden-valley.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-28"
        />
      </Parallax>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#082118]/70 via-[#082118]/55 to-[#082118]/88"
      />

      <Decoration name="pepper-vine" className="-left-12 top-6 -z-10 hidden w-48 opacity-30 lg:block" />
      <Decoration name="red-chilies" className="-right-8 bottom-6 -z-10 w-36 opacity-35" />
      <Decoration
        name="cobek-rempah"
        kind="decorations"
        className="bottom-4 left-6 -z-10 hidden w-48 opacity-45 xl:block"
      />

      <div className="relative mx-auto grid max-w-[72rem] items-center gap-x-12 gap-y-10 py-16 md:grid-cols-[1.08fr_.92fr] lg:gap-x-16 lg:py-24">
        <div className="space-y-8">
          <Reveal>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#e5b76a]">
              {t("ritual.eyebrow")}
            </p>
            <p className="mb-2 text-sm text-[#f8f4eb]/80">{t("ritual.firstLead")}</p>
            <h2 className={heading}>
              Rempah. <em className="block font-normal text-[#e5b76a]">{t("ritual.firstHeading")}</em>
            </h2>
            <p className="mt-4 max-w-md leading-7 text-[#f8f4eb]/85">{t("ritual.firstBody")}</p>
          </Reveal>

          <Reveal delay={70} className="border-t border-[#e5b76a]/25 pt-7">
            <p className="mb-2 text-sm text-[#f8f4eb]/80">{t("ritual.secondLead")}</p>
            <h3 className={heading}>
              {t("ritual.fire")}{" "}
              <em className="block font-normal text-[#e5b76a]">{t("ritual.secondHeading")}</em>
            </h3>
            <p className="mt-4 max-w-md leading-7 text-[#f8f4eb]/85">{t("ritual.secondBody")}</p>
            <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e5b76a]/85">
              {t("ritual.rhythm")}
            </p>
          </Reveal>
        </div>

        <Reveal delay={90}>
          <RempahWheel />
        </Reveal>
      </div>
    </section>
  );
}
