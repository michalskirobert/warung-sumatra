import Image from "next/image";
import Link from "next/link";
import { getT } from "../../features/i18n/server";
import source from "../../features/menu/data/menu.json";
import { Reveal } from "../motion/reveal";
import { Decoration } from "./decoration";

const photos = [
  { name: "Dorada timur", src: "/foods/dorada.jpeg", category: "featured.fish" },
  { name: "Kurczak kalasan", src: "/foods/kalaskan.jpeg", category: "featured.chicken" },
  { name: "Bakłażan rendang", src: "/foods/bakłażan_rendang.jpeg", category: "featured.plants" },
];

export async function FeaturedDishSection() {
  const { t } = await getT();
  const dishes = source.menu.find((category) => category.id === "dania")?.items ?? [];

  return (
    <section
      id="specjalnosci"
      tabIndex={-1}
      className="relative isolate overflow-hidden bg-[#fcf6e8] px-5 py-16 text-[#21372b] sm:px-8 sm:py-22 lg:px-12"
    >
      <Decoration name="red-chilies" className="-right-10 -top-6 -z-10 w-44 opacity-25" />
      <Decoration name="pepper-vine" className="-left-14 bottom-4 -z-10 hidden w-48 opacity-18 lg:block" />

      <div className="mx-auto max-w-[72rem]">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#963d27]">
              {t("featured.eyebrow")}
            </p>
            <h2 className="font-[family-name:var(--font-eb-garamond)] text-[clamp(2.65rem,5.3vw,5.2rem)] leading-none tracking-tight">
              {t("featured.heading")}{" "}
              <em className="font-normal text-[#963d27]">{t("featured.emphasis")}</em>
            </h2>
          </div>
          <Link
            id="featured-menu-link"
            data-menu-category
            href="/menu#dania"
            className="inline-flex min-h-11 items-center text-sm font-bold text-[#963d27] underline decoration-[#963d27]/50 underline-offset-4 hover:decoration-[#963d27]"
          >
            {t("featured.cta")}
          </Link>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-3">
          {photos.map((photo, index) => {
            const dishIndex = dishes.findIndex(([name]) => name === photo.name);
            if (dishIndex < 0) return null;
            const name = t(`catalog.dania.items.${dishIndex}.name`);
            const description = t(`catalog.dania.items.${dishIndex}.description`);
            return (
              <Reveal key={photo.name} delay={index * 60}>
                <Link
                  data-menu-category
                  id={`featured-card-${dishIndex}`}
                  href="/menu#dania"
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#21372b]/14 bg-white/80 shadow-[0_6px_22px_rgba(12,36,27,0.05)] before:absolute before:inset-x-0 before:top-0 before:z-10 before:h-1 before:origin-left before:scale-x-0 before:bg-[#e5b76a] hover:-translate-y-1 hover:border-[#963d27]/35 hover:shadow-[0_18px_38px_rgba(12,36,27,0.12)] hover:before:scale-x-100 motion-safe:transition-[transform,box-shadow,border-color] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(.22,1,.36,1)] motion-safe:before:transition-transform motion-safe:before:duration-300"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#314332] sm:aspect-[4/3]">
                    <Image
                      src={photo.src}
                      alt={t("featured.photoAlt", { name })}
                      fill
                      sizes="(max-width: 639px) 95vw, 33vw"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#963d27]">
                          {t(photo.category)}
                        </p>
                        <h3 className="font-[family-name:var(--font-eb-garamond)] text-[1.65rem] font-semibold leading-tight text-[#17251d]">
                          {name}
                        </h3>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#f7ebd4] px-2.5 py-1 text-xs font-bold tabular-nums text-[#963d27]">
                        {dishes[dishIndex][1]}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs leading-5 text-[#48544c]">{description}</p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Decoration
        name="padang-songket-border"
        kind="decorations"
        className="inset-x-0 bottom-0 h-3 w-full object-cover opacity-75"
      />
    </section>
  );
}
