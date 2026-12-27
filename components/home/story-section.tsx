import Image from "next/image";
import { getT } from "../../features/i18n/server";
import { Parallax } from "../motion/parallax";
import { Reveal } from "../motion/reveal";
import { Decoration } from "./decoration";

const pillars = [
  ["story.pillar1Title", "story.pillar1Body"],
  ["story.pillar2Title", "story.pillar2Body"],
  ["story.pillar3Title", "story.pillar3Body"],
] as const;

export async function StorySection() {
  const { t } = await getT();
  return (
    <section
      id="historia"
      tabIndex={-1}
      className="relative isolate overflow-hidden bg-[#f7ebd4] px-5 py-16 text-[#21372b] sm:px-8 sm:py-24 lg:px-12"
    >
      <Parallax strength={0.07} className="pointer-events-none absolute -right-20 -bottom-16 -z-10 w-64 opacity-28 md:w-80">
        <Decoration name="fern-frond" className="relative w-full" />
      </Parallax>
      <Decoration name="banana-leaves" className="-left-24 -top-20 -z-10 w-64 opacity-20" />
      <Decoration name="turmeric-galangal" className="bottom-4 left-[39%] -z-10 hidden w-40 opacity-24 lg:block" />
      <Decoration name="frangipani" className="right-[14%] top-8 -z-10 hidden w-24 opacity-40 md:block" />
      <Decoration
        name="rumah-gadang-silhouette"
        kind="decorations"
        className="right-6 top-10 -z-10 hidden w-96 opacity-[0.09] lg:block"
      />

      <div className="mx-auto grid max-w-[72rem] items-center gap-12 md:grid-cols-[1.02fr_1.08fr] lg:gap-20">
        <div className="md:order-2">
          <Reveal>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#963d27]">
              {t("story.eyebrow")}
            </p>
            <h2 className="font-[family-name:var(--font-eb-garamond)] text-[clamp(2.65rem,5.2vw,5.2rem)] leading-[0.92] tracking-tight">
              {t("story.heading")}{" "}
              <em className="block font-normal text-[#963d27]">{t("story.emphasis")}</em>
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="mt-5 max-w-lg text-base leading-7 text-[#3e5044]">
              {t("story.body")}
            </p>
            <a
              href="#rytual"
              className="group mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#963d27] underline decoration-[#963d27]/50 underline-offset-4 hover:decoration-[#963d27]"
            >
              <span>{t("story.cta")}</span>
            </a>
          </Reveal>

          <Reveal delay={110}>
            <dl className="mt-8 grid gap-4 border-t border-[#21372b]/15 pt-6 sm:grid-cols-3">
              {pillars.map(([titleKey, bodyKey]) => (
                <div key={titleKey}>
                  <dt className="font-[family-name:var(--font-eb-garamond)] text-lg font-semibold text-[#17251d]">
                    {t(titleKey)}
                  </dt>
                  <dd className="mt-1 text-xs leading-5 text-[#48544c]">{t(bodyKey)}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={90} className="relative mx-auto w-full max-w-[490px]">
          <Decoration
            name="ukiran-corner"
            kind="decorations"
            className="-left-3 -top-3 z-10 w-14 opacity-70"
          />
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl rounded-br-[24%] border border-[#21372b]/15 bg-[#314332] shadow-[0_20px_48px_rgba(12,36,27,0.16)]">
            <Image
              src="/restaurant/cooking.jpg"
              alt={t("story.cookingAlt")}
              fill
              sizes="(max-width: 767px) 95vw, 46vw"
              className="object-cover"
            />
          </div>

          <div className="relative -mt-12 ml-auto mr-3 flex w-fit items-center gap-3 rounded-2xl border border-[#e5b76a]/50 bg-[#0d291f] px-4 py-3 text-[#faf2df] shadow-[0_14px_34px_rgba(8,26,19,0.28)] sm:-mt-14 sm:mr-4">
            <div className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-full border border-[#e5b76a]/35 bg-[#153c2e] p-2">
              <Image
                src="/design/decorations/sumatra-island-graphic.svg"
                alt={t("story.mapAlt")}
                width={40}
                height={40}
                unoptimized
                className="h-10 w-10 object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#e5b76a]">
                Padang · Sumatra Barat
              </p>
              <p className="mt-0.5 text-[11px] text-[#faf2df]/82">
                {t("story.originLabel")}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
