import { MetadataRoute } from "next";
import { siteConfig } from "@/site.config";
import { getPublishedLocales, localizePath } from "@/lib/i18n/config";
import { sf6Products } from "@/lib/sf6-products";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/",
    "/products",
    "/support-service",
    "/about",
    "/contact",
    "/privacy-policy",
    ...sf6Products.map((p) => `/products/${p.slug}`),
  ];

  return getPublishedLocales().flatMap((locale) =>
    staticPaths.map((path) => ({
      url: `${siteConfig.site_domain}${localizePath(path, locale) === "/" ? "" : localizePath(path, locale)}`,
      lastModified: new Date("2026-11-30"),
      changeFrequency: "monthly" as const,
      priority:
        path === "/"
          ? 1
          : path === "/products" || path === "/support-service"
            ? 0.9
            : path.startsWith("/products/")
              ? 0.85
              : 0.7,
    }))
  );
}
