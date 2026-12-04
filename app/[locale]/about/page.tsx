import Image from "next/image";
import Link from "@/components/i18n/link";
import type { Metadata } from "next";
import { ArrowRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/site.config";
import { AboutTabs } from "@/components/about/about-tabs";

export const metadata: Metadata = {
  title: "About Us | Technology Driven, Values Delivered Since 1997",
  description:
    "Henan Relations Co., Ltd. (SF6 Solution) is a high-tech enterprise specializing in SF6 gas monitoring, analysis, recovery, and regeneration across 75+ countries.",
  alternates: { canonical: `${siteConfig.site_domain}/about` },
};

const heroKpis = [
  { icon: "/images/sf6/about/icons/factory.png", label: "Factory Area", value: "100,000+ m²" },
  { icon: "/images/sf6/about/icons/personnel.png", label: "Skilled Personnel", value: "700+" },
  { icon: "/images/sf6/about/icons/technology.png", label: "R&D Innovations", value: "35+ Years" },
  { icon: "/images/sf6/about/icons/global.png", label: "Global Service", value: "75+ Countries" },
];

export default function AboutPage() {
  return (
    <div className="bg-[#061322] text-white">
      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b border-white/10 pb-20 pt-24 sm:pb-24 sm:pt-28">
        <Image
          src="/images/sf6/about/hero-bg.png"
          alt="SF6 Solution manufacturing campus and facilities"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,13,26,.95)_0%,rgba(6,19,34,.85)_55%,rgba(6,19,34,.45)_100%)]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-sky-300">
              <Sparkles className="h-4 w-4" />
              About SF6 Solution · Henan Relations Co., Ltd.
            </div>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.0] tracking-[-.04em] sm:text-6xl">
              Technology Driven, Values Delivered
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-200">
              We are a high-tech enterprise specializing in SF6 gas monitoring, analysis, recovery,
              and regeneration—providing integrated solutions and professional services for the power,
              energy, and industrial sectors worldwide.
            </p>
          </div>

          {/* 4 KPI Strip with Custom Icons */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {heroKpis.map((kpi) => (
              <div
                key={kpi.label}
                className="flex items-center gap-4 rounded-xl border border-white/15 bg-white/95 p-5 text-slate-950 shadow-xl backdrop-blur"
              >
                <div className="relative h-12 w-12 shrink-0">
                  <Image
                    src={kpi.icon}
                    alt={kpi.label}
                    fill
                    className="object-contain"
                    sizes="48px"
                  />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {kpi.label}
                  </div>
                  <div className="mt-0.5 text-2xl font-bold text-[#0a3c82]">{kpi.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPANY STORY + TEAM PHOTO */}
      <section className="bg-white py-24 text-slate-950">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-10">
          <div className="space-y-6">
            <p className="section-kicker">Who We Are</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Practical SF6 lifecycle engineering built around real substation service
            </h2>
            <p className="text-base leading-8 text-slate-600">
              We develop SF6 gas handling, analysis, leak detection, monitoring, and gas-treatment
              equipment for utilities, GIS manufacturers, and field service teams. From portable
              instruments to high-capacity recovery systems and integrated workstations, our products
              are designed around the actual tasks carried out during installation, maintenance, gas
              recovery, and reuse.
            </p>
            <p className="text-base leading-8 text-slate-600">
              We combine equipment engineering, manufacturing, and field application experience to
              make SF6 handling more controlled, measurable, and practical. Our focus is simple:
              reliable equipment, clear operating logic, and solutions that fit real service
              conditions.
            </p>
            <p className="text-base leading-8 text-slate-600">
              With products and solutions serving customers in more than 75 countries, Relations
              supports SF6 management across the equipment lifecycle—from leak detection and
              gas-quality assessment to recovery, treatment, and return to service.
            </p>

            <blockquote className="rounded-xl border-l-4 border-sky-600 bg-[#f4f7fb] p-6">
              <p className="italic leading-7 text-slate-700">
                “Good SF6 management starts with knowing the gas condition, controlling every handling
                step and keeping unnecessary emissions to a minimum.”
              </p>
              <footer className="mt-3 text-sm font-semibold text-sky-800">
                — Engineering Team
              </footer>
            </blockquote>
          </div>

          <div className="space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 shadow-xl">
              <Image
                src="/images/sf6/about/team.jpg"
                alt="700+ skilled engineering, R&D and manufacturing personnel"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
            </div>
            <p className="text-center text-xs font-medium text-slate-500">
              700+ R&D, engineering, calibration, and manufacturing personnel at our 100,000+ m² base
            </p>
          </div>
        </div>
      </section>

      {/* INTERACTIVE FACTS / MILESTONES / HONORS & QUALIFICATIONS */}
      <section className="bg-[#f4f7fb] py-24 text-slate-950">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10 text-center">
            <p className="section-kicker">Credentials & Track Record</p>
            <h2 className="section-title mt-3">Facts, Milestones & Certifications</h2>
          </div>

          <AboutTabs />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#061322] py-20 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-10">
          <div>
            <h2 className="text-3xl font-semibold">Partner with a direct SF6 equipment manufacturer</h2>
            <p className="mt-2 text-slate-300">
              Explore our 15 SF6 equipment models or speak directly with our international technical
              team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/20 px-6 font-semibold text-white transition hover:bg-white/10"
            >
              Browse Products
            </Link>
            <Link
              href="/contact?source=%2Fabout"
              className="inline-flex min-h-12 items-center gap-2 rounded-md bg-sky-500 px-6 font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
