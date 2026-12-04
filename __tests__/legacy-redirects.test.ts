import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { legacyRedirects } from "@/lib/legacy-redirects";
import { sf6Products, getProductBySlug } from "@/lib/sf6-products";

describe("SF6 Solution routes and redirects", () => {
  it("has unique redirect sources and valid destinations", () => {
    expect(new Set(legacyRedirects.map(({ source }) => source)).size).toBe(legacyRedirects.length);
    for (const redirect of legacyRedirects) {
      expect(redirect.permanent).toBe(true);
      expect(redirect.destination.startsWith("/")).toBe(true);
      if (redirect.destination.startsWith("/products/")) {
        const slug = redirect.destination.replace("/products/", "");
        expect(getProductBySlug(slug)).toBeDefined();
      } else {
        expect(existsSync(join(process.cwd(), "app", "[locale]", redirect.destination, "page.tsx"))).toBe(true);
      }
    }
  });

  it("includes all 15 SF6 products with valid local image and PDF assets", () => {
    expect(sf6Products.length).toBe(15);
    for (const product of sf6Products) {
      expect(existsSync(join(process.cwd(), "public", product.cardImage))).toBe(true);
      for (const img of product.galleryImages) {
        expect(existsSync(join(process.cwd(), "public", img))).toBe(true);
      }
      expect(existsSync(join(process.cwd(), "public", product.pdfPath))).toBe(true);
    }
  });
});
