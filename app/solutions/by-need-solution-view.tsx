"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Mail,
  Maximize2,
  Phone,
  X,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import productData from "@/data/product-singles.json";
import type { ProductSingle } from "@/app/products/product-single-types";
import { byNeedSolutions, type ByNeedSolution } from "./by-need-data";

const products = productData as ProductSingle[];

type LightboxImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export function ByNeedSolutionView({ solution }: { solution: ByNeedSolution }) {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);

  const steps = solution.applySection.items;
  const activeStep = steps[activeStepIndex] ?? steps[0];
  const activeStepProducts = (activeStep?.relatedModels ?? [])
    .map((model) => products.find((p) => p.model === model))
    .filter((p): p is ProductSingle => Boolean(p));

  const hasInteractiveDiagram = Boolean(
    solution.integratedSolution.image &&
      solution.integratedSolution.imageWidth &&
      solution.integratedSolution.imageHeight &&
      steps.length > 0
  );

  const diagramBarGridClass =
    steps.length === 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3 sm:grid-cols-5";

  const bottomStripGridClass =
    steps.length === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : "sm:grid-cols-2 lg:grid-cols-5";

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  const siblingSolutions = byNeedSolutions.filter(
    (item) => item.slug !== solution.slug
  );

  const photoGridClass =
    solution.onSiteSection.photos.length <= 2
      ? "grid gap-5 md:grid-cols-2"
      : "grid gap-5 sm:grid-cols-2 xl:grid-cols-4";

  const applyGridClass =
    solution.applySection.items.length === 4
      ? "grid gap-5 md:grid-cols-2"
      : "grid gap-5 md:grid-cols-2 xl:grid-cols-3";

  return (
    <main className="bg-white text-slate-800">
      {/* 1. Panoramic Hero Section */}
      <section className="relative overflow-hidden bg-[#031b3b] text-white">
        <Image
          src={solution.bannerImage}
          alt={solution.bannerAlt}
          data-image-name={`${solution.heroTitle} Banner`}
          width={1920}
          height={663}
          loading="eager"
          preload
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#031b3b] via-[#031b3b]/85 to-[#031b3b]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#031b3b] via-transparent to-[#031b3b]/35" />

        <div className="relative mx-auto max-w-[1600px] px-5 pb-14 pt-8 sm:px-8 lg:px-10 lg:pb-20 lg:pt-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-blue-200/85"
          >
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <ChevronRight size={14} className="text-blue-300/60" />
            <Link href="/solutions" className="transition hover:text-white">
              Solutions
            </Link>
            <ChevronRight size={14} className="text-blue-300/60" />
            <Link href="/solutions#applications" className="transition hover:text-white">
              Applications
            </Link>
            <ChevronRight size={14} className="text-blue-300/60" />
            <span className="font-semibold text-white">{solution.navTitle}</span>
          </nav>

          <div className="max-w-3xl">
            <p className="inline-flex items-center rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[.2em] text-cyan-300">
              {solution.badge}
            </p>
            <h1 className="mt-5 text-3xl font-black leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              {solution.heroTitle}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:mt-5 sm:text-lg">
              {solution.heroDescription}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3.5">
              <a
                href="#integrated-solution"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-6 py-3.5 text-sm font-bold text-[#031b3b] transition hover:bg-cyan-300"
              >
                Explore Integrated Solution
                <ArrowRight size={17} />
              </a>
              <a
                href="#discuss-project"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/15"
              >
                Discuss Your Project
              </a>
            </div>
          </div>

          {/* Quick Jump Pills */}
          <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto border-t border-white/15 pt-5 text-xs font-semibold sm:mt-10 sm:flex-wrap sm:pt-6">
            {[
              ["#challenges", "Challenges"],
              ["#integrated-solution", "Integrated Solution"],
              ["#apply-solution", "Apply the Solution"],
              ["#on-site-application", "On-site Application"],
              ["#faq", "FAQ"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="shrink-0 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-4 py-2 text-blue-100 backdrop-blur-sm transition hover:border-cyan-300/60 hover:bg-white/15 hover:text-white"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Challenges Section */}
      <section
        id="challenges"
        className="scroll-mt-40 border-b border-slate-200 bg-[#f4f7fa] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#00a6df]">
              Site Conditions &amp; Pain Points
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#071b3d] sm:text-4xl">
              {solution.challenges.heading}
            </h2>
          </div>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
            {/* Challenges Copy & Structured List */}
            <div className="space-y-6 lg:col-span-6">
              <p className="text-base leading-7 text-slate-600">
                {solution.challenges.intro}
              </p>
              <p className="text-sm font-bold text-[#071b3d] sm:text-base">
                {solution.challenges.bulletLead}
              </p>

              <ul className="space-y-3.5">
                {solution.challenges.bullets.map((item, index) => (
                  <li
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-[#00a6df]/60"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eaf5fb] text-xs font-black text-[#003a79]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-[#071b3d]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="rounded-2xl border-l-4 border-[#00a6df] bg-white px-5 py-4 text-sm leading-7 text-slate-700 shadow-xs sm:text-base">
                {solution.challenges.outro}
              </p>
            </div>

            {/* Challenges Visual Diagram */}
            <div className="lg:sticky lg:top-24 lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: solution.challenges.image,
                      alt: solution.challenges.imageAlt,
                      width: solution.challenges.imageWidth,
                      height: solution.challenges.imageHeight,
                    })
                  }
                  className="group relative block w-full overflow-hidden rounded-2xl bg-slate-100 text-left"
                  aria-label="Enlarge challenges diagram"
                >
                  <Image
                    src={solution.challenges.image}
                    alt={solution.challenges.imageAlt}
                    data-image-name={solution.challenges.heading}
                    width={solution.challenges.imageWidth}
                    height={solution.challenges.imageHeight}
                    style={{
                      aspectRatio: `${solution.challenges.imageWidth} / ${solution.challenges.imageHeight}`,
                    }}
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="h-auto w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#031b3b]/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm transition group-hover:bg-[#003a79]">
                    <Maximize2 size={13} />
                    Zoom Diagram
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Integrated Solution & Interactive Apply Section */}
      <section id="integrated-solution" className="scroll-mt-40 py-16 sm:py-20">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
          {hasInteractiveDiagram && activeStep ? (
            <>
              {/* Header + Top-Right Product Application Pills */}
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="max-w-3xl">
                  <p className="text-xs font-bold uppercase tracking-[.2em] text-[#00a6df]">
                    Integrated System Approach
                  </p>
                  <h2 className="mt-3 text-3xl font-black tracking-tight text-[#071b3d] sm:text-4xl">
                    {solution.integratedSolution.heading}
                  </h2>
                  <p className="mt-4 text-base leading-7 text-slate-600">
                    {solution.integratedSolution.description}
                  </p>
                </div>

                <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                  {steps.map((step, index) => {
                    const isActive = index === activeStepIndex;
                    const pillLabel =
                      step.shortLabel ||
                      step.title.split(" ").slice(0, 2).join(" ");
                    return (
                      <button
                        key={step.number}
                        type="button"
                        onClick={() => setActiveStepIndex(index)}
                        aria-pressed={isActive}
                        className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-bold transition sm:px-4 ${
                          isActive
                            ? "border-[#003a79] bg-[#003a79] text-white shadow-sm"
                            : "border-slate-300 bg-white text-slate-700 hover:border-[#003a79] hover:text-[#003a79]"
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-black ${
                            isActive
                              ? "bg-cyan-400 text-[#031b3b]"
                              : "bg-slate-100 text-[#003a79]"
                          }`}
                        >
                          {index + 1}
                        </span>
                        <span>{pillLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Left 7-Col Diagram + Right 5-Col Active Inspector */}
              <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-[#f8fafc] p-3 shadow-sm sm:p-4">
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          src: solution.integratedSolution.image!,
                          alt:
                            solution.integratedSolution.imageAlt ||
                            solution.integratedSolution.heading,
                          width: solution.integratedSolution.imageWidth!,
                          height: solution.integratedSolution.imageHeight!,
                        })
                      }
                      className="group relative block w-full overflow-hidden rounded-2xl bg-white"
                      aria-label="Enlarge integrated solution architecture diagram"
                    >
                      <Image
                        src={solution.integratedSolution.image!}
                        alt={
                          solution.integratedSolution.imageAlt ||
                          solution.integratedSolution.heading
                        }
                        data-image-name={solution.integratedSolution.heading}
                        width={solution.integratedSolution.imageWidth!}
                        height={solution.integratedSolution.imageHeight!}
                        style={{
                          aspectRatio: `${solution.integratedSolution.imageWidth!} / ${solution.integratedSolution.imageHeight!}`,
                        }}
                        sizes="(min-width: 1024px) 58vw, 100vw"
                        className="h-auto w-full object-contain transition duration-500 group-hover:scale-[1.01]"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#031b3b]/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm transition group-hover:bg-[#003a79]">
                        <Maximize2 size={13} />
                        View Full Diagram
                      </span>
                    </button>

                    {/* Diagram Bottom Synchronized Selector Bar */}
                    <div className={`mt-4 grid gap-2 ${diagramBarGridClass}`}>
                      {steps.map((step, index) => {
                        const isActive = index === activeStepIndex;
                        const barLabel =
                          step.relatedModels?.[0] ||
                          step.shortLabel ||
                          step.title.split(" ")[0];
                        return (
                          <button
                            key={step.number}
                            type="button"
                            onClick={() => setActiveStepIndex(index)}
                            aria-pressed={isActive}
                            className={`rounded-xl border px-2 py-2.5 text-center transition ${
                              isActive
                                ? "border-[#003a79] bg-[#003a79] text-white shadow-sm"
                                : "border-slate-200 bg-white text-slate-700 hover:border-[#00a6df]"
                            }`}
                          >
                            <span
                              className={`mx-auto flex h-7 w-7 items-center justify-center rounded-full text-xs font-black ${
                                isActive
                                  ? "bg-cyan-400 text-[#031b3b]"
                                  : "bg-[#eaf5fb] text-[#003a79]"
                              }`}
                            >
                              {index + 1}
                            </span>
                            <span className="mt-1.5 block truncate text-[11px] font-bold">
                              {barLabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right 5-Col Active Product Application Panel */}
                <div className="lg:col-span-5">
                  <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-[#071b3d] p-5 text-white shadow-lg sm:p-8">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full bg-cyan-400/15 px-3 py-1 text-xs font-bold uppercase tracking-[.16em] text-cyan-300">
                          Station {activeStep.number}
                          {activeStep.shortLabel
                            ? ` · ${activeStep.shortLabel}`
                            : ""}
                        </span>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-400 text-base font-black text-[#031b3b]">
                          {activeStepIndex + 1}
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl font-black leading-tight sm:mt-5 sm:text-3xl">
                        {activeStep.title}
                      </h3>

                      {activeStep.modelTag && (
                        <span className="mt-3 inline-block rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 text-xs font-bold text-cyan-200">
                          {activeStep.modelTag}
                        </span>
                      )}

                      <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
                        {activeStep.description}
                      </p>

                      {activeStep.applicableEquipment && (
                        <div className="mt-6 flex items-start gap-3 border-t border-white/10 pt-5 text-sm leading-6 text-blue-50">
                          <CheckCircle2
                            size={18}
                            className="mt-0.5 shrink-0 text-cyan-400"
                          />
                          <div>
                            <p className="text-xs font-bold uppercase tracking-[.14em] text-cyan-300">
                              Applicable Equipment
                            </p>
                            <p className="mt-1 text-blue-100">
                              {activeStep.applicableEquipment}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Linked Product Cards */}
                    <div className="mt-8 border-t border-white/10 pt-6">
                      <p className="text-xs font-bold uppercase tracking-[.16em] text-cyan-300">
                        Recommended Equipment for Station {activeStep.number}
                      </p>
                      {activeStepProducts.length > 0 ? (
                        <div className="mt-3 space-y-2.5">
                          {activeStepProducts.map((matched) => (
                            <Link
                              key={matched.slug}
                              href={`/products/${matched.slug}`}
                              className="group flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-4 py-3 transition hover:border-cyan-300 hover:bg-white/15"
                            >
                              <div>
                                <p className="text-xs font-black uppercase tracking-wider text-cyan-300">
                                  {matched.model}
                                </p>
                                <p className="text-sm font-bold text-white">
                                  {matched.name}
                                </p>
                              </div>
                              <ArrowUpRight
                                size={18}
                                className="shrink-0 text-cyan-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              />
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <a
                          href="#discuss-project"
                          className="group mt-3 flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-4 py-3.5 transition hover:border-cyan-300 hover:bg-white/15"
                        >
                          <div>
                            <p className="text-xs font-black uppercase tracking-wider text-cyan-300">
                              Custom Configuration
                            </p>
                            <p className="text-sm font-bold text-white">
                              Request specification for {activeStep.title}
                            </p>
                          </div>
                          <ArrowUpRight
                            size={18}
                            className="shrink-0 text-cyan-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Synchronized 5-Card (or 4-Card) Strip */}
              <div
                id="apply-solution"
                className={`mt-6 grid scroll-mt-40 gap-4 ${bottomStripGridClass}`}
              >
                {steps.map((step, index) => {
                  const isActive = index === activeStepIndex;
                  const modelsBadge =
                    step.relatedModels && step.relatedModels.length > 0
                      ? step.relatedModels.join(" / ")
                      : step.shortLabel || `Step ${step.number}`;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => setActiveStepIndex(index)}
                      aria-pressed={isActive}
                      className={`rounded-2xl border p-5 text-left transition ${
                        isActive
                          ? "border-[#003a79] bg-[#eaf5fb] shadow-sm ring-1 ring-[#003a79]/15"
                          : "border-slate-200 bg-white hover:border-[#00a6df]/60"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xl font-black text-[#003a79]">
                          {step.number}
                        </span>
                        <span className="truncate rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#00a6df] shadow-xs">
                          {modelsBadge}
                        </span>
                      </div>
                      <h3 className="mt-3 text-sm font-bold leading-snug text-[#071b3d]">
                        {step.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-5 text-slate-600">
                        {step.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <div className="mx-auto max-w-4xl text-center">
                <p className="text-xs font-bold uppercase tracking-[.2em] text-[#00a6df]">
                  Integrated System Approach
                </p>
                <h2 className="mt-3 text-3xl font-black tracking-tight text-[#071b3d] sm:text-4xl">
                  {solution.integratedSolution.heading}
                </h2>
                <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
                  {solution.integratedSolution.description}
                </p>
              </div>
            </>
          )}
        </div>
      </section>

      {/* 4. Apply the Solution Grid (Fallback when no integrated diagram) */}
      {!hasInteractiveDiagram && (
        <section
          id="apply-solution"
          className="scroll-mt-40 border-y border-slate-200 bg-[#f4f7fa] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[.2em] text-[#00a6df]">
                  Solution Modules &amp; Equipment
                </p>
                <h2 className="mt-3 text-3xl font-black tracking-tight text-[#071b3d] sm:text-4xl">
                  {solution.applySection.heading}
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#003a79] hover:text-[#00a6df]"
              >
                Browse all SF6 equipment
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className={`mt-10 ${applyGridClass}`}>
              {steps.map((step) => {
                const matchedProducts = (step.relatedModels ?? [])
                  .map((model) => products.find((p) => p.model === model))
                  .filter((p): p is ProductSingle => Boolean(p));

                return (
                  <article
                    key={step.number}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#003a79]/40 hover:shadow-md sm:p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#003a79] text-sm font-black text-cyan-300">
                          {step.number}
                        </span>
                        {step.modelTag && (
                          <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold text-[#003a79]">
                            {step.modelTag}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-5 text-xl font-black leading-snug text-[#071b3d]">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-slate-600">
                        {step.description}
                      </p>
                    </div>

                    <div className="mt-6 space-y-4 border-t border-slate-100 pt-4">
                      {step.applicableEquipment && (
                        <div className="flex items-start gap-2.5 text-xs leading-5 text-slate-600">
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-[#00a6df]"
                          />
                          <span>
                            <strong className="font-bold text-[#071b3d]">
                              Applicable equipment:{" "}
                            </strong>
                            {step.applicableEquipment}
                          </span>
                        </div>
                      )}

                      {matchedProducts.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {matchedProducts.map((prod) => (
                            <Link
                              key={prod.slug}
                              href={`/products/${prod.slug}`}
                              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#f8fafc] px-3 py-1.5 text-xs font-bold text-[#003a79] transition hover:border-[#003a79] hover:bg-[#eaf5fb]"
                            >
                              <span>{prod.model}</span>
                              <span className="hidden text-slate-500 sm:inline">
                                · {prod.name}
                              </span>
                              <ArrowUpRight size={13} className="text-[#00a6df]" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 5. On-site Application Gallery */}
      <section
        id="on-site-application"
        className="scroll-mt-40 bg-[#071b3d] py-16 text-white sm:py-20"
      >
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.2em] text-cyan-300">
                Field Proven
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                {solution.onSiteSection.heading}
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
              {solution.onSiteSection.description}
            </p>
          </div>

          <div className={`mt-10 ${photoGridClass}`}>
            {solution.onSiteSection.photos.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightbox(photo)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#0b2550] text-left shadow-lg"
                aria-label={`View full photo ${index + 1}: ${photo.alt}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  data-image-name={`${solution.heroTitle} - On-site Application ${index + 1}`}
                  width={photo.width}
                  height={photo.height}
                  sizes={
                    solution.onSiteSection.photos.length <= 2
                      ? "(min-width: 768px) 48vw, 100vw"
                      : "(min-width: 1280px) 24vw, (min-width: 640px) 48vw, 100vw"
                  }
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#031b3b]/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                <span className="absolute left-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#031b3b]/80 text-xs font-black text-cyan-300 backdrop-blur-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#031b3b] opacity-0 transition group-hover:opacity-100">
                  <Maximize2 size={12} />
                  View
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Frequently Asked Questions */}
      <section id="faq" className="scroll-mt-40 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#00a6df]">
              Technical Answers
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#071b3d] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            {solution.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-slate-50 sm:px-8 sm:py-6"
                  >
                    <span className="text-base font-bold leading-snug text-[#071b3d] sm:text-lg">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-[#003a79] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm leading-7 text-slate-600 sm:px-8 sm:text-base">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Discuss Your Project CTA & Inquiry Form */}
      <section id="discuss-project" className="scroll-mt-40 pb-16 sm:pb-20">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
          <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-[#eaf5fb] lg:grid-cols-12">
            <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.2em] text-[#00a6df]">
                  Engineering Consultation
                </p>
                <h2 className="mt-3 text-3xl font-black tracking-tight text-[#071b3d] sm:text-4xl">
                  {solution.cta.heading}
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  {solution.cta.description}
                </p>

                <div className="mt-7 space-y-3 text-sm font-semibold text-[#003a79]">
                  <a
                    href={`mailto:${solution.cta.email}`}
                    className="flex items-center gap-2.5 hover:underline"
                  >
                    <Mail size={16} className="text-[#00a6df]" />
                    Email: {solution.cta.email}
                  </a>
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="flex items-center gap-2.5 hover:underline"
                  >
                    <Phone size={16} className="text-[#00a6df]" />
                    Tel: {siteConfig.contact.phone}
                  </a>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-blue-200/70 pt-6">
                <Link
                  href="/support-service"
                  className="inline-flex items-center gap-2 rounded-full border border-[#003a79] bg-white px-5 py-2.5 text-xs font-bold text-[#003a79] transition hover:bg-slate-50"
                >
                  Gas Services &amp; Technical Support
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-700 transition hover:border-[#003a79] hover:text-[#003a79]"
                >
                  All SF6 Solutions
                  <ChevronRight size={15} />
                </Link>
              </div>
            </div>

            <div className="bg-[#003a79] p-8 text-white sm:p-12 lg:col-span-6">
              <h3 className="text-xl font-bold">Request a Configuration Review</h3>
              <p className="mt-1.5 text-sm text-blue-100">
                Tell us about your site layout, operating conditions, and target equipment configuration.
              </p>
              <form
                method="POST"
                action="/api/inquiry"
                className="mt-6 space-y-4"
                suppressHydrationWarning
              >
                <input
                  type="hidden"
                  name="from_company"
                  value={siteConfig.brand.legalName}
                />
                <input
                  type="hidden"
                  name="referer"
                  value={`${siteConfig.site_domain}/solutions/${solution.slug}`}
                />
                <input
                  type="hidden"
                  name="product_name"
                  value={solution.heroTitle}
                />
                <input
                  type="hidden"
                  name="success_path"
                  value="/inquiry/success"
                />
                <input type="hidden" name="failure_path" value="/contact" />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="sol-name"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-blue-100"
                    >
                      Your Name *
                    </label>
                    <input
                      id="sol-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Full name"
                      className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-blue-200/70 outline-none focus:border-cyan-300 focus:bg-white/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sol-email"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-blue-100"
                    >
                      Work Email *
                    </label>
                    <input
                      id="sol-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="name@company.com"
                      className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-blue-200/70 outline-none focus:border-cyan-300 focus:bg-white/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="sol-content"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-blue-100"
                  >
                    Project Requirements *
                  </label>
                  <textarea
                    id="sol-content"
                    name="content"
                    required
                    rows={4}
                    placeholder="Share your substation layout, site constraints, monitoring objectives, or gas-handling requirements..."
                    className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-blue-200/70 outline-none focus:border-cyan-300 focus:bg-white/15"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cyan-400 px-6 py-3.5 text-sm font-black text-[#031b3b] transition hover:bg-cyan-300"
                >
                  Send Project Inquiry
                  <ArrowRight size={17} />
                </button>
              </form>
            </div>
          </div>

          {/* Explore Other Applications Solutions */}
          <div className="mt-14">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.2em] text-[#00a6df]">
                  More Solutions · Applications
                </p>
                <h2 className="mt-2 text-2xl font-black text-[#071b3d]">
                  Explore Other Application Scenarios
                </h2>
              </div>
              <Link
                href="/solutions"
                className="hidden items-center gap-1.5 text-sm font-bold text-[#003a79] hover:text-[#00a6df] sm:inline-flex"
              >
                View All Solutions
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {siblingSolutions.map((item) => (
                <Link
                  key={item.slug}
                  href={`/solutions/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#003a79]/40 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-50">
                    <Image
                      src={item.integratedSolution.image || item.bannerImage}
                      alt={item.heroTitle}
                      data-image-name={item.integratedSolution.heading}
                      width={item.integratedSolution.imageWidth || 1600}
                      height={item.integratedSolution.imageHeight || 900}
                      sizes="(min-width: 768px) 32vw, 100vw"
                      className="h-full w-full object-contain p-1.5 transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[#00a6df]">
                      {item.badge}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold text-[#071b3d] group-hover:text-[#003a79]">
                      {item.heroTitle}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                      {item.heroDescription}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-bold text-[#003a79] group-hover:text-[#00a6df]">
                      Explore Solution
                      <ChevronRight size={15} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Diagrams & Site Photos */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged image preview"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#031b3b]/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close image preview"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          >
            <X size={22} />
          </button>
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] max-w-6xl overflow-hidden rounded-2xl bg-white p-2 shadow-2xl"
          >
            <Image
              src={lightbox.src}
              alt={lightbox.alt}
              width={lightbox.width}
              height={lightbox.height}
              sizes="95vw"
              className="max-h-[84vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </main>
  );
}
