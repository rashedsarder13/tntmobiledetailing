import Image from "next/image";
import { CalendarCheck, Handshake, MapPin, Plug, Sparkles, Truck } from "lucide-react";
import type { CSSProperties } from "react";

import aboutImage from "@/assets/photos/about.jpg";
import { Container } from "@/components/ui/Section";

const reasons = [
  { icon: MapPin, title: "We Come to You", text: "Home, office or job site. Your vehicle gets detailed right where it's already parked." },
  { icon: Plug, title: "Fully Self-Contained", text: "We bring our own water, power and supplies, so you don't need to provide a hose or an outlet." },
  { icon: Sparkles, title: "Attention to Detail", text: "Careful, hands-on work on every surface, inside and out, from the wheels to the seat seams." },
  { icon: Truck, title: "Cars to Campers", text: "Cars, SUVs, pickups, RVs, campers and boats, all handled with one call." },
  { icon: CalendarCheck, title: "Easy Booking", text: "Call, text or message us on Facebook to set up a time that works for you." },
  { icon: Handshake, title: "Customer-Focused", text: "Tell us what matters most about your vehicle and we'll make it the priority." },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-chalk py-24 text-ink-950 sm:py-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative" data-reveal="fade">
            <div aria-hidden="true" className="absolute -top-5 -left-5 h-2/3 w-2/3 -skew-x-[6deg] bg-brand sm:-top-6 sm:-left-6" />
            <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src={aboutImage}
                alt="Detailer spraying cleaner onto a car tire in a dark garage"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover object-[35%_center]"
              />
            </div>
            <div className="absolute right-0 -bottom-6 bg-ink-950 px-6 py-5 text-chalk shadow-2xl sm:-right-6">
              <p className="font-display text-3xl leading-none font-extrabold uppercase italic">
                Texarkana<span className="text-brand">,</span> TX
              </p>
              <p className="mt-1 font-display text-xs font-semibold tracking-[0.28em] text-steel-400 uppercase">Local mobile detailing</p>
            </div>
          </div>

          <div data-reveal>
            <p className="eyebrow !text-brand-600">About TNT</p>
            <h2 id="about-title" className="display mt-4 text-[2.6rem] sm:text-6xl lg:text-[4.25rem]">
              Detailing that
              <span className="block text-brand italic">comes to you.</span>
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-700">
              <p>
                TNT Mobile Detailing is a mobile auto detailing business serving Texarkana, Texas. Instead of driving to a shop
                and waiting around, you stay put. We come to your home or workplace and get to work.
              </p>
              <p>
                We bring our own supplies, water and electricity, so all we need is a spot to park. From daily drivers and
                pickups to RVs, campers and boats, we&apos;ll wash, wax or fully detail it right there.
              </p>
            </div>
            <a href="#contact" className="btn btn-dark mt-9">
              Schedule Your Detail
            </a>
          </div>
        </div>

        <div className="mt-24 sm:mt-28">
          <h3 className="font-display text-sm font-bold tracking-[0.24em] text-ink-700 uppercase" data-reveal>
            Why choose TNT Mobile Detailing
          </h3>
          <ul className="mt-8 grid gap-px overflow-hidden bg-ink-950/10 ring-1 ring-ink-950/10 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                data-reveal
                style={{ "--reveal-delay": `${(i % 3) * 80}ms` } as CSSProperties}
                className="group bg-chalk p-8 transition-colors duration-300 hover:bg-white sm:p-10"
              >
                <span className="flex size-12 -skew-x-[10deg] items-center justify-center bg-ink-950 text-chalk transition-colors duration-300 group-hover:bg-brand">
                  <Icon className="size-6 skew-x-[10deg]" aria-hidden="true" />
                </span>
                <h4 className="mt-6 font-display text-2xl font-bold tracking-wide uppercase">{title}</h4>
                <p className="mt-2 leading-relaxed text-ink-700">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
