import Image from "next/image";
import Link from "@/components/i18n/link";
import Script from "next/script";
import type { Metadata } from "next";
import { ArrowRight, FileDown, Sparkles } from "lucide-react";
import { siteConfig } from "@/site.config";
import { productCategories, getProductsByCategory, sf6Products } from "@/lib/sf6-products";

export const metadata: Metadata = {
  title: "SF6 Gas Equipment Catalog | Detection, Analysis, Recovery & Treatment",
  description:
    "Browse 15 SF6 gas handling models across Leakage Detection, Gas Analysis, Recovery Units, Treatment & Rectification Systems, and Filling Sets.",
  alternates: { canonical: `${siteConfig.site_domain}/products` },
};

const whyItems = [
  {
    icon: "/images/sf6/why/1997.png",
    title: "Established 1997",
    copy: "Nearly 30 years focused on power equipment gas monitoring and SF6 management.",
  },
  {
    icon: "/images/sf6/why/700-plus.png",
    title: "700+ Specialists",
    copy: "Dedicated R&D, manufacturing, and substation field service teams.",
  },
  {
    icon: "/images/sf6/why/50-plus.png",
    title: "Global Footprint",
    copy: "Equipment deployed across 75+ countries for utilities and GIS OEMs.",
  },
  {
    icon: "/images/sf6/why/innovate.png",
    title: "600+ IP & Patents",
    copy: "In-house sensor technology, Academician Workstation, and CNAS lab.",
  },
  {
    icon: "/images/sf6/why/customize.png",
    title: "OEM & Customization",
    copy: "Tailored ranges, couplings, storage capacities, and private-label builds.",
  },
  {
    icon: "/images/sf6/why/support.png",
    title: "Lifecycle Support",
    copy: "Calibration, commissioning, spare parts, and operator training.",
  },
];

export default function ProductsPage() {
  return (
    <div className="bg-[#061322] text-white">
      <Script id="products-schema" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${siteConfig.site_name} Product Catalog`,
          url: `${siteConfig.site_domain}/products`,
          numberOfItems: sf6Products.length,
          description:
            "Complete portfolio of SF6 leak detectors, gas analyzers, recovery units, purification systems, and filling sets.",
        })}
      </Script>

      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b border-white/10 py-24 sm:py-28">
        <Image
          src="/images/sf6/home/banner-lifecycle.jpg"
          alt="SF6 gas handling equipment catalog"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,13,26,.96)_0%,rgba(6,19,34,.88)_55%,rgba(6,19,34,.55)_100%)]" />
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(56,189,248,.1)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,.1)_1px,transparent_1px)] [background-size:64px_64px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-sky-300">
              <Sparkles className="h-4 w-4" />
              5 Categories · 15 Models · Full PDF Datasheets
            </div>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.0] tracking-[-.04em] sm:text-6xl lg:text-[4.5rem]">
              SF6 Gas Equipment Portfolio
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">
              Select equipment by application stage—from portable NDIR leak tracing and zero-emission
              pump-back analyzers to high-capacity MV/HV recovery units, centralized rectification
              plants, and 1000 kV UHV GIS workstations.
            </p>

            {/* Quick Category Jump Bar */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {productCategories.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur transition hover:border-sky-400 hover:bg-sky-500/20"
                >
                  {cat.shortName}
                </a>
              ))}
              <a
                href="/downloads/sf6-product-catalogue.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                <FileDown className="h-3.5 w-3.5" />
                Download Full Catalogue (PDF)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTIONS */}
      {productCategories.map((category, idx) => {
        const items = getProductsByCategory(category.id);
        const isLightAlt = idx % 2 === 0;

        return (
          <section
            key={category.id}
            id={category.id}
            className={
              isLightAlt
                ? "scroll-mt-20 border-b border-slate-200 bg-[#f4f7fb] py-20 text-slate-950"
                : "scroll-mt-20 border-b border-slate-200 bg-white py-20 text-slate-950"
            }
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
                <div>
                  <p className="section-kicker">
                    0{idx + 1} · {category.eyebrow}
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                    {category.name}
                  </h2>
                </div>
                <p className="max-w-2xl text-base leading-7 text-slate-600 lg:justify-self-end">
                  {category.description}
                </p>
              </div>

              <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {items.map((product) => (
                  <article
                    key={product.slug}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl"
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      className="relative aspect-[4/3] overflow-hidden border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white"
                    >
                      <Image
                        src={product.cardImage}
                        alt={`${product.model} ${product.name}`}
                        fill
                        className="object-contain p-5 transition duration-500 group-hover:scale-105"
                        sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                      />
                      <span className="absolute left-4 top-4 rounded-md bg-[#061322] px-2.5 py-1 font-mono text-xs font-bold text-sky-300 shadow">
                        {product.model}
                      </span>
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs font-semibold tracking-wide text-sky-700">
                          {product.tag}
                        </p>
                        <Link href={`/products/${product.slug}`}>
                          <h3 className="mt-2 text-xl font-semibold text-slate-950 transition group-hover:text-sky-700">
                            {product.name}
                          </h3>
                        </Link>
                        <p className="mt-2.5 text-sm leading-6 text-slate-600">
                          {product.shortDescription}
                        </p>

                        <div className="mt-5 grid grid-cols-2 gap-2">
                          {product.keySpecs.slice(0, 2).map((spec) => (
                            <div
                              key={spec.label}
                              className="rounded-lg border border-slate-100 bg-[#f4f7fb] px-3 py-2"
                            >
                              <div className="text-xs font-bold text-slate-900">{spec.value}</div>
                              <div className="truncate text-[11px] text-slate-500">
                                {spec.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                        <Link
                          href={`/products/${product.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800"
                        >
                          View Specifications
                          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                        </Link>
                        <a
                          href={product.pdfPath}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-700"
                          title={`Download ${product.model} PDF datasheet`}
                        >
                          <FileDown className="h-3.5 w-3.5 text-sky-600" />
                          PDF
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* WHY CHOOSE US */}
      <section className="bg-[#061322] py-20 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="text-center">
            <p className="section-kicker-dark">Why Choose SF6 Solution</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Direct manufacturer engineering, testing, and field support
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyItems.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[.04] p-6"
              >
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white p-2">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    fill
                    className="object-contain p-1.5"
                    sizes="48px"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-300">{item.copy}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/contact?source=%2Fproducts"
              className="inline-flex min-h-14 items-center gap-2 rounded-md bg-sky-500 px-8 font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Need Model Selection Advice? Contact Our Engineers
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
