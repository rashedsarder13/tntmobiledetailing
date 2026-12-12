import { ArrowUpRight, Clock, MapPin, MessageSquareText, Phone } from "lucide-react";

import { BookingForm } from "@/components/ui/BookingForm";
import { FacebookIcon } from "@/components/ui/Icons";
import { Container, SectionHeading } from "@/components/ui/Section";
import { business, smsHref, telHref } from "@/content/business";

export function Booking() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative bg-ink-950 py-24 sm:py-32">
      <div aria-hidden="true" className="speed-lines pointer-events-none absolute inset-0" />
      <Container className="relative">
        <SectionHeading
          id="contact-title"
          eyebrow="Book Your Detail"
          title={
            <>
              Ready to give your vehicle
              <span className="block text-brand italic">a fresh look?</span>
            </>
          }
          intro="Get in touch with TNT Mobile Detailing to discuss your vehicle's detailing needs and schedule your service."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8" data-reveal>
            <BookingForm />
          </div>

          <aside className="lg:col-span-4" aria-label="Contact information" data-reveal>
            <div className="relative overflow-hidden bg-brand p-8 text-white">
              <div aria-hidden="true" className="absolute -top-10 -right-12 h-40 w-40 -skew-x-[20deg] bg-white/10" />
              <p className="font-display text-sm font-bold tracking-[0.22em] uppercase opacity-85">Prefer to talk?</p>
              <a href={telHref} className="mt-3 block font-display text-[2.4rem] leading-none font-extrabold tracking-wide italic hover:underline">
                {business.phone.display}
              </a>
              <p className="mt-3 text-white/85">Call or text to book, ask a question or get a quote.</p>
              <div className="mt-6 grid gap-3">
                <a href={telHref} className="btn btn-dark w-full">
                  <Phone className="size-4" aria-hidden="true" /> Call Now
                </a>
                <a href={smsHref()} className="inline-flex items-center justify-center gap-2 py-2 font-display font-bold tracking-[0.12em] uppercase hover:underline">
                  <MessageSquareText className="size-4" aria-hidden="true" /> Send a Text
                </a>
              </div>
            </div>

            <div className="mt-6 space-y-6 bg-ink-900 p-8 ring-1 ring-white/10">
              <a
                href={business.links.messenger}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4"
              >
                <span className="flex size-11 shrink-0 items-center justify-center bg-ink-800 text-chalk transition-colors group-hover:bg-brand">
                  <FacebookIcon className="size-5" />
                </span>
                <span className="flex-1">
                  <span className="block font-display text-lg font-bold tracking-wide text-chalk uppercase">Message on Facebook</span>
                  <span className="block text-sm text-steel-400">Send us a message on Messenger</span>
                </span>
                <ArrowUpRight className="size-5 text-steel-500 group-hover:text-brand-400" aria-hidden="true" />
              </a>
              <div className="flex items-start gap-4 border-t border-white/10 pt-6">
                <span className="flex size-11 shrink-0 items-center justify-center bg-ink-800 text-brand">
                  <Clock className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-lg font-bold tracking-wide text-chalk uppercase">Hours</p>
                  {business.hours.map((h) => (
                    <p key={h.label} className="text-steel-300">
                      {h.label}: {h.display}
                    </p>
                  ))}
                  <p className="text-sm text-steel-500">{business.hoursNote}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 border-t border-white/10 pt-6">
                <span className="flex size-11 shrink-0 items-center justify-center bg-ink-800 text-brand">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-lg font-bold tracking-wide text-chalk uppercase">We come to you</p>
                  <p className="text-steel-300">{business.serviceAreas.join(" · ")}</p>
                  <a href="#service-area" className="text-sm text-steel-400 underline underline-offset-4 hover:text-chalk">
                    See service area
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
