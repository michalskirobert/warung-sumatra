"use client";

import { useChangeLanguage, useT } from "next-i18next/client";
import { languages } from "../../features/i18n/languages";

export function LanguageSwitcher({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const { t, i18n } = useT();
  const changeLanguage = useChangeLanguage("ws-language");
  const current = (i18n.resolvedLanguage ?? i18n.language ?? "pl").slice(0, 2);

  const shellClass =
    tone === "dark"
      ? "border-[#e5b76a]/30 bg-[#081d15]/75 text-[#f4eee1]"
      : "border-[#21372b]/20 bg-[#e6dac3]/85 text-[#21372b]";

  const activeClass =
    tone === "dark"
      ? "bg-[#e5b76a] text-[#0c241b] shadow-[0_2px_8px_rgba(229,183,106,0.3)]"
      : "bg-[#193a2d] text-[#faf2df] shadow-sm";

  const idleClass =
    tone === "dark"
      ? "text-[#f4eee1]/75 hover:bg-white/10 hover:text-[#f4eee1]"
      : "text-[#21372b]/75 hover:bg-[#193a2d]/10 hover:text-[#21372b]";

  return (
    <div
      role="group"
      aria-label={t("nav.language")}
      className={`inline-flex items-center gap-0.5 rounded-full border p-0.5 ${shellClass}`}
    >
      {languages.map(({ code, label, nativeName }) => {
        const isActive = current === code;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-label={nativeName}
            aria-pressed={isActive}
            onClick={() => {
              if (!isActive) void changeLanguage(code);
            }}
            className={`min-h-8 min-w-8 cursor-pointer rounded-full px-2 text-[11px] font-bold tracking-[0.08em] lg:px-2.5 motion-safe:transition-[background-color,color,transform,box-shadow] motion-safe:duration-200 active:scale-95 ${
              isActive ? activeClass : idleClass
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
