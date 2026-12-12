import Image from "next/image";
import type { CSSProperties } from "react";

import { Container, SectionHeading } from "@/components/ui/Section";
import { vehicleTypes } from "@/content/services";

export function Vehicles() {
  return (
    <section aria-labelledby="vehicles-title" className="bg-ink-950 py-24 sm:py-32">
      <Container>
        <SectionHeading
          id="vehicles-title"
          eyebrow="What We Detail"
          title={
            <>
              From daily drivers
              <span className="block text-steel-500">to weekend toys.</span>
            </>
          }
          intro="Cars, trucks, RVs, campers and boats are all part of the job. If you're not sure about your vehicle, just ask."
        />

        <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {vehicleTypes.map((v, i) => (
            <li
              key={v.name}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as CSSProperties}
              className="group relative aspect-[3/4] overflow-hidden bg-ink-800 lg:aspect-[3/4.4]"
            >
              <Image
                src={v.image}
                alt={v.imageAlt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <span aria-hidden="true" className="mb-3 block h-1 w-8 origin-left -skew-x-[30deg] bg-brand transition-[width] duration-500 group-hover:w-16" />
                <h3 className="font-display text-xl leading-tight font-bold tracking-wide text-chalk uppercase sm:text-3xl">{v.name}</h3>
                <p className="mt-1 text-sm text-steel-300 sm:text-base">{v.blurb}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
