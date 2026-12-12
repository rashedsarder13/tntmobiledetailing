import { Clock, MapPin, Navigation, Phone } from "lucide-react";

import { Container } from "@/components/ui/Section";
import { business, telHref } from "@/content/business";

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(`${business.city}, ${business.region}`)}&z=11&output=embed`;

export function ServiceArea() {
  return (
    <section id="service-area" aria-labelledby="area-title" className="relative overflow-hidden bg-ink-900 py-24 sm:py-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow">Service Area</p>
            <h2 id="area-title" className="display mt-4 text-[2.6rem] text-chalk sm:text-6xl lg:text-[4.25rem]">
              Proudly serving
              <span className="block text-brand italic">Texarkana, TX.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-steel-300">
              TNT Mobile Detailing brings mobile car detailing to customers in Texarkana and Nash, Texas. Outside those areas?
              Give us a call. We&apos;ll let you know if we can reach your location.
            </p>

            <ul className="mt-8 flex flex-wrap gap-3" aria-label="Confirmed service areas">
              {business.serviceAreas.map((area) => (
                <li key={area} className="flex items-center gap-2 border border-white/15 bg-ink-850 px-4 py-2.5 font-display text-lg font-semibold tracking-wider text-chalk uppercase">
                  <MapPin className="size-4 text-brand" aria-hidden="true" />
                  {area}
                </li>
              ))}
            </ul>

            <dl className="mt-10 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
              <div>
                <dt className="flex items-center gap-2 font-display text-sm font-bold tracking-[0.2em] text-steel-400 uppercase">
                  <Clock className="size-4 text-brand" aria-hidden="true" /> Hours
                </dt>
                {business.hours.map((h) => (
                  <dd key={h.label} className="mt-2 text-chalk">
                    {h.label}
                    <span className="block text-steel-300">{h.display}</span>
                  </dd>
                ))}
                <dd className="mt-1 text-sm text-steel-500">{business.hoursNote}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 font-display text-sm font-bold tracking-[0.2em] text-steel-400 uppercase">
                  <Phone className="size-4 text-brand" aria-hidden="true" /> Availability
                </dt>
                <dd className="mt-2">
                  <a href={telHref} className="font-display text-2xl font-bold tracking-wider text-chalk hover:text-brand-400">
                    {business.phone.display}
                  </a>
                  <span className="block text-sm text-steel-400">Call to confirm we cover your address</span>
                </dd>
              </div>
            </dl>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href={telHref} className="btn btn-primary">
                <Phone className="size-4" aria-hidden="true" /> Check Availability
              </a>
              <a href={business.links.googleMaps} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <Navigation className="size-4" aria-hidden="true" /> Google Maps
              </a>
            </div>
          </div>

          <div className="relative lg:col-span-7" data-reveal="fade">
            <div aria-hidden="true" className="absolute -right-4 -bottom-4 h-1/2 w-1/2 -skew-x-[6deg] bg-brand/80" />
            <div className="relative aspect-[4/3] overflow-hidden bg-ink-800 ring-1 ring-white/10 lg:aspect-[5/4]">
              <iframe
                title="Map of Texarkana, TX, the TNT Mobile Detailing service area"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0 [filter:grayscale(1)_invert(0.92)_contrast(0.88)_brightness(0.95)]"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
