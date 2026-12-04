import React from "react";
import "../globals.css";

import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { I18nProvider } from "@/components/i18n/provider";
import { getPublishedLocales, isLocale } from "@/lib/i18n/config";
import { messages } from "@/lib/i18n/messages";
import sourceCatalog from "@/messages/source.json";
import { translateCatalog } from "@/lib/transposh";
import { notFound } from "next/navigation";
import { siteConfig } from "@/site.config";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.site_name} | SF6 Gas Handling, Analysis & Regeneration Equipment`,
    template: `%s | ${siteConfig.site_name}`,
  },
  description: siteConfig.site_description,
  keywords: [
    "SF6 gas handling equipment",
    "SF6 gas analyzer",
    "SF6 infrared leak detector",
    "SF6 recovery unit",
    "SF6 purification and regeneration",
    "SF6 room monitor",
    "GIS SF6 service",
    "SF6 solution",
  ],
  authors: [{ name: siteConfig.brand.legalName }],
  metadataBase: new URL(siteConfig.site_domain),
  openGraph: {
    type: "website",
    title: siteConfig.site_name,
    description: siteConfig.site_description,
    siteName: siteConfig.site_name,
    images: [
      {
        url: "/images/sf6/home/banner-onsite.jpg",
        width: 1200,
        height: 630,
        alt: siteConfig.site_name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.site_name,
    description: siteConfig.site_description,
    images: ["/images/sf6/home/banner-onsite.jpg"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return getPublishedLocales().map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const catalog = await translateCatalog(sourceCatalog, locale);
  const availableLocales = getPublishedLocales();

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} suppressHydrationWarning>
      <head />
      <body className="min-h-screen bg-[#061322] font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-slate-900 focus:shadow-lg"
        >
          {messages[locale].skip}
        </a>
        <I18nProvider locale={locale} availableLocales={availableLocales} catalog={catalog}>
          <Nav />
          <main id="main-content">{children}</main>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}
