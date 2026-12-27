"use client";

import { useT } from "next-i18next/client";
import { useCopyText } from "../../features/navigation/use-copy-text";

export function CopyAddressButton({ value }: { value: string }) {
  const { t } = useT();
  const { copied, copy } = useCopyText(value);

  return (
    <button
      type="button"
      onClick={() => void copy()}
      aria-live="polite"
      className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-xs font-semibold motion-safe:transition-[background-color,color,border-color,transform] motion-safe:duration-200 active:scale-[0.98] ${
        copied
          ? "border-[#193a2d] bg-[#193a2d] text-[#faf2df]"
          : "border-[#193a2d]/25 bg-white/70 text-[#193a2d] hover:border-[#193a2d]/50 hover:bg-white"
      }`}
    >
      <span aria-hidden="true">{copied ? "✓" : "⧉"}</span>
      <span>{copied ? t("visit.copied") : t("visit.copyAddress")}</span>
    </button>
  );
}
