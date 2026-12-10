"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: "/pics/home/banner/sf6-gas-handling-service-banner.webp",
    alt: "SF6 gas handling services for substations and GIS equipment",
    eyebrow: "SF6SOLUTION.COM",
    title: "One SF6 Solution. Every Stage.",
    description:
      "Complete SF6 lifecycle expertise—from leak detection and analysis to recovery, treatment, and controlled refilling.",
    align: "left" as const,
  },
  {
    image: "/pics/home/banner/onsite-sf6-gas-services-banner.webp",
    alt: "On-site SF6 gas service team working at a high-voltage substation",
    title: "On-Site SF6 Gas Services",
    description:
      "We bring specialized SF6 gas handling equipment directly to your site, supporting gas recovery, evacuation, and refilling for GIS and substations.",
    align: "left" as const,
  },
  {
    image: "/pics/home/banner/sf6-lifecycle-gas-services-banner.webp",
    alt: "SF6 gas handling services throughout the equipment lifecycle",
    title: "SF6 Services at Every Stage",
    description:
      "From gas recovery and purification to refilling and maintenance support, we provide reliable SF6 gas handling services throughout the equipment lifecycle.",
    align: "right" as const,
  },
  {
    image: "/pics/home/banner/sf6-company-industrial-park-banner.webp",
    alt: "SF6 Solution company industrial park and headquarters",
  },
];

export function HomeBanner() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [active]);

  const goTo = (index: number) => setActive((index + slides.length) % slides.length);
  const currentSlide = slides[active];

  return (
    <section
      aria-label="Homepage highlights"
      className="relative overflow-hidden bg-[#071a3d] text-white"
    >
      {/* Unified responsive slider: single set of images (no hidden duplicate lazy images) */}
      <div className="relative aspect-[16/9] w-full bg-[#071a3d] sm:aspect-auto sm:h-[clamp(360px,34vw,560px)]">
        {slides.map((slide, index) => (
          <div
            key={slide.image}
            aria-hidden={active !== index}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out sm:duration-1000 ${
              active === index ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              width={1920}
              height={660}
              loading="eager"
              preload={index === 0}
              sizes="100vw"
              className="absolute inset-0 h-full w-full bg-[#071a3d] object-contain sm:object-cover sm:object-center"
            />
            {slide.title ? (
              <div
                className={`relative mx-auto hidden h-full max-w-[1600px] items-center px-14 pb-6 sm:flex lg:px-16 ${
                  slide.align === "right" ? "justify-end" : "justify-start"
                }`}
              >
                <div className="max-w-xl rounded-xl bg-white/95 p-7 text-[#002c6c] shadow-[0_14px_50px_rgba(15,23,42,.2)] backdrop-blur-sm lg:p-9">
                  {slide.eyebrow ? (
                    <p className="mb-3 text-xs font-black uppercase tracking-[.22em] text-[#00a6df] sm:text-sm">
                      {slide.eyebrow}
                    </p>
                  ) : null}
                  {index === 0 ? (
                    <h1 className="text-3xl font-black leading-tight tracking-[-.03em] lg:text-5xl">
                      {slide.title}
                    </h1>
                  ) : (
                    <h2 className="text-3xl font-black leading-tight tracking-[-.03em] lg:text-5xl">
                      {slide.title}
                    </h2>
                  )}
                  <p className="mt-4 text-base leading-7 text-slate-700 lg:mt-5 lg:text-lg">
                    {slide.description}
                  </p>
                </div>
              </div>
            ) : null}
          </div>
        ))}

        <button
          type="button"
          aria-label="Previous banner"
          onClick={() => goTo(active - 1)}
          className="absolute left-2.5 top-1/2 z-30 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#002c6c] shadow-md transition sm:left-4 sm:h-10 sm:w-10 sm:bg-white sm:shadow-[0_4px_18px_rgba(15,23,42,.28)] sm:hover:scale-110 sm:hover:bg-sky-50"
        >
          <ChevronLeft className="h-[18px] w-[18px] sm:h-[22px] sm:w-[22px]" />
        </button>
        <button
          type="button"
          aria-label="Next banner"
          onClick={() => goTo(active + 1)}
          className="absolute right-2.5 top-1/2 z-30 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#002c6c] shadow-md transition sm:right-4 sm:h-10 sm:w-10 sm:bg-white sm:shadow-[0_4px_18px_rgba(15,23,42,.28)] sm:hover:scale-110 sm:hover:bg-sky-50"
        >
          <ChevronRight className="h-[18px] w-[18px] sm:h-[22px] sm:w-[22px]" />
        </button>

        <div className="absolute bottom-4 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-2 rounded-full bg-white px-2.5 py-2 shadow-[0_4px_18px_rgba(15,23,42,.24)] sm:flex">
          {slides.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              aria-label={`Show banner ${index + 1}`}
              aria-current={active === index ? "true" : undefined}
              onClick={() => goTo(index)}
              className="rounded-full transition-all"
              style={{
                width: active === index ? 28 : 10,
                height: 10,
                backgroundColor: active === index ? "#10bfe8" : "#94a3b8",
              }}
            />
          ))}
        </div>
      </div>

      {/* Mobile text panel & indicators below the uncropped panoramic banner */}
      <div className="bg-[#071a3d] px-5 pb-5 pt-4 sm:hidden">
        {currentSlide.title ? (
          <div className="rounded-xl bg-white p-4 text-[#002c6c] shadow-md">
            {currentSlide.eyebrow ? (
              <p className="mb-1.5 text-[11px] font-black uppercase tracking-[.2em] text-[#00a6df]">
                {currentSlide.eyebrow}
              </p>
            ) : null}
            <p className="text-xl font-black leading-tight tracking-[-.02em]">
              {currentSlide.title}
            </p>
            <p className="mt-2 text-xs leading-5 text-slate-700">
              {currentSlide.description}
            </p>
          </div>
        ) : null}

        <div className="mt-4 flex justify-center">
          <div className="flex items-center gap-2 rounded-full bg-white/95 px-2.5 py-1.5 shadow-sm">
            {slides.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                aria-label={`Show banner ${index + 1}`}
                aria-current={active === index ? "true" : undefined}
                onClick={() => goTo(index)}
                className="rounded-full transition-all"
                style={{
                  width: active === index ? 24 : 8,
                  height: 8,
                  backgroundColor: active === index ? "#10bfe8" : "#94a3b8",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
