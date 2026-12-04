"use client";

import { Section, Container } from "@/components/craft";
import { mainMenu, contentMenu, menuLabel } from "@/menu.config";
import { siteConfig } from "@/site.config";
import Image from "next/image";
import Link from "@/components/i18n/link";
import { useI18n } from "@/components/i18n/provider";
import { FileDown, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-white/10 bg-[#040d18] text-slate-300">
      <Section className="py-16">
        <Container className="grid gap-12 md:grid-cols-[1.5fr_0.6fr_0.7fr_0.9fr]">
          <div className="not-prose flex flex-col gap-5">
            <Link href="/" className="inline-flex w-fit rounded-lg bg-white/95 px-3.5 py-2 shadow-sm">
              <h3 className="sr-only">{siteConfig.site_name}</h3>
              <Image
                src={siteConfig.brand.logoPath}
                alt={`${siteConfig.site_name} Logo`}
                width={170}
                height={56}
                className="h-10 w-auto"
              />
            </Link>
            <div className="space-y-3 text-sm leading-6">
              <p className="text-slate-300">{siteConfig.site_description}</p>
              <p className="text-slate-400">{siteConfig.footer.summary}</p>
            </div>
            <div className="pt-1">
              <a
                href="/downloads/sf6-product-catalogue.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-sky-400/30 bg-sky-500/10 px-4 py-2.5 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/20"
              >
                <FileDown className="h-4 w-4" />
                Product Catalogue (PDF)
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            <h2 className="mb-1 text-sm font-semibold uppercase tracking-wider text-white">
              {t("website")}
            </h2>
            {Object.entries(mainMenu).map(([key, href]) => (
              <Link
                className="text-slate-400 transition hover:text-sky-300"
                key={href}
                href={href}
              >
                {t(key as Parameters<typeof t>[0]) || menuLabel(key)}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            <h2 className="mb-1 text-sm font-semibold uppercase tracking-wider text-white">
              Product Lines
            </h2>
            {Object.entries(contentMenu).map(([key, href]) => (
              <Link
                className="text-slate-400 transition hover:text-sky-300"
                key={href}
                href={href}
              >
                {t(key as Parameters<typeof t>[0]) || menuLabel(key)}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <h2 className="mb-1 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h2>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-start gap-2.5 text-slate-400 transition hover:text-sky-300"
            >
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
              <span>{siteConfig.contact.email}</span>
            </a>
            <a
              href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
              className="flex items-start gap-2.5 text-slate-400 transition hover:text-sky-300"
            >
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
              <span>{siteConfig.contact.phone}</span>
            </a>
            <div className="flex items-start gap-2.5 text-slate-400">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
              <span>{siteConfig.contact.address}</span>
            </div>
          </div>
        </Container>

        <Container className="not-prose mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {siteConfig.footer.copyrightYears} {siteConfig.footer.copyrightName.replace(/\.$/, "")}.{" "}
            {t("rights")}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="transition hover:text-sky-300">
              Privacy Policy
            </Link>
            <Link href="/contact" className="transition hover:text-sky-300">
              Technical Inquiry
            </Link>
          </div>
        </Container>
      </Section>
    </footer>
  );
}
