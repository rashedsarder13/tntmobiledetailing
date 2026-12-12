"use client";

import Image from "next/image";
import { useState } from "react";

import type { GalleryCategory, GalleryPhoto } from "@/content/gallery";

const shapeClass: Record<GalleryPhoto["shape"], string> = {
  wide: "md:col-span-2",
  tall: "md:row-span-2",
  square: "",
};

export function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const categories = ["All", ...Array.from(new Set(photos.map((p) => p.category)))] as ("All" | GalleryCategory)[];
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const shown = filter === "All" ? photos : photos.filter((p) => p.category === filter);

  return (
    <div>
      <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
        {categories.map((c) => {
          const on = c === filter;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(c)}
              className={`relative isolate px-5 py-2.5 font-display text-sm font-bold tracking-[0.16em] uppercase transition-colors before:absolute before:inset-0 before:-z-10 before:-skew-x-[12deg] before:transition-colors ${
                on ? "text-white before:bg-brand" : "text-steel-300 before:bg-ink-800 hover:text-chalk hover:before:bg-ink-700"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <ul className="mt-8 grid auto-rows-[160px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[220px] md:auto-rows-[170px] md:grid-cols-4 lg:auto-rows-[230px] lg:gap-4">
        {shown.map((p) => (
          <li key={p.src.src} className={`group relative overflow-hidden bg-ink-800 ${shapeClass[p.shape]}`}>
            <Image
              src={p.src}
              alt={p.alt}
              fill
              placeholder="blur"
              sizes={p.shape === "wide" ? "(min-width: 768px) 50vw, 50vw" : "(min-width: 768px) 25vw, 50vw"}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
            <p className="absolute right-4 bottom-3 left-4 font-display text-sm font-bold tracking-[0.14em] text-chalk uppercase sm:text-base">
              {p.caption}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
