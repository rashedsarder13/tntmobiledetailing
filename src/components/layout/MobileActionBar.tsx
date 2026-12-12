import { CalendarCheck, Phone } from "lucide-react";

import { business, telHref } from "@/content/business";

/**
 * Conversion helpers:
 * - phones: a sticky bottom bar with Call + Book
 * - tablets/desktop: a floating click-to-call button
 */
export function MobileActionBar() {
  return (
    <>
      <div className="h-16 md:hidden" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/10 bg-ink-950/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
        <a
          href={telHref}
          className="flex h-16 items-center justify-center gap-2 font-display text-base font-bold tracking-[0.12em] text-chalk uppercase active:bg-ink-800"
        >
          <Phone className="size-[1.1rem] text-brand" aria-hidden="true" />
          Call Now
        </a>
        <a
          href="#contact"
          className="flex h-16 items-center justify-center gap-2 bg-brand font-display text-base font-bold tracking-[0.12em] text-white uppercase active:bg-brand-600"
        >
          <CalendarCheck className="size-[1.1rem]" aria-hidden="true" />
          Book Detail
        </a>
      </div>

      <a
        href={telHref}
        aria-label={`Call ${business.name} at ${business.phone.display}`}
        className="group fixed right-6 bottom-6 z-40 hidden items-center gap-0 rounded-full bg-brand p-4 text-white shadow-[0_12px_32px_-8px_rgb(225_38_28/0.75)] transition-[gap,padding,background-color] duration-300 hover:gap-3 hover:bg-brand-600 hover:pr-6 focus-visible:gap-3 focus-visible:pr-6 md:inline-flex"
      >
        <Phone className="size-6 shrink-0" aria-hidden="true" />
        <span className="max-w-0 overflow-hidden font-display text-lg font-bold tracking-wider whitespace-nowrap transition-[max-width] duration-300 group-hover:max-w-48 group-focus-visible:max-w-48">
          {business.phone.display}
        </span>
      </a>
    </>
  );
}
