"use client";

import { useT } from "next-i18next/client";
import Link from "next/link";
import { useActiveSection } from "../../features/navigation/use-active-section";

const navItems = [
  { key: "nav.story", href: "/#historia", section: "historia" },
  { key: "nav.flavours", href: "/#specjalnosci", section: "specjalnosci" },
  { key: "nav.ritual", href: "/#rytual", section: "rytual" },
  { key: "nav.contact", href: "/#kontakt", section: "kontakt" },
] as const;

export function DesktopNav({ menu = false }: { menu?: boolean }) {
  const { t } = useT();
  const activeSection = useActiveSection();

  return (
    <nav aria-label={t("nav.main")} className="hidden items-center gap-0 md:flex lg:gap-2">
      {navItems.map(({ key, href, section }) => {
        const isActive = !menu && activeSection === section;
        return (
          <Link
            key={href}
            href={href}
            data-active={isActive}
            className="relative inline-flex min-h-10 items-center whitespace-nowrap px-2 text-[13px] font-semibold tracking-[0.02em] text-[#f4eee1]/88 after:pointer-events-none after:absolute after:inset-x-2 after:bottom-1.5 after:h-px after:origin-center after:scale-x-0 after:bg-[#e5b76a] hover:text-[#f6d99d] hover:after:scale-x-100 data-[active=true]:text-[#e5b76a] data-[active=true]:after:scale-x-100 lg:px-3 lg:after:inset-x-3 motion-safe:transition-colors motion-safe:duration-200 motion-safe:after:transition-transform motion-safe:after:duration-300 motion-safe:after:ease-[cubic-bezier(.22,1,.36,1)]"
          >
            {t(key)}
          </Link>
        );
      })}
    </nav>
  );
}
