"use client";

import { useT } from "next-i18next/client";
import Image from "next/image";
import { heroSlides, useHeroShowcase } from "../../features/home/use-hero-showcase";
import { Decoration } from "./decoration";

export function HeroShowcase() {
  const { t } = useT();
  const { activeIndex, activeSlide, tabRefs, select, onKeyDown } = useHeroShowcase();

  return (
    <div className="relative mx-auto w-full max-w-[440px]">
      <div className="relative">
        <Decoration
          name="ukiran-corner"
          kind="decorations"
          className="-left-3 -top-3 z-20 w-14 opacity-80 sm:-left-4 sm:-top-4 sm:w-16"
        />
        <Decoration
          name="ukiran-corner"
          kind="decorations"
          className="-bottom-3 -right-3 z-20 w-14 rotate-180 opacity-75 sm:-bottom-4 sm:-right-4 sm:w-16"
        />

        <figure
          role="tabpanel"
          id={`hero-panel-${activeSlide.id}`}
          aria-labelledby={`hero-tab-${activeSlide.id}`}
          tabIndex={0}
          className="relative aspect-[5/4] w-full overflow-hidden rounded-[1.5rem] rounded-tr-[4.25rem] border border-[#e5b76a]/45 bg-[#122e23] shadow-[0_24px_60px_rgba(3,14,10,0.52)] md:aspect-[4/4.3] md:rounded-tr-[5.5rem]"
        >
          {heroSlides.map((slide, index) => {
            const active = index === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!active}
                className={`absolute inset-0 motion-safe:transition-[opacity,transform] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(.22,1,.36,1)] ${
                  active ? "scale-100 opacity-100" : "pointer-events-none scale-105 opacity-0"
                }`}
              >
                <Image
                  src={slide.src}
                  alt={t("featured.photoAlt", { name: t(slide.titleKey) })}
                  fill
                  preload={index === 0}
                  sizes="(max-width: 480px) calc(100vw - 48px), 440px"
                  style={{ objectPosition: slide.objectPosition }}
                  className="object-cover"
                />
              </div>
            );
          })}

          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#081a13]/92 via-[#081a13]/48 to-transparent"
          />

          <figcaption className="absolute inset-x-0 bottom-0 px-5 pb-4 pt-6 text-[#faf2df]">
            <p className="font-[family-name:var(--font-eb-garamond)] text-2xl font-medium leading-tight tracking-tight sm:text-[1.7rem]">
              {t(activeSlide.titleKey)}
            </p>
            <p className="mt-0.5 text-xs text-[#faf2df]/82 sm:text-[13px]">
              {t(activeSlide.captionKey)}
            </p>
          </figcaption>
        </figure>

        <Decoration
          name="sumatra-stamp"
          kind="decorations"
          className="-right-5 -top-5 z-20 hidden w-[92px] drop-shadow-[0_10px_24px_rgba(0,0,0,0.4)] sm:block lg:-right-8 lg:-top-7 lg:w-[104px]"
        />
      </div>

      <div
        role="tablist"
        aria-label={t("hero.showcaseLabel")}
        onKeyDown={onKeyDown}
        className="mt-4 flex flex-wrap justify-center gap-1.5"
      >
        {heroSlides.map((slide, index) => {
          const active = index === activeIndex;
          return (
            <button
              key={slide.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`hero-tab-${slide.id}`}
              aria-selected={active}
              aria-controls={`hero-panel-${slide.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => select(index)}
              className={`min-h-9 cursor-pointer rounded-full border px-3 text-[11px] font-semibold tracking-[0.02em] motion-safe:transition-[background-color,color,border-color,transform] motion-safe:duration-200 active:scale-95 ${
                active
                  ? "border-[#e5b76a] bg-[#e5b76a] text-[#0c241b]"
                  : "border-[#e5b76a]/28 bg-[#0c241b]/65 text-[#faf2df]/82 hover:border-[#e5b76a]/65 hover:text-[#faf2df]"
              }`}
            >
              {t(slide.titleKey)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
