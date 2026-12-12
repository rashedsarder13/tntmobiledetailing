import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";

import mobileImage from "@/assets/photos/mobile-service.jpg";
import { Container } from "@/components/ui/Section";

const steps = [
  { title: "Choose Your Service", text: "Select the detailing service your vehicle needs, or ask us for a recommendation." },
  { title: "Schedule Your Appointment", text: "Contact TNT Mobile Detailing by phone, text or Facebook to arrange a convenient time." },
  { title: "Enjoy the Results", text: "We show up at your location and you get your vehicle back looking clean and refreshed." },
];

export function MobileExperience() {
  return (
    <section aria-labelledby="mobile-title" className="relative overflow-hidden bg-ink-900">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[22rem] sm:min-h-[30rem] lg:order-2 lg:min-h-full" data-reveal="fade">
          <Image
            src={mobileImage}
            alt="Detailer foam-washing a car in a residential driveway"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[40%_center]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent lg:bg-gradient-to-r" />
          <div className="absolute bottom-6 left-5 -skew-x-[10deg] bg-brand px-5 py-3 sm:left-8 lg:right-8 lg:bottom-10 lg:left-auto">
            <p className="skew-x-[10deg] font-display text-lg font-bold tracking-[0.14em] text-white uppercase">Your driveway is our shop</p>
          </div>
        </div>

        <Container className="py-20 sm:py-28 lg:max-w-none lg:py-32 lg:pr-16 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <div data-reveal>
            <p className="eyebrow">The Mobile Experience</p>
            <h2 id="mobile-title" className="display mt-4 text-[2.6rem] text-chalk sm:text-6xl lg:text-[4.25rem]">
              Professional Detailing.
              <span className="block text-brand italic">Wherever You Are.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel-300">
              Skip the hassle of driving to a detailing shop. Enjoy convenient vehicle detailing at your location, while you
              work, relax at home or get on with your day.
            </p>
          </div>

          <ol className="relative mt-12 space-y-9">
            <span aria-hidden="true" className="absolute top-3 bottom-3 left-[1.6rem] w-px bg-gradient-to-b from-brand via-white/15 to-transparent" />
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="relative flex gap-6"
                data-reveal
                style={{ "--reveal-delay": `${i * 110}ms` } as CSSProperties}
              >
                <span className="relative flex size-[3.25rem] shrink-0 -skew-x-[10deg] items-center justify-center bg-ink-950 ring-1 ring-brand/60">
                  <span className="skew-x-[10deg] font-display text-2xl font-extrabold text-brand italic">{i + 1}</span>
                </span>
                <div className="pt-1">
                  <h3 className="font-display text-2xl font-bold tracking-wide text-chalk uppercase">{step.title}</h3>
                  <p className="mt-1.5 max-w-md leading-relaxed text-steel-400">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <a href="#contact" className="btn btn-primary mt-12" data-reveal>
            Book Your Detail <ArrowRight className="size-5" aria-hidden="true" />
          </a>
        </Container>
      </div>
    </section>
  );
}
