import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import type { CSSProperties } from "react";

import { Container, SectionHeading } from "@/components/ui/Section";
import { business, telHref } from "@/content/business";
import { services } from "@/content/services";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-ink-950 py-24 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="services-title"
            eyebrow="Our Services"
            title={
              <>
                Detailing services,
                <span className="block text-steel-500">delivered to your driveway.</span>
              </>
            }
            intro="Every service is done on-site at your home or workplace in the Texarkana area. Not sure what your vehicle needs? Tell us about it and we'll recommend the right detail."
          />
          <a href={telHref} className="link-arrow shrink-0" data-reveal>
            <Phone className="size-4 text-brand" aria-hidden="true" /> Questions? {business.phone.display}
          </a>
        </div>

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li
              key={s.id}
              data-reveal
              style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as CSSProperties}
              className="group relative flex flex-col overflow-hidden bg-ink-900 ring-1 ring-white/[0.06] transition-[box-shadow] duration-500 hover:ring-brand/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/10 to-transparent" />
                <span
                  aria-hidden="true"
                  className="absolute top-4 left-5 font-display text-6xl font-extrabold text-transparent italic [-webkit-text-stroke:1.5px_rgb(244_244_242/0.7)]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="relative flex flex-1 flex-col px-6 pt-2 pb-7 sm:px-7">
                <span aria-hidden="true" className="mb-4 block h-1 w-10 origin-left -skew-x-[30deg] bg-brand transition-[width] duration-500 group-hover:w-20" />
                <h3 className="font-display text-[1.75rem] leading-tight font-bold tracking-wide text-chalk uppercase">{s.name}</h3>
                <p className="mt-3 leading-relaxed text-steel-400">{s.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.points.map((p) => (
                    <li key={p} className="border border-white/10 px-2.5 py-1 text-xs font-medium tracking-wide text-steel-300 uppercase">
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <a href="#contact" data-service={s.name} className="link-arrow">
                    Request a Quote
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    <span className="sr-only"> for {s.name}</span>
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-steel-500" data-reveal>
          Call, text or send a request below for a quote on your vehicle.
        </p>
      </Container>
    </section>
  );
}
