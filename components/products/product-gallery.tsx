"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: string[];
  model: string;
  name: string;
}

export function ProductGallery({ images, model, name }: ProductGalleryProps) {
  const uniqueImages = Array.from(new Set(images));
  const [activeIndex, setActiveIndex] = useState(0);
  const current = uniqueImages[activeIndex] ?? uniqueImages[0];

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 bg-white p-6 shadow-2xl">
        <Image
          src={current}
          alt={`${model} ${name}`}
          fill
          priority
          className="object-contain p-4"
          sizes="(min-width: 1024px) 46vw, 100vw"
        />
      </div>

      {uniqueImages.length > 1 && (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {uniqueImages.map((img, idx) => (
            <button
              key={img}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "relative aspect-[4/3] overflow-hidden rounded-xl border bg-white p-2 transition",
                idx === activeIndex
                  ? "border-sky-400 ring-2 ring-sky-400/50"
                  : "border-white/15 opacity-75 hover:opacity-100"
              )}
              aria-label={`View ${model} image ${idx + 1}`}
            >
              <Image
                src={img}
                alt={`${model} view ${idx + 1}`}
                fill
                className="object-contain p-1.5"
                sizes="120px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
