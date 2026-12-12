import { ArrowUpRight, Info } from "lucide-react";

import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { GalleryGrid } from "@/components/ui/GalleryGrid";
import { FacebookIcon } from "@/components/ui/Icons";
import { Container, SectionHeading } from "@/components/ui/Section";
import { business } from "@/content/business";
import { beforeAfterPairs, illustrativePhotos } from "@/content/gallery";

export function Gallery() {
  const hasRealWork = beforeAfterPairs.length > 0;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative bg-ink-950 py-24 sm:py-32">
      <div aria-hidden="true" className="speed-lines pointer-events-none absolute inset-0" />
      <Container className="relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="gallery-title"
            eyebrow={hasRealWork ? "Before & After" : "Gallery"}
            title={
              <>
                The difference
                <span className="block text-brand italic">is in the detail.</span>
              </>
            }
            intro={
              hasRealWork
                ? "Real results from TNT Mobile Detailing jobs. Drag the slider to compare."
                : "Interior deep cleans, glossy exteriors and wheels that look new again. This is the kind of finish we work toward on every vehicle."
            }
          />
          <a
            href={business.links.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost shrink-0"
            data-reveal
          >
            <FacebookIcon className="size-4" /> See Our Latest Work
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        {hasRealWork ? (
          <ul className="mt-14 grid gap-10 md:grid-cols-2">
            {beforeAfterPairs.map((pair) => (
              <li key={pair.title} data-reveal>
                <BeforeAfterSlider {...pair} />
              </li>
            ))}
          </ul>
        ) : null}

        <div className={hasRealWork ? "mt-20" : "mt-14"} data-reveal="fade">
          <GalleryGrid photos={illustrativePhotos} />
          <p className="mt-6 flex items-start gap-2 text-sm text-steel-500">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>
              Photos in this grid are illustrative stock photography of professional detailing. For real before &amp; after
              photos from TNT Mobile Detailing jobs, visit our{" "}
              <a href={business.links.facebook} target="_blank" rel="noopener noreferrer" className="text-steel-300 underline underline-offset-4 hover:text-chalk">
                Facebook page
              </a>
              .
            </span>
          </p>
        </div>
      </Container>
    </section>
  );
}
