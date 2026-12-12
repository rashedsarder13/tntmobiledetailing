import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";

import logo from "@/assets/brand/logo-sticker.png";
import { FacebookIcon } from "@/components/ui/Icons";
import { Container } from "@/components/ui/Section";
import { business, navLinks, telHref } from "@/content/business";
import { services } from "@/content/services";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-ink-950 pt-20 pb-10">
      <div aria-hidden="true" className="speed-lines pointer-events-none absolute inset-0 opacity-60" />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Image src={logo} alt={`${business.name} logo`} className="h-auto w-44" sizes="176px" />
            <p className="mt-6 max-w-sm leading-relaxed text-steel-400">
              Mobile car detailing in Texarkana, TX. We bring the wash, wax and full detail to your home or workplace, for
              cars, trucks, RVs, campers and boats.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={business.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TNT Mobile Detailing on Facebook"
                className="inline-flex size-11 items-center justify-center border border-white/15 text-chalk transition-colors hover:border-brand hover:bg-brand"
              >
                <FacebookIcon className="size-5" />
              </a>
              <a
                href={business.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Find TNT Mobile Detailing on Google Maps"
                className="inline-flex size-11 items-center justify-center border border-white/15 text-chalk transition-colors hover:border-brand hover:bg-brand"
              >
                <MapPin className="size-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold tracking-[0.2em] text-chalk uppercase">Explore</h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-steel-400 transition-colors hover:text-chalk">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="text-brand-400 transition-colors hover:text-chalk">
                  Book Your Detail
                </a>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold tracking-[0.2em] text-chalk uppercase">Services</h2>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="text-steel-400 transition-colors hover:text-chalk">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold tracking-[0.2em] text-chalk uppercase">Contact</h2>
            <ul className="mt-5 space-y-4 text-steel-400">
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                <a href={telHref} className="font-display text-xl font-bold tracking-wider text-chalk hover:text-brand-400">
                  {business.phone.display}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                <span>
                  {business.hours.map((h) => (
                    <span key={h.label} className="block">
                      {h.label}: {h.display}
                    </span>
                  ))}
                  <span className="block">{business.hoursNote}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                <span>
                  Serving {business.serviceAreas.join(" & ")}
                  <span className="block text-sm text-steel-500">Mobile service. We come to you.</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.07] pt-8 text-sm text-steel-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {business.name}. All rights reserved.
          </p>
          <p>Some photography on this site is illustrative stock imagery.</p>
        </div>
      </Container>
    </footer>
  );
}
