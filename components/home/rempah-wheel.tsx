"use client";

import { useT } from "next-i18next/client";
import Image from "next/image";
import { rempahSpices, useRempahShowcase } from "../../features/home/use-rempah-showcase";

export function RempahWheel() {
  const { t } = useT();
  const { activeIndex, activeSpice, tabRefs, select, onKeyDown } = useRempahShowcase();

  return (
    <div className="mx-auto w-full max-w-[400px]">
      <div className="relative mx-auto grid aspect-square w-full max-w-[300px] place-items-center sm:max-w-[320px]">
        <div
          aria-hidden="true"
          style={{ transform: `rotate(${activeSpice.angle}deg)` }}
          className="pointer-events-none absolute inset-0 motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[cubic-bezier(.22,1,.36,1)]"
        >
          <Image
            src="/design/decorations/spice-compass.svg"
            alt=""
            fill
            unoptimized
            className="object-contain opacity-60"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[16%] rounded-full border border-[#e5b76a]/25 bg-[#0c291f]/75 backdrop-blur-xs"
        />

        {rempahSpices.map((spice, index) => {
          const active = index === activeIndex;
          return (
            <div
              key={spice.id}
              aria-hidden="true"
              className={`pointer-events-none absolute inset-[22%] grid place-items-center motion-safe:transition-[opacity,transform] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.22,1,.36,1)] ${
                active ? "scale-100 rotate-0 opacity-100" : "scale-75 -rotate-12 opacity-0"
              }`}
            >
              <Image
                src={`/design/botanical/${spice.svg}.svg`}
                alt=""
                width={260}
                height={260}
                unoptimized
                className="h-auto max-h-full w-auto max-w-full object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
              />
            </div>
          );
        })}
      </div>

      <div
        role="tablist"
        aria-label={t("ritual.spiceLabel")}
        onKeyDown={onKeyDown}
        className="mt-5 flex flex-wrap justify-center gap-1.5"
      >
        {rempahSpices.map((spice, index) => {
          const active = index === activeIndex;
          return (
            <button
              key={spice.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`rempah-tab-${spice.id}`}
              aria-selected={active}
              aria-controls={`rempah-panel-${spice.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => select(index)}
              className={`min-h-9 cursor-pointer rounded-full border px-3 text-[11px] font-semibold tracking-[0.02em] motion-safe:transition-[background-color,color,border-color,transform] motion-safe:duration-200 active:scale-95 ${
                active
                  ? "border-[#e5b76a] bg-[#e5b76a] text-[#082118]"
                  : "border-[#e5b76a]/28 bg-white/5 text-[#f8f4eb]/82 hover:border-[#e5b76a]/65 hover:bg-white/10"
              }`}
            >
              {t(`ritual.spices.${spice.id}.name`)}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`rempah-panel-${activeSpice.id}`}
        aria-labelledby={`rempah-tab-${activeSpice.id}`}
        tabIndex={0}
        className="mt-4 rounded-2xl border border-[#e5b76a]/25 bg-[#0e2d22]/85 p-4 text-center backdrop-blur-xs"
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e5b76a]">
          {t(`ritual.spices.${activeSpice.id}.local`)}
        </p>
        <p className="mt-1.5 text-sm leading-6 text-[#f8f4eb]/90">
          {t(`ritual.spices.${activeSpice.id}.note`)}
        </p>
        <p className="mt-2 border-t border-[#e5b76a]/15 pt-2 text-[11px] font-medium text-[#e5b76a]/85">
          {t(`ritual.spices.${activeSpice.id}.dishes`)}
        </p>
      </div>
    </div>
  );
}
