"use client";

import Link from "@/components/i18n/link";
import { Menu, ArrowRightSquare } from "lucide-react";
import { useRef } from "react";

import { mainMenu, contentMenu, menuLabel } from "@/menu.config";
import { siteConfig } from "@/site.config";
import { useI18n } from "@/components/i18n/provider";

export function MobileNav() {
  const { t } = useI18n();
  const menuRef = useRef<HTMLDetailsElement>(null);
  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
  };

  return (
    <details ref={menuRef} className="relative md:hidden">
      <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-md border border-white/15 bg-white/5 text-white marker:content-none">
        <Menu className="h-5 w-5" />
        <span className="sr-only">Toggle navigation menu</span>
      </summary>
      <div className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-[min(20rem,calc(100vw-2rem))] rounded-xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl">
        <Link href="/" onClick={closeMenu} className="flex items-center text-sm font-semibold text-sky-700">
          <ArrowRightSquare className="mr-2 h-4 w-4" />
          <span>{siteConfig.site_name}</span>
        </Link>
        <div className="mt-5 space-y-5">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
              Navigation
            </h3>
            <div className="mt-2.5 space-y-1 border-t pt-2.5">
              {Object.entries(mainMenu).map(([key, href]) => (
                <Link
                  key={key}
                  href={href}
                  onClick={closeMenu}
                  className="block rounded-md px-2 py-2 text-base font-medium text-slate-900 hover:bg-sky-50 hover:text-sky-700"
                >
                  {t(key as Parameters<typeof t>[0]) || menuLabel(key)}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
              Product Lines
            </h3>
            <div className="mt-2.5 space-y-1 border-t pt-2.5">
              {Object.entries(contentMenu).map(([key, href]) => (
                <Link
                  key={key}
                  href={href}
                  onClick={closeMenu}
                  className="block rounded-md px-2 py-2 text-sm text-slate-700 hover:bg-sky-50 hover:text-sky-700"
                >
                  {t(key as Parameters<typeof t>[0]) || menuLabel(key)}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </details>
  );
}
