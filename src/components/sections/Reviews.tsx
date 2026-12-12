import { ArrowUpRight, MapPin, MessageSquareQuote, Star } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import { FacebookIcon } from "@/components/ui/Icons";
import { Container, SectionHeading } from "@/components/ui/Section";
import { business } from "@/content/business";
import { reviews } from "@/content/reviews";

const platforms: { name: string; text: string; href: string; cta: string; icon: ReactNode }[] = [
  {
    name: "Facebook",
    text: "Recommendations, photos and updates from TNT customers in the Texarkana area.",
    href: business.links.facebookReviews,
    cta: "Read Facebook reviews",
    icon: <FacebookIcon className="size-6" />,
  },
  {
    name: "Google",
    text: "Find TNT Mobile Detailing on Google Maps and see what local customers say.",
    href: business.links.googleMaps,
    cta: "View on Google",
    icon: <MapPin className="size-6" aria-hidden="true" />,
  },
  {
    name: "Yelp",
    text: "Customer reviews and photos on TNT Mobile Detailing's Yelp page.",
    href: business.links.yelp,
    cta: "Read Yelp reviews",
    icon: <Star className="size-6" aria-hidden="true" />,
  },
];

export function Reviews() {
  const hasReviews = reviews.length > 0;

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-chalk py-24 text-ink-950 sm:py-32">
      <Container>
        <SectionHeading
          id="reviews-title"
          tone="light"
          eyebrow="Customer Reviews"
          title={
            <>
              Hear it from
              <span className="block text-brand italic">our customers.</span>
            </>
          }
          intro={
            hasReviews
              ? "Real feedback from TNT Mobile Detailing customers, in their own words."
              : "We'd rather you hear it straight from the people we've detailed for. Our reviews live on Facebook, Google and Yelp."
          }
        />

        {hasReviews ? (
          <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r, i) => (
              <li
                key={`${r.name}-${i}`}
                data-reveal
                style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as CSSProperties}
                className="flex flex-col bg-white p-8 shadow-[0_20px_50px_-30px_rgb(0_0_0/0.35)] ring-1 ring-ink-950/5"
              >
                {r.rating ? (
                  <p className="flex gap-1 text-brand" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }, (_, s) => (
                      <Star key={s} className={`size-5 ${s < r.rating! ? "fill-current" : "opacity-25"}`} aria-hidden="true" />
                    ))}
                  </p>
                ) : (
                  <MessageSquareQuote className="size-7 text-brand" aria-hidden="true" />
                )}
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-ink-800">&ldquo;{r.text}&rdquo;</blockquote>
                <footer className="mt-6 flex items-center justify-between gap-4 border-t border-ink-950/10 pt-5">
                  <span>
                    <span className="block font-display text-lg font-bold tracking-wide uppercase">{r.name}</span>
                    {r.date ? <span className="text-sm text-ink-600">{r.date}</span> : null}
                  </span>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-ink-600 underline underline-offset-4 hover:text-brand">
                    via {r.source}
                  </a>
                </footer>
              </li>
            ))}
          </ul>
        ) : null}

        <ul className={`${hasReviews ? "mt-10" : "mt-14"} grid gap-5 md:grid-cols-3`}>
          {platforms.map((p, i) => (
            <li key={p.name} data-reveal style={{ "--reveal-delay": `${i * 90}ms` } as CSSProperties}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col bg-ink-950 p-8 text-chalk transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="flex items-center justify-between">
                  <span className="flex size-12 -skew-x-[10deg] items-center justify-center bg-brand text-white">
                    <span className="skew-x-[10deg]">{p.icon}</span>
                  </span>
                  <ArrowUpRight className="size-6 text-steel-500 transition-colors group-hover:text-brand-400" aria-hidden="true" />
                </span>
                <span className="mt-8 block font-display text-3xl font-extrabold tracking-wide uppercase italic">{p.name}</span>
                <span className="mt-2 block flex-1 leading-relaxed text-steel-400">{p.text}</span>
                <span className="link-arrow mt-6 group-hover:text-brand-400">
                  {p.cta}
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-ink-700" data-reveal>
          Had your vehicle detailed by TNT?{" "}
          <a href={business.links.facebookReviews} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink-950 underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">
            Leave us a review on Facebook
          </a>
          . It helps your neighbors find us.
        </p>
      </Container>
    </section>
  );
}
