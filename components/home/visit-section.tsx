import Image from "next/image";
import { getT } from "../../features/i18n/server";
import source from "../../features/menu/data/menu.json";
import { Reveal } from "../motion/reveal";
import { CopyAddressButton } from "./copy-address-button";
import { Decoration } from "./decoration";

const services = [
  ["WhatsApp", "https://wa.me/48699797030", "whatsapp.svg"],
  ["Instagram", source.instagram, "instagram.svg"],
  ["Facebook", source.facebook, "facebook.svg"],
  ["Uber Eats", source.uberEats, "ubereats.svg"],
  ["Pyszne.pl", source.pyszne, "pyszne-pl-original.png"],
];

export async function VisitSection() {
  const { t } = await getT();
  const fullAddress = "Osiedle Bolesława Chrobrego 10, 60-681 Poznań";

  return (
    <section
      id="kontakt"
      tabIndex={-1}
      className="relative isolate overflow-hidden bg-[#09291c] [--focus-color:#e5b76a] px-5 py-16 text-[#f8f4eb] sm:px-8 md:py-24 lg:px-12"
    >
      <Decoration
        name="padang-songket-border"
        kind="decorations"
        className="inset-x-0 top-0 h-3.5 w-full object-cover opacity-85"
      />
      <Decoration name="lemongrass-bundle" className="-top-20 -right-10 -z-10 w-60 opacity-40" />
      <Decoration name="frangipani" className="-bottom-10 -left-6 -z-10 w-40 opacity-42" />
      <Image
        src="/illustrations/banana-rainforest-foliage.webp"
        alt=""
        width={600}
        height={400}
        className="pointer-events-none absolute -bottom-20 -right-24 -z-10 h-auto w-96 opacity-40"
      />

      <div className="mx-auto w-full max-w-5xl">
        <Reveal className="mb-8 text-center md:mb-12">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#e5b76a]">
            {t("visit.eyebrow")}
          </p>
          <h2 className="font-[family-name:var(--font-eb-garamond)] text-[clamp(2.8rem,5.3vw,5.4rem)] leading-[0.88] tracking-tight">
            {t("visit.heading")}
            <br />
            <em className="font-normal text-[#e5b76a]">{t("visit.emphasis")}</em>
          </h2>
          <p className="mt-4 text-sm text-[#f8f4eb]/82">{t("visit.body")}</p>
        </Reveal>

        <div className="grid overflow-hidden rounded-3xl border border-[#e5b76a]/28 shadow-[0_24px_60px_rgba(3,14,10,0.42)] md:grid-cols-2">
          <div className="relative bg-[#faf2df] p-7 text-[#0c241b] sm:p-10">
            <Decoration
              name="ukiran-corner"
              kind="decorations"
              className="left-2.5 top-2.5 w-11 opacity-50"
            />
            <Reveal>
              <p className="mb-6 pl-4 text-[10px] font-bold uppercase tracking-[0.22em] text-[#963d27]">
                WARUNG SUMATRA
              </p>
              <h3 className="font-[family-name:var(--font-eb-garamond)] text-4xl leading-[0.98] sm:text-5xl">
                Osiedle Bolesława
                <br />
                Chrobrego 10
              </h3>
              <p className="mt-4 text-sm text-[#3e5044]">{t("visit.country")}</p>
            </Reveal>
            <Reveal delay={65} className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={source.map}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center rounded-full bg-[#0c241b] px-5 text-sm font-semibold text-[#faf2df] hover:bg-[#194433] motion-safe:transition-colors"
              >
                {t("visit.directions")}
              </a>
              <CopyAddressButton value={fullAddress} />
            </Reveal>
          </div>

          <div className="bg-[#103024] p-7 sm:p-10">
            <Reveal delay={45}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e5b76a]/85">
                {t("visit.phone")}
              </p>
              <a
                href={`tel:${source.phoneHref}`}
                className="mt-1.5 inline-block font-[family-name:var(--font-eb-garamond)] text-3xl text-[#faf2df] hover:text-[#e5b76a] motion-safe:transition-colors sm:text-4xl"
              >
                {source.phone}
              </a>
              <div className="my-5 border-y border-[#e5b76a]/18 py-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e5b76a]/85">
                  {t("visit.hours")}
                </p>
                <p className="mt-1.5 text-sm text-[#f8f4eb]/88">{t("visit.hoursPending")}</p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e5b76a]/85">
                {t("visit.social")}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {services.map(([name, href, icon]) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-11 items-center gap-2.5 rounded-xl border border-white/12 bg-white/5 px-3 py-2 text-xs font-medium text-[#faf2df] hover:-translate-y-0.5 hover:border-[#e5b76a]/45 hover:bg-white/10 motion-safe:transition-[transform,border-color,background-color] motion-safe:duration-200"
                  >
                    <Image
                      src={`/design/brand/${icon}`}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="rounded-sm"
                    />
                    <span>{name}</span>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
