"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { mainMenu, menuLabel } from "@/menu.config";
import { siteConfig } from "@/site.config";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "@/components/i18n/link";
import { MobileNav } from "@/components/nav/mobile-nav";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { useI18n } from "@/components/i18n/provider";
import { productCategories, getProductsByCategory } from "@/lib/sf6-products";
import { ChevronDown, ArrowRight, FileDown } from "lucide-react";

interface NavProps {
  className?: string;
  children?: React.ReactNode;
  id?: string;
}

export function Nav({ className, children, id }: NavProps) {
  const { t } = useI18n();
  const [megaOpen, setMegaOpen] = useState(false);

  return (
    <nav
      className={cn(
        "z-50 bg-[#061322]/95 text-white backdrop-blur-md md:sticky md:top-0",
        "border-b border-white/10",
        className
      )}
      id={id}
      onMouseLeave={() => setMegaOpen(false)}
    >
      <div
        id="nav-container"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8 sm:py-3.5 lg:px-10"
      >
        <Link
          className="flex items-center gap-3 rounded-lg bg-white/95 px-3 py-1.5 shadow-sm transition-opacity hover:opacity-90"
          href="/"
        >
          <Image
            src={siteConfig.brand.logoPath}
            alt={`${siteConfig.site_name} Logo`}
            loading="eager"
            width={150}
            height={52}
            className="h-9 w-auto sm:h-10"
          />
          <span className="sr-only">{siteConfig.site_name}</span>
        </Link>

        {children}

        <div className="flex items-center gap-2">
          <div className="mx-2 hidden items-center gap-1 md:flex">
            {Object.entries(mainMenu).map(([key, href]) => {
              if (key === "products") {
                return (
                  <div
                    key={href}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                  >
                    <Button
                      asChild
                      variant="ghost"
                      size="sm"
                      className="text-slate-200 hover:bg-white/10 hover:text-white"
                    >
                      <Link href={href} className="inline-flex items-center gap-1">
                        {t(key as Parameters<typeof t>[0]) || menuLabel(key)}
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 text-sky-400 transition-transform",
                            megaOpen && "rotate-180"
                          )}
                        />
                      </Link>
                    </Button>
                  </div>
                );
              }

              return (
                <Button
                  key={href}
                  asChild
                  variant="ghost"
                  size="sm"
                  className="text-slate-200 hover:bg-white/10 hover:text-white"
                >
                  <Link href={href}>
                    {t(key as Parameters<typeof t>[0]) || menuLabel(key)}
                  </Link>
                </Button>
              );
            })}
          </div>

          <Button
            asChild
            size="lg"
            className="hidden bg-sky-500 font-semibold text-slate-950 hover:bg-sky-400 sm:flex"
          >
            <Link href="/contact">{t("discuss")}</Link>
          </Button>
          <LanguageSwitcher />
          <MobileNav />
        </div>
      </div>

      {/* Desktop Mega Menu for SF6 Product Categories */}
      {megaOpen && (
        <div
          className="hidden border-t border-white/10 bg-[#08192c]/98 shadow-2xl backdrop-blur-xl md:block"
          onMouseEnter={() => setMegaOpen(true)}
          onMouseLeave={() => setMegaOpen(false)}
        >
          <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
            <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-5">
              {productCategories.map((cat) => {
                const items = getProductsByCategory(cat.id);
                return (
                  <div key={cat.id} className="space-y-3">
                    <Link
                      href={`/products#${cat.id}`}
                      onClick={() => setMegaOpen(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-sky-400 hover:text-sky-300"
                    >
                      {cat.shortName}
                    </Link>
                    <ul className="space-y-2 border-t border-white/10 pt-3">
                      {items.map((product) => (
                        <li key={product.slug}>
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={() => setMegaOpen(false)}
                            className="group block rounded-md px-2 py-1.5 transition hover:bg-white/5"
                          >
                            <span className="block font-mono text-xs font-semibold text-sky-300 group-hover:text-sky-200">
                              {product.model}
                            </span>
                            <span className="mt-0.5 block text-xs leading-4 text-slate-300 group-hover:text-white">
                              {product.name}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-sm">
              <Link
                href="/products"
                onClick={() => setMegaOpen(false)}
                className="inline-flex items-center gap-2 font-semibold text-sky-300 hover:text-sky-200"
              >
                Explore all 15 SF6 equipment models
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="/downloads/sf6-product-catalogue.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-xs font-semibold text-sky-200 transition hover:bg-sky-400/20"
              >
                <FileDown className="h-4 w-4" />
                Download Full Product Catalogue (PDF)
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
