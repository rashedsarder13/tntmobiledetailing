import { business, siteUrl } from "@/content/business";
import { services } from "@/content/services";

/** schema.org data for a mobile (service-area) automotive detailing business. */
export function localBusinessJsonLd() {
  const id = `${siteUrl}/#business`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["AutoWash", "AutomotiveBusiness"],
        "@id": id,
        name: business.name,
        description:
          "Mobile car detailing in Texarkana, TX. TNT Mobile Detailing comes to your location to wash, wax or fully detail cars, trucks, boats, RVs and campers.",
        url: siteUrl,
        telephone: business.phone.e164,
        image: `${siteUrl}/opengraph-image.jpg`,
        logo: `${siteUrl}/icon.png`,
        address: {
          "@type": "PostalAddress",
          addressLocality: business.city,
          addressRegion: business.region,
          addressCountry: business.country,
        },
        areaServed: business.serviceAreas.map((area) => ({ "@type": "City", name: area })),
        openingHoursSpecification: business.hours.map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.days,
          opens: h.opens,
          closes: h.closes,
        })),
        sameAs: [business.links.facebook, business.links.yelp],
        hasMap: business.links.googleMaps,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Mobile detailing services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.name,
              description: s.summary,
              serviceType: "Auto detailing",
              areaServed: business.serviceAreas.join(", "),
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: business.name,
        publisher: { "@id": id },
        inLanguage: "en-US",
      },
    ],
  };
}

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
