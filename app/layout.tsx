import { getT } from "../features/i18n/server";
import { I18nProvider } from "next-i18next/client";
import { getResources } from "../features/i18n/server";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({ src: "../public/fonts/inter-variable.woff2", variable: "--font-inter", weight: "100 900", display: "swap" });
const garamond = localFont({
  src: [
    { path: "../public/fonts/eb-garamond.ttf", weight: "400 800", style: "normal" },
    { path: "../public/fonts/eb-garamond-italic.ttf", weight: "400 800", style: "italic" },
  ],
  variable: "--font-eb-garamond",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { t, lng } = await getT();
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://warung-sumatra.pl"),
    alternates: { canonical: "/" },
    title: { default: t("meta.title"), template: "%s | Warung Sumatra" },
    description: t("meta.description"),
    openGraph: { title: t("meta.title"), description: t("meta.og"), images: ["/og-image-goreng.jpeg"], locale: lng === "id" ? "id_ID" : lng === "en" ? "en_GB" : "pl_PL", type: "website" },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { t, lng, i18n } = await getT();
  return <html lang={lng} className={`${inter.variable} ${garamond.variable} bg-[#0c241b] print:bg-white scroll-pt-[68px] md:scroll-pt-[74px] motion-safe:scroll-smooth`}><body className="min-h-screen [--focus-color:#963d27] [&_:where(a,button,select,input,textarea):focus-visible]:outline-2 [&_:where(a,button,select,input,textarea):focus-visible]:outline-offset-3 [&_:where(a,button,select,input,textarea):focus-visible]:outline-[var(--focus-color)] bg-[#0c241b] print:bg-white text-[#17251d] antialiased font-[family-name:var(--font-inter)]"><a href="#main-content" className="sr-only z-50 rounded bg-[#f9f5e9] p-3 text-[#09291c] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">{t("a11y.skip")}</a><I18nProvider key={lng} language={lng} resources={getResources(i18n, ["common"], [...new Set([lng, "pl"])])} defaultNS="common" fallbackLng="pl" supportedLngs={["pl", "en", "id"]} i18nextOptions={{ keySeparator: false, interpolation: { escapeValue: false } }}>{children}</I18nProvider></body></html>;
}
