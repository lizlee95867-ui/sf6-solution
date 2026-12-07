"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Maximize2, X } from "lucide-react";
import { fieldExperiencePhotos } from "@/data/field-experience";

const FEATURED_COUNT = 7;
const TOTAL_PHOTOS = fieldExperiencePhotos.length;

const fieldPhotos = fieldExperiencePhotos.map((photo) => ({
  id: photo.id,
  src: photo.src,
  alt: photo.alt,
  name: photo.title,
}));

export function FieldExperienceGallery() {
  const [expanded, setExpanded] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = expanded ? fieldPhotos : fieldPhotos.slice(0, FEATURED_COUNT);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % fieldPhotos.length));
      }
      if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + fieldPhotos.length) % fieldPhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? fieldPhotos[lightboxIndex] : null;

  return (
    <section className="bg-[#071b3d] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-cyan-300">
              Field Experience
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Proven in Real Operating Environments
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:items-end">
            <p className="max-w-xl text-sm leading-6 text-blue-100 sm:text-right">
              Field service experience across substations, GIS installations, gas recovery projects and equipment commissioning.
            </p>
            <Link
              href="/support-service"
              className="inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition hover:text-white"
            >
              Explore Support &amp; Service
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* 7 Featured Photos (5x2 on desktop, clean pairs on mobile) -> Expands to all 15 on click */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`View ${photo.name}`}
              className={`group relative overflow-hidden rounded-xl bg-slate-800/80 text-left ring-1 ring-white/10 transition hover:ring-cyan-300/60 ${
                index === 0 ? "col-span-2 row-span-2 aspect-[4/3]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                data-image-name={photo.name}
                width={1000}
                height={750}
                sizes={
                  index === 0
                    ? "(min-width:1024px) 40vw, 100vw"
                    : "(min-width:1024px) 20vw, (min-width:768px) 33vw, 50vw"
                }
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#031b3b]/60 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#031b3b]/80 px-2.5 py-1 text-[11px] font-bold text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                <Maximize2 size={11} />
                View
              </span>
            </button>
          ))}
        </div>

        {/* Expand / Collapse & Full Service Page CTA */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-bold text-[#031b3b] transition hover:bg-cyan-300"
          >
            {expanded ? (
              <>
                Show Featured {FEATURED_COUNT} Projects
                <ChevronUp size={17} />
              </>
            ) : (
              <>
                View All {TOTAL_PHOTOS} Field Projects (+{TOTAL_PHOTOS - FEATURED_COUNT})
                <ChevronDown size={17} />
              </>
            )}
          </button>
          <Link
            href="/support-service"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:border-white/60 hover:bg-white/10"
          >
            Support &amp; Service Center
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.name}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#031b3b]/92 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close photo preview"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          >
            <X size={22} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setLightboxIndex((prev) =>
                prev === null ? 0 : (prev - 1 + fieldPhotos.length) % fieldPhotos.length
              );
            }}
            aria-label="Previous photo"
            className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:left-6"
          >
            <ChevronLeft size={22} />
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#071b3d] p-2 shadow-2xl"
          >
            <Image
              src={activePhoto.src}
              alt={activePhoto.alt}
              data-image-name={activePhoto.name}
              width={1000}
              height={750}
              sizes="90vw"
              className="max-h-[80vh] w-auto rounded-xl object-contain"
            />
            <div className="flex items-center justify-between px-3 py-2 text-xs font-semibold text-blue-100">
              <span>{activePhoto.name}</span>
              <span>
                {activePhoto.id} / {fieldPhotos.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setLightboxIndex((prev) =>
                prev === null ? 0 : (prev + 1) % fieldPhotos.length
              );
            }}
            aria-label="Next photo"
            className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:right-6"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </section>
  );
}
