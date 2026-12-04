import Image from "next/image";
import Link from "@/components/i18n/link";
import Script from "next/script";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  FileDown,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import {
  sf6Products,
  getProductBySlug,
  getCategoryById,
  getProductsByCategory,
} from "@/lib/sf6-products";
import { ProductGallery } from "@/components/products/product-gallery";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return sf6Products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.model} ${product.name}`,
    description: product.shortDescription,
    alternates: { canonical: `${siteConfig.site_domain}/products/${product.slug}` },
  };
}

const whyChooseBadges = [
  { icon: "/images/sf6/why/1997.png", label: "Since 1997" },
  { icon: "/images/sf6/why/700-plus.png", label: "700+ Specialists" },
  { icon: "/images/sf6/why/50-plus.png", label: "75+ Countries" },
  { icon: "/images/sf6/why/innovate.png", label: "600+ IP & Patents" },
  { icon: "/images/sf6/why/customize.png", label: "OEM Customization" },
  { icon: "/images/sf6/why/support.png", label: "Global Support" },
  { icon: "/images/sf6/why/sustain.png", label: "Low-Emission Focus" },
];

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryById(product.category);
  const related = getProductsByCategory(product.category).filter(
    (item) => item.slug !== product.slug
  );

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.model} ${product.name}`,
    sku: product.model,
    description: product.shortDescription,
    brand: { "@type": "Brand", name: siteConfig.site_name },
    manufacturer: { "@type": "Organization", name: siteConfig.brand.legalName },
    image: `${siteConfig.site_domain}${product.galleryImages[0]}`,
    category: category?.name,
  };

  return (
    <div className="bg-[#061322] text-white">
      <Script id={`product-schema-${product.slug}`} type="application/ld+json">
        {JSON.stringify(productSchema)}
      </Script>

      {/* BREADCRUMB + HERO SPLIT */}
      <section className="relative isolate border-b border-white/10 pb-20 pt-10">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_80%_15%,#0284c7_0,transparent_40%)]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400"
          >
            <Link href="/" className="hover:text-sky-300">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/products" className="hover:text-sky-300">
              Products
            </Link>
            {category && (
              <>
                <ChevronRight className="h-3.5 w-3.5" />
                <Link href={`/products#${category.id}`} className="hover:text-sky-300">
                  {category.shortName}
                </Link>
              </>
            )}
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-sky-300">{product.model}</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[.95fr_1.05fr] lg:items-start">
            <ProductGallery
              images={product.galleryImages}
              model={product.model}
              name={product.name}
            />

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-md bg-sky-500 px-3 py-1 font-mono text-xs font-bold text-slate-950">
                  {product.model}
                </span>
                <span className="rounded-full border border-sky-400/35 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold text-sky-300">
                  {product.tag}
                </span>
              </div>

              <h1 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-5xl">
                {product.name}
              </h1>

              <p className="mt-5 text-lg leading-8 text-slate-300">
                {product.shortDescription}
              </p>

              {/* 4 Key Specs */}
              <div className="mt-8 grid grid-cols-2 gap-3">
                {product.keySpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-white/10 bg-white/[.04] p-4"
                  >
                    <div className="text-lg font-semibold text-sky-300 sm:text-xl">
                      {spec.value}
                    </div>
                    <div className="mt-1 text-xs text-slate-400">{spec.label}</div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/contact?product=${encodeURIComponent(`${product.model} ${product.name}`)}&source=${encodeURIComponent(`/products/${product.slug}`)}`}
                  className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-md bg-sky-500 px-6 font-semibold text-slate-950 transition hover:bg-sky-400"
                >
                  <MessageSquare className="h-5 w-5" />
                  Request Quote for {product.model}
                </Link>
                <a
                  href={product.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 font-semibold text-white transition hover:bg-white/10"
                >
                  <FileDown className="h-5 w-5 text-sky-300" />
                  Datasheet (PDF)
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APPLICATIONS & SPECIAL FEATURES */}
      <section className="bg-[#f4f7fb] py-20 text-slate-950">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs sm:p-9">
              <p className="section-kicker">Field Applications</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Where {product.model} is used
              </h2>
              <ul className="mt-6 space-y-4">
                {product.applications.map((app) => (
                  <li key={app} className="flex items-start gap-3 text-slate-700">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sky-600" />
                    <span className="leading-7">{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-7 shadow-xs sm:p-9">
              <p className="section-kicker">Key Advantages</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Special Features
              </h2>
              <ul className="mt-6 space-y-3.5">
                {product.specialFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-slate-800">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-sky-600" />
                    <span className="leading-7">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT OVERVIEW */}
      <section className="bg-white py-20 text-slate-950">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <p className="section-kicker">Engineering Overview</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            About the {product.model} {product.name}
          </h2>

          <div className="mt-10 space-y-8">
            {product.overviewSections.map((sec, idx) => (
              <div key={idx} className="space-y-4">
                {sec.heading && (
                  <h3 className="text-xl font-semibold text-slate-900">{sec.heading}</h3>
                )}
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-base leading-8 text-slate-600">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL SPECIFICATIONS TABLE */}
      <section id="specifications" className="bg-[#081729] py-20 text-white">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="section-kicker-dark">Technical Data</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                {product.model} Specifications
              </h2>
            </div>
            <a
              href={product.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-sky-400/35 bg-sky-500/10 px-4 py-2.5 text-sm font-semibold text-sky-300 transition hover:bg-sky-500/20"
            >
              <FileDown className="h-4 w-4" />
              Download PDF Datasheet
            </a>
          </div>

          <div className="mt-10 space-y-8">
            {product.specGroups.map((group) => (
              <div
                key={group.groupName}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[.03]"
              >
                <div className="border-b border-white/10 bg-sky-500/10 px-6 py-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-sky-300">
                    {group.groupName}
                  </h3>
                </div>
                <div className="divide-y divide-white/10">
                  {group.rows.map((row) => (
                    <div
                      key={row.name}
                      className="grid gap-2 px-6 py-4 text-sm sm:grid-cols-[.9fr_1.4fr] sm:gap-6"
                    >
                      <div className="font-medium text-slate-300">{row.name}</div>
                      <div className="font-mono text-white">{row.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US STRIP */}
      <section className="border-b border-slate-200 bg-white py-16 text-slate-950">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-center gap-2 text-center">
            <ShieldCheck className="h-5 w-5 text-sky-600" />
            <p className="section-kicker">Why Choose SF6 Solution</p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {whyChooseBadges.map((b) => (
              <div
                key={b.label}
                className="flex flex-col items-center rounded-xl border border-slate-200 bg-[#f8fafd] p-4 text-center"
              >
                <div className="relative h-10 w-10">
                  <Image src={b.icon} alt={b.label} fill className="object-contain" sizes="40px" />
                </div>
                <span className="mt-3 text-xs font-semibold text-slate-800">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      {product.faqs.length > 0 && (
        <section className="bg-[#f4f7fb] py-20 text-slate-950">
          <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
            <p className="section-kicker">Frequently Asked Questions</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              {product.model} Selection & Operation FAQ
            </h2>

            <div className="mt-10 space-y-3">
              {product.faqs.map((faq, idx) => (
                <details
                  key={faq.q}
                  open={idx === 0}
                  className="group rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-950 marker:content-none">
                    <span>{faq.q}</span>
                    <ChevronDown className="h-5 w-5 shrink-0 text-sky-600 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* RELATED PRODUCTS */}
      {related.length > 0 && (
        <section className="bg-[#061322] py-20 text-white">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="section-kicker-dark">More in {category?.shortName}</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight">Related Models</h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-sky-200"
              >
                All 15 products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[.04] transition hover:border-sky-400/50"
                >
                  <div className="relative aspect-[4/3] bg-white">
                    <Image
                      src={item.cardImage}
                      alt={`${item.model} ${item.name}`}
                      fill
                      className="object-contain p-4 transition duration-500 group-hover:scale-105"
                      sizes="33vw"
                    />
                  </div>
                  <div className="p-6">
                    <span className="font-mono text-xs font-bold text-sky-400">{item.model}</span>
                    <h3 className="mt-1.5 text-lg font-semibold text-white group-hover:text-sky-300">
                      {item.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-400">
                      {item.shortDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
