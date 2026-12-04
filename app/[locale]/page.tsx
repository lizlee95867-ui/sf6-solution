import Image from "next/image";
import Link from "@/components/i18n/link";
import Script from "next/script";
import type { Metadata } from "next";
import {
  ArrowRight,
  Check,
  ChevronRight,
  FileDown,
  ShieldCheck,
  Sparkles,
  Wrench,
  Activity,
  Recycle,
  Building2,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { productCategories, getProductsByCategory } from "@/lib/sf6-products";

export const metadata: Metadata = {
  title: "SF6 Gas Handling, Analysis & Regeneration Solutions | Since 1997",
  description:
    "Integrated SF6 leak detectors, zero-emission gas analyzers, recovery units, dual-column purification systems, and field services for GIS and substations in 75+ countries.",
  alternates: { canonical: siteConfig.site_domain },
};

const featuredSystems = [
  {
    eyebrow: "DETECTION · 0.1 PPM NDIR",
    title: "SF6 Leak Detector",
    copy: "Portable qualitative and quantitative infrared leak detectors for fast pinpoint tracing around GIS valves, flanges, and switchgear joints.",
    image: "/images/sf6/home/leak-detector.png",
    href: "/products#sf6-leakage",
  },
  {
    eyebrow: "ZERO-EMISSION TESTING",
    title: "SF6 Free-emission Analyzer",
    copy: "Six-parameter SF6 purity, dew point, and decomposition gas analysis with integrated pump-back sample gas return.",
    image: "/images/sf6/home/free-emission-analyzer.png",
    href: "/products#sf6-analysis",
  },
  {
    eyebrow: "DUAL-COLUMN RECTIFICATION",
    title: "SF6 Purification System",
    copy: "Deep purification and cryogenic rectification bringing recovered SF6 back to IEC 60480 new-gas quality standards.",
    image: "/images/sf6/home/purification-system.jpg",
    href: "/products#sf6-treatment",
  },
  {
    eyebrow: "CIRCULAR GAS LIFECYCLE",
    title: "SF6 Reuse & Regeneration",
    copy: "Centralized treatment bases and mobile workstations that turn recovered gas into certified reusable SF6 while cutting disposal costs.",
    image: "/images/sf6/home/reuse-regeneration.jpg",
    href: "/products/lt101j",
  },
];

const lifecycleCapabilities = [
  {
    title: "On-line Monitoring Instrumentation",
    copy: "Continuous SF6 concentration, oxygen, temperature, and humidity supervision for GIS and indoor switchgear rooms.",
    image: "/images/sf6/home/online-monitoring.jpg",
    href: "/products/ll34",
  },
  {
    title: "Intelligent Sensor Technology",
    copy: "Self-developed dual-wavelength NDIR, thermal conductivity, and electrochemical gas sensing modules for OEM integration.",
    image: "/images/sf6/home/intelligent-sensor.jpg",
    href: "/support-service#capabilities",
  },
  {
    title: "Product Sales & Equipment Leasing",
    copy: "Flexible purchase and short-term rental options for maintenance outages, GIS commissioning, and seasonal testing campaigns.",
    image: "/images/sf6/home/sales-leasing.jpg",
    href: "/support-service#capabilities",
  },
  {
    title: "Recondition & Field Services",
    copy: "End-to-end on-site SF6 recovery, evacuation, gas-quality verification, purification, calibration, and operator training.",
    image: "/images/sf6/home/recondition-service.jpg",
    href: "/support-service",
  },
];

const serviceSteps = [
  {
    num: "01",
    title: "SF6 Service Consultation",
    copy: "Share your equipment type, site location, service requirements, and schedule to tailor your project.",
    icon: "/images/sf6/service/process/consultation.png",
  },
  {
    num: "02",
    title: "Field Survey",
    copy: "Preliminary site review covering equipment conditions, gas connections, site access, and working space.",
    icon: "/images/sf6/service/process/field-survey.png",
  },
  {
    num: "03",
    title: "Service Preparation",
    copy: "Gas-handling units, cylinders, hoses, couplings, and analyzers are selected and checked to match field conditions.",
    icon: "/images/sf6/service/process/preparation.png",
  },
  {
    num: "04",
    title: "SF6 Gas Handling",
    copy: "Technicians recover SF6 gas, evacuate compartments, purify gas as needed, and refill to rated pressure.",
    icon: "/images/sf6/service/process/gas-handling.png",
  },
  {
    num: "05",
    title: "Verification & Reporting",
    copy: "Verify final gas pressure, execute gas-quality and leak tightness checks, and deliver complete handover reports.",
    icon: "/images/sf6/service/process/verification.png",
  },
];

export default function Home() {
  return (
    <div className="overflow-hidden bg-[#061322] text-white">
      <Script id="organization-schema" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: siteConfig.brand.legalName,
          alternateName: siteConfig.site_name,
          url: siteConfig.site_domain,
          email: siteConfig.contact.email,
          telephone: siteConfig.contact.phone,
          description: siteConfig.site_description,
        })}
      </Script>

      {/* HERO SECTION */}
      <section className="relative isolate min-h-[760px] border-b border-white/10">
        <Image
          src="/images/sf6/home/banner-onsite.jpg"
          alt="On-site SF6 gas handling equipment supporting GIS and substations"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,13,26,.96)_0%,rgba(6,19,34,.86)_48%,rgba(6,19,34,.45)_78%,rgba(6,19,34,.28)_100%)]" />
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(56,189,248,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,.12)_1px,transparent_1px)] [background-size:64px_64px]" />

        <div className="relative mx-auto flex min-h-[760px] max-w-7xl items-center px-5 py-24 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[.18em] text-sky-300">
              <Sparkles className="h-4 w-4" />
              Technology Driven · Values Delivered Since 1997
            </div>

            <h1 className="text-5xl font-semibold leading-[1.0] tracking-[-.04em] sm:text-6xl lg:text-[4.9rem]">
              Complete SF6 Gas
              <span className="mt-1 block bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-300 bg-clip-text text-transparent">
                Lifecycle Solutions
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
              From 0.1 ppm infrared leak detection and zero-emission gas analysis to 1000 kV UHV GIS
              recovery, dual-column rectification, and on-site gas services for utilities and switchgear
              manufacturers worldwide.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/products"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-md bg-sky-500 px-7 font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                Explore 15 Equipment Models
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 px-7 font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                Request Technical Proposal
                <ChevronRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="mt-11 grid w-full max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/15 bg-white/10 sm:grid-cols-4">
              {[
                ["100,000+ m²", "Factory Area"],
                ["700+", "Skilled Personnel"],
                ["35+ Years", "R&D Innovations"],
                ["75+", "Countries Served"],
              ].map(([value, label]) => (
                <div key={label} className="bg-[#061322]/85 px-4 py-4 backdrop-blur">
                  <div className="whitespace-nowrap text-lg font-semibold text-white sm:text-xl">{value}</div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-sky-300/80">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CORE EQUIPMENT & LIFECYCLE PILLARS */}
      <section className="bg-[#f4f7fb] py-24 text-slate-950">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
            <div>
              <p className="section-kicker">Core SF6 Systems</p>
              <h2 className="section-title mt-4">
                Engineered for every stage of SF6 gas management
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-slate-600 lg:justify-self-end">
              We combine instrument engineering, manufacturing, and real substation field experience so
              every step—detection, testing, recovery, purification, and refilling—stays controlled,
              measurable, and emission-minimized.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {featuredSystems.map((item, index) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative min-h-[380px] overflow-hidden rounded-2xl bg-slate-900 shadow-sm"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051120] via-[#061322]/55 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
                  <div className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-[.17em] text-sky-300">
                    <span className="text-white/45">0{index + 1}</span>
                    {item.eyebrow}
                  </div>
                  <h3 className="text-3xl font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-3 max-w-lg text-sm leading-6 text-slate-200 sm:text-base sm:leading-7">
                    {item.copy}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-300 transition group-hover:text-sky-200">
                    Explore solutions
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5 PRODUCT CATEGORIES DIRECTORY */}
      <section id="categories" className="bg-white py-24 text-slate-950">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="section-kicker">Complete Product Portfolio</p>
              <h2 className="section-title mt-4">Five specialized SF6 equipment lines</h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                15 field-proven models covering handheld leak detectors, multi-parameter gas analyzers,
                compact-to-UHV recovery units, centralized rectification plants, and filling kits.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/downloads/sf6-product-catalogue.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-md border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-900 transition hover:border-sky-500 hover:text-sky-700"
              >
                <FileDown className="h-4 w-4 text-sky-600" />
                Full Catalogue (PDF)
              </a>
              <Link
                href="/products"
                className="inline-flex min-h-12 items-center gap-2 rounded-md bg-sky-600 px-6 text-sm font-semibold text-white transition hover:bg-sky-700"
              >
                View All Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {productCategories.map((cat, idx) => {
              const items = getProductsByCategory(cat.id);
              return (
                <article
                  key={cat.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#f8fafd] p-7 transition hover:border-sky-300 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex rounded-full bg-gradient-to-r ${cat.accent} px-3 py-1 text-xs font-bold text-slate-950`}
                      >
                        0{idx + 1} · {cat.shortName}
                      </span>
                      <span className="font-mono text-xs text-slate-500">
                        {items.length} {items.length === 1 ? "Model" : "Models"}
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-semibold tracking-tight text-slate-950">
                      {cat.name}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{cat.description}</p>

                    <div className="mt-6 space-y-2 border-t border-slate-200 pt-5">
                      {items.map((product) => (
                        <Link
                          key={product.slug}
                          href={`/products/${product.slug}`}
                          className="group flex items-center justify-between rounded-lg bg-white px-3.5 py-2.5 text-sm shadow-xs ring-1 ring-slate-200/80 transition hover:ring-sky-400"
                        >
                          <div className="min-w-0 pr-2">
                            <span className="font-mono text-xs font-bold text-sky-700">
                              {product.model}
                            </span>
                            <span className="ml-2 truncate text-slate-700 group-hover:text-slate-950">
                              {product.name}
                            </span>
                          </div>
                          <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-sky-600" />
                        </Link>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={`/products#${cat.id}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-800"
                  >
                    Compare {cat.shortName} models
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}

            {/* Integrated Monitoring & Services Card */}
            <article className="flex flex-col justify-between rounded-2xl bg-[#07182c] p-7 text-white shadow-xl">
              <div>
                <span className="inline-flex rounded-full border border-sky-400/35 bg-sky-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-300">
                  Turnkey Support
                </span>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                  On-Site Gas Services, Rental & OEM Engineering
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Need short-term SF6 handling, GIS room monitoring integration, instrument
                  calibration, or private-label OEM sensor manufacturing? Our field engineering team
                  supports projects globally.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
                  {[
                    "On-site GIS recovery, evacuation & refilling",
                    "SF6 gas reclamation & IEC 60480 testing",
                    "Short-term instrument & unit rental",
                    "OEM customization & private labeling",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/support-service"
                className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-sky-500 px-5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                Explore Support & Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* MONITORING, SENSORS & SERVICE CAPABILITIES */}
      <section className="relative border-y border-white/10 bg-[#081729] py-24">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_75%_20%,#0284c7_0,transparent_38%)]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
            <div>
              <p className="section-kicker-dark">Beyond Individual Instruments</p>
              <h2 className="section-title mt-4 text-white">
                Integrated monitoring, sensing & lifecycle support
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-slate-300 lg:justify-self-end">
              Whether equipping a new UHV substation, leasing units for a scheduled outage, or
              reconditioning recovered SF6 gas, we tailor solutions around real site conditions.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {lifecycleCapabilities.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[.04] transition hover:border-sky-400/50 hover:bg-white/[.07]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white group-hover:text-sky-300">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-400">{item.copy}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SF6 SERVICES AT EVERY STAGE (5-STEP WORKFLOW) */}
      <section className="relative isolate overflow-hidden py-24">
        <Image
          src="/images/sf6/home/banner-lifecycle.jpg"
          alt="SF6 services at every stage of equipment lifecycle"
          fill
          className="object-cover object-center opacity-20"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#061322]/90 via-[#061322]/85 to-[#061322]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="section-kicker-dark">Standardized Service Workflow</p>
            <h2 className="section-title mt-4 text-white">SF6 Services at Every Stage</h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              From gas recovery and purification to refilling and maintenance support, we provide
              reliable SF6 gas handling services throughout the equipment lifecycle.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-5">
            {serviceSteps.map((step) => (
              <div
                key={step.num}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[.04] p-6 backdrop-blur"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-sky-400">{step.num}</span>
                    <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-white/95 p-1.5">
                      <Image
                        src={step.icon}
                        alt={step.title}
                        fill
                        className="object-contain p-1"
                        sizes="40px"
                      />
                    </div>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-300">{step.copy}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-sky-400/25 bg-sky-500/10 p-6">
            <div>
              <strong className="text-sky-300">Planning a GIS outage or commissioning project?</strong>
              <span className="ml-2 text-slate-200">
                View our 15 real substation field experience cases and 6 core service capabilities.
              </span>
            </div>
            <Link
              href="/support-service"
              className="inline-flex items-center gap-2 font-semibold text-sky-300 hover:text-sky-200"
            >
              View Support & Service
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT / MANUFACTURING CREDIBILITY */}
      <section className="bg-[#f4f7fb] py-24 text-slate-950">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:px-10">
          <div className="space-y-4">
            <div className="relative min-h-[340px] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/sf6/home/banner-company.jpg"
                alt="SF6 Solution 100,000+ square meter manufacturing base"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 48vw, 100vw"
              />
              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/20 shadow-xl backdrop-blur-md">
                <div className="bg-[#061322]/90 p-4 text-white">
                  <div className="text-2xl font-semibold">600+ IP</div>
                  <div className="mt-0.5 text-xs text-sky-300">70+ Invention Patents</div>
                </div>
                <div className="bg-sky-600/95 p-4 text-white">
                  <div className="text-2xl font-semibold">CNAS Lab</div>
                  <div className="mt-0.5 text-xs text-sky-100">Accredited Calibration & Testing</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-44 overflow-hidden rounded-xl shadow-sm">
                <Image
                  src="/images/sf6/about/team.jpg"
                  alt="700+ skilled engineering and manufacturing personnel"
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </div>
              <div className="relative h-44 overflow-hidden rounded-xl shadow-sm">
                <Image
                  src="/images/sf6/service/field/field-1.png"
                  alt="SF6 field service deployment"
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </div>
            </div>
          </div>

          <div>
            <p className="section-kicker">Manufacturing & Engineering Strength</p>
            <h2 className="section-title mt-4">
              Built by specialists trusted in 75+ countries
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Founded in 1997, Henan Relations Co., Ltd. (NEEQ Innovation Tier) develops SF6 gas
              handling, leak detection, analysis, and regeneration systems deployed across State Grid,
              China Southern Power Grid, CNNC, and international Hualong One nuclear power projects.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {[
                [
                  Building2,
                  "100,000+ m² Facility",
                  "In-house R&D centers, Academician Workstation, and full production lines.",
                ],
                [
                  ShieldCheck,
                  "CNAS Accredited",
                  "Certified calibration & testing laboratory plus ISO 9001 quality management.",
                ],
                [
                  Activity,
                  "IEC 60480 & GB/T 12022",
                  "Purification and analytical instruments aligned with international grid standards.",
                ],
                [
                  Recycle,
                  "Zero-Emission Focus",
                  "Pump-back analysis and dual-column rectification to minimize SF6 emissions.",
                ],
              ].map(([Icon, title, copy]) => {
                const Comp = Icon as typeof Building2;
                return (
                  <div key={title as string} className="flex gap-3.5">
                    <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-700">
                      <Comp className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-950">{title as string}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{copy as string}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-9">
              <Link
                href="/about"
                className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#061322] px-6 font-semibold text-white transition hover:bg-sky-700"
              >
                Explore Our Story, Milestones & Qualifications
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CONSULTATION CTA */}
      <section id="quote" className="relative bg-[#061322] py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(14,165,233,.18),transparent_36%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_.85fr] lg:items-center lg:px-10">
          <div>
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-sky-500 text-slate-950">
              <Wrench className="h-7 w-7" />
            </div>
            <h2 className="section-title mt-7 max-w-3xl text-white">
              Need help selecting the right SF6 equipment or field service?
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Share your switchgear voltage class, SF6 gas quantity, and service task. Our engineers
              will recommend a matched detector, analyzer, handling unit, or purification system.
            </p>
            <div className="mt-8 grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
              {[
                "Switchgear / GIS voltage class",
                "SF6 gas volume & storage needs",
                "Required testing or purification target",
                "Project schedule & site location",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-sky-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/[.05] p-7 shadow-2xl backdrop-blur sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
              Direct Engineering Desk
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-white">
              Request a Technical Proposal & Datasheet Pack
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              Get model recommendations, pricing, coupling options, and lead times directly from our
              SF6 engineering team.
            </p>
            <div className="mt-7 space-y-3">
              <Link
                href="/contact"
                className="flex min-h-14 items-center justify-center gap-2 rounded-md bg-sky-500 px-6 font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                Open Inquiry Form
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href="/downloads/sf6-product-catalogue.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 items-center justify-center gap-2 rounded-md border border-white/20 px-6 font-semibold text-white transition hover:bg-white/10"
              >
                <FileDown className="h-5 w-5 text-sky-300" />
                Download Product Catalogue (PDF)
              </a>
            </div>
            <div className="mt-7 border-t border-white/10 pt-5 text-sm text-slate-300">
              <span className="text-slate-500">Phone:</span> {siteConfig.contact.phone}
              <br />
              <span className="text-slate-500">Email:</span> {siteConfig.contact.email}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
