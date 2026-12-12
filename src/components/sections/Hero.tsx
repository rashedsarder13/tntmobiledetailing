import Image from "next/image";
import { ArrowRight, MapPin, Plug, Truck } from "lucide-react";
import type { CSSProperties } from "react";

import heroImage from "@/assets/photos/hero.jpg";
import { Container } from "@/components/ui/Section";

const facts = [
  { icon: MapPin, title: "We Come to You", text: "Home, work or wherever it's parked" },
  { icon: Plug, title: "Self-Contained", text: "We bring our own water & power" },
  { icon: Truck, title: "Cars to Campers", text: "Cars, trucks, RVs, boats & more" },
];

const promises = ["Professional Detailing", "Convenient Mobile Service", "Attention to Every Detail"];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <Image
          src={heroImage}
          alt="Glossy red sports car parked on a wet street at night"
          fill
          preload
          fetchPriority="high"
          placeholder="blur"
          sizes="100vw"
          className="hero-zoom object-cover object-[64%_70%] sm:object-[70%_62%]"
        />
      </div>
      {/* Readability overlays */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950/95 via-ink-950/65 to-transparent lg:via-ink-950/45" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/10 to-ink-950/50" />
      <div aria-hidden="true" className="speed-lines absolute inset-0 -z-10" />

      <Container className="flex flex-1 flex-col justify-end pt-32 pb-10 lg:justify-center lg:pt-36 lg:pb-12">
        <div className="max-w-3xl">
          <p className="eyebrow hero-in" style={delay(80)}>
            <span className="hidden sm:inline">Mobile Car Detailing · </span>Texarkana, TX
          </p>
          <h1
            id="hero-title"
            className="display hero-in mt-5 text-[3.6rem] text-chalk sm:text-[5.5rem] lg:text-[7.25rem]"
            style={delay(180)}
          >
            A Cleaner Ride.
            <span className="block text-brand italic">A Better Drive.</span>
          </h1>
          <p className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-steel-300 sm:text-xl" style={delay(320)}>
            Professional mobile auto detailing in Texarkana. We bring the shine, care, and convenience directly to you.
          </p>
          <div className="hero-in mt-9 flex flex-col gap-4 sm:flex-row sm:items-center" style={delay(440)}>
            <a href="#contact" className="btn btn-primary">
              Book Your Detail <ArrowRight className="size-5" aria-hidden="true" />
            </a>
            <a href="#services" className="btn btn-ghost">
              Explore Our Services
            </a>
          </div>
          <ul
            className="hero-in mt-9 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 font-display text-sm font-semibold tracking-[0.18em] text-steel-300 uppercase"
            style={delay(560)}
            aria-label="Our promise"
          >
            {promises.map((p) => (
              <li key={p} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-3.5 w-1 -skew-x-[20deg] bg-brand" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      {/* Fact strip */}
      <div className="hero-in relative border-t border-white/10 bg-ink-950/70 backdrop-blur-sm" style={delay(700)}>
        <Container>
          <ul className="grid divide-white/10 sm:grid-cols-3 sm:divide-x">
            {facts.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-center gap-4 py-5 sm:px-6 sm:first:pl-0">
                <span className="flex size-11 shrink-0 -skew-x-[10deg] items-center justify-center bg-brand/15 text-brand-400">
                  <Icon className="size-5 skew-x-[10deg]" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-lg font-bold tracking-wider text-chalk uppercase">{title}</span>
                  <span className="block text-sm text-steel-400">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
