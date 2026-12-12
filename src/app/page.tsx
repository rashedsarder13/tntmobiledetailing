import { About } from "@/components/sections/About";
import { Booking } from "@/components/sections/Booking";
import { FinalCta } from "@/components/sections/FinalCta";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { MobileExperience } from "@/components/sections/MobileExperience";
import { Reviews } from "@/components/sections/Reviews";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { Services } from "@/components/sections/Services";
import { Vehicles } from "@/components/sections/Vehicles";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Gallery />
      <MobileExperience />
      <Vehicles />
      <Reviews />
      <ServiceArea />
      <Booking />
      <FinalCta />
    </>
  );
}
