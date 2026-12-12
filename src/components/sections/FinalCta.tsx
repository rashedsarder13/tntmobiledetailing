import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";

import ctaImage from "@/assets/photos/final-cta.jpg";
import { Container } from "@/components/ui/Section";
import { business, telHref } from "@/content/business";

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-title" className="relative isolate overflow-hidden py-28 sm:py-40">
      <Image
        src={ctaImage}
        alt=""
        fill
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover object-[60%_center]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40" />
      <div aria-hidden="true" className="absolute inset-y-0 left-0 -z-10 hidden w-3 bg-brand lg:block" />

      <Container>
        <div className="max-w-3xl" data-reveal>
          <p className="eyebrow">Mobile Detailing · Texarkana</p>
          <h2 id="final-cta-title" className="display mt-5 text-[3rem] text-chalk sm:text-7xl lg:text-[5.5rem]">
            Your Vehicle
            <span className="block text-brand italic">Deserves the Detail.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel-300 sm:text-xl">
            Give your vehicle the care it deserves with convenient mobile detailing from TNT Mobile Detailing.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="#contact" className="btn btn-primary">
              Get Started Today <ArrowRight className="size-5" aria-hidden="true" />
            </a>
            <a href={telHref} className="btn btn-ghost">
              <Phone className="size-4" aria-hidden="true" /> {business.phone.display}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
