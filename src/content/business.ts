/**
 * Single source of truth for TNT Mobile Detailing business facts.
 *
 * Every value here was gathered from public listings (Facebook page title, Yelp,
 * Yahoo Local, MapQuest and HomeAdvisor search listings, December 2026).
 * Items marked `CONFIRM` should be checked with the owner before launch.
 * Do NOT add prices, reviews, ratings, certifications or guarantees that the
 * business has not published.
 */

export const business = {
  name: "TNT Mobile Detailing",
  legalName: "TNT Mobile Detailing",
  tagline: "Professional car detailing delivered to your location.",

  // CONFIRM: phone listed on Yelp and Yahoo Local for TNT Mobile Detailing, Texarkana TX.
  phone: {
    display: "(903) 691-4647",
    e164: "+19036914647",
  },

  // Mobile service business: no street address is published on the site.
  city: "Texarkana",
  region: "TX",
  regionName: "Texas",
  country: "US",

  // Texarkana, TX (listings) and Nash, TX (Facebook handle and directory listing).
  // CONFIRM the full coverage area with the owner and extend this list.
  serviceAreas: ["Texarkana, TX", "Nash, TX"],

  // CONFIRM: weekday hours as listed on Yelp and Yahoo Local; weekends listed as closed.
  hours: [
    { label: "Monday – Friday", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "16:30", display: "8:00 AM – 4:30 PM" },
  ],
  hoursNote: "Saturday & Sunday: closed",

  links: {
    facebook: "https://www.facebook.com/tntmobiledetailingnashtx/",
    facebookReviews: "https://www.facebook.com/tntmobiledetailingnashtx/reviews",
    messenger: "https://m.me/tntmobiledetailingnashtx",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Tnt+Mobile+Detailing+Texarkana+TX",
    yelp: "https://www.yelp.com/biz/tnt-mobile-detailing-texarkana",
  },

  /**
   * From the business's own listing description: comes to the customer's
   * location, brings its own supplies, and carries its own water and electricity.
   * CONFIRM the water/power claim is still current before launch.
   */
  selfContained: true,
} as const;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const telHref = `tel:${business.phone.e164}`;
export const smsHref = (body?: string) =>
  `sms:${business.phone.e164}${body ? `?&body=${encodeURIComponent(body)}` : ""}`;

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;
