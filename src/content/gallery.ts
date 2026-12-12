import type { StaticImageData } from "next/image";

import interior from "@/assets/photos/gal-interior.jpg";
import wheel from "@/assets/photos/gal-wheel.jpg";
import exterior from "@/assets/photos/gal-exterior.jpg";
import dash from "@/assets/photos/gal-dash.jpg";
import seat from "@/assets/photos/gal-seat.jpg";
import wheelBrush from "@/assets/photos/gal-wheel-brush.jpg";
import foam from "@/assets/photos/gal-foam.jpg";
import beading from "@/assets/photos/gal-beading.jpg";
import vacuum from "@/assets/photos/gal-vacuum.jpg";
import foamWheel from "@/assets/photos/gal-foam-wheel.jpg";

/**
 * GENUINE before & after pairs from TNT jobs go here.
 *
 * To add one: put both photos in `src/assets/photos/work/`, import them at the
 * top of this file and add an entry. While this list is empty the gallery shows
 * the illustrative photo grid below (clearly labelled) instead of sliders.
 * Only ever add real TNT Mobile Detailing work to this list.
 */
export type BeforeAfter = {
  title: string;
  category: GalleryCategory;
  before: StaticImageData;
  after: StaticImageData;
  beforeAlt: string;
  afterAlt: string;
};

export const beforeAfterPairs: BeforeAfter[] = [];

export type GalleryCategory = "Interior" | "Exterior" | "Wheels & Tires";

export type GalleryPhoto = {
  src: StaticImageData;
  alt: string;
  caption: string;
  category: GalleryCategory;
  /** Layout hint for the mosaic grid. */
  shape: "wide" | "tall" | "square";
};

/**
 * Illustrative stock photography (Pexels license). Not TNT's own jobs.
 * Order matters: on desktop the wide/tall shapes tile a clean 4×4 mosaic.
 */
export const illustrativePhotos: GalleryPhoto[] = [
  { src: interior, alt: "Clean luxury car interior with tan leather seats", caption: "Leather interior", category: "Interior", shape: "wide" },
  { src: exterior, alt: "Black sedan hood and headlight with water beading on the paint", caption: "Fresh-washed finish", category: "Exterior", shape: "tall" },
  { src: wheelBrush, alt: "Detailing brush cleaning a car wheel and tire", caption: "Wheel detail", category: "Wheels & Tires", shape: "square" },
  { src: seat, alt: "Detailer wiping down a car seat", caption: "Seat cleaning", category: "Interior", shape: "square" },
  { src: foam, alt: "Car covered in snow foam during a hand wash", caption: "Foam pre-wash", category: "Exterior", shape: "tall" },
  { src: vacuum, alt: "Vacuum hose cleaning the interior of a white car", caption: "Interior vacuum", category: "Interior", shape: "square" },
  { src: wheel, alt: "Clean alloy wheel and dressed tire", caption: "Clean wheels, dressed tires", category: "Wheels & Tires", shape: "tall" },
  { src: beading, alt: "Close-up of water beading on glossy car paint", caption: "Wax beading", category: "Exterior", shape: "square" },
  { src: foamWheel, alt: "Car wheel covered in foam during a wash", caption: "Wheel wash", category: "Wheels & Tires", shape: "tall" },
  { src: dash, alt: "Clean dark car dashboard and front seats", caption: "Dash & console", category: "Interior", shape: "wide" },
];
