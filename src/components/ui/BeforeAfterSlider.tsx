"use client";

import Image, { type StaticImageData } from "next/image";
import { MoveHorizontal } from "lucide-react";
import { useId, useState } from "react";

type Props = {
  before: StaticImageData;
  after: StaticImageData;
  beforeAlt: string;
  afterAlt: string;
  title: string;
  sizes?: string;
};

/**
 * Accessible before/after comparison. A native range input drives the split, so
 * it works with mouse, touch and keyboard, and screen readers announce the value.
 */
export function BeforeAfterSlider({ before, after, beforeAlt, afterAlt, title, sizes = "(min-width: 1024px) 50vw, 100vw" }: Props) {
  const [pos, setPos] = useState(50);
  const id = useId();

  return (
    <figure className="group relative select-none">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-800">
        <Image src={after} alt={afterAlt} fill placeholder="blur" sizes={sizes} className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={before} alt={beforeAlt} fill placeholder="blur" sizes={sizes} className="object-cover" />
        </div>

        <span className="absolute top-4 left-4 bg-ink-950/85 px-3 py-1.5 font-display text-xs font-bold tracking-[0.2em] text-chalk uppercase">
          Before
        </span>
        <span className="absolute top-4 right-4 bg-brand px-3 py-1.5 font-display text-xs font-bold tracking-[0.2em] text-white uppercase">
          After
        </span>

        {/* Divider + handle */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgb(0_0_0/0.6)]" style={{ left: `${pos}%` }}>
          <span className="absolute top-1/2 left-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-brand text-white shadow-xl transition-transform group-has-[input:focus-visible]:scale-110 group-has-[input:focus-visible]:ring-4 group-has-[input:focus-visible]:ring-brand-400/50">
            <MoveHorizontal className="size-5" />
          </span>
        </div>

        <label htmlFor={id} className="sr-only">
          Drag to compare before and after: {title}
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          step={1}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-valuetext={`${pos}% before`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="mt-4 font-display text-lg font-bold tracking-wide text-chalk uppercase">{title}</figcaption>
    </figure>
  );
}
