import type { StaticImageData } from "next/image";

import fullDetail from "@/assets/photos/svc-full-detail.jpg";
import interior from "@/assets/photos/svc-interior.jpg";
import washWax from "@/assets/photos/svc-wash-wax.jpg";
import pressure from "@/assets/photos/svc-pressure.jpg";
import rockChip from "@/assets/photos/svc-rock-chip.jpg";
import rvBoat from "@/assets/photos/svc-rv-boat.jpg";
import vehCar from "@/assets/photos/veh-car.jpg";
import vehTruck from "@/assets/photos/veh-truck.jpg";
import vehRv from "@/assets/photos/veh-rv.jpg";
import vehBoat from "@/assets/photos/veh-boat.jpg";

export type Service = {
  id: string;
  name: string;
  summary: string;
  points: string[];
  image: StaticImageData;
  imageAlt: string;
};

/**
 * Services drawn from TNT's public listings: wash, wax and full detailing at the
 * customer's location, exterior pressure washing and rock chip repair, for cars,
 * trucks, boats, RVs and campers. No prices are published, so none are shown.
 */
export const services: Service[] = [
  {
    id: "full-detail",
    name: "Full Detail",
    summary:
      "The complete treatment, inside and out. Your vehicle gets a thorough exterior detail and a careful interior clean, all in your driveway or parking spot.",
    points: ["Interior & exterior", "Done at your location"],
    image: fullDetail,
    imageAlt: "Detailer washing a silver sports car covered in foam",
  },
  {
    id: "interior",
    name: "Interior Detailing",
    summary:
      "Seats, carpets, dash and door panels cleaned with care. Leather is cleaned and conditioned so the cabin looks and feels fresh again.",
    points: ["Seats & carpets", "Leather cleaned & conditioned"],
    image: interior,
    imageAlt: "Detailer cleaning the driver's seat of a car interior",
  },
  {
    id: "wash-wax",
    name: "Hand Wash & Wax",
    summary:
      "A careful wash that lifts road grime, bugs and sap, finished with wax for a deeper, glossier shine that keeps your paint looking its best.",
    points: ["Hand wash", "Wax finish"],
    image: washWax,
    imageAlt: "Detailer polishing the paint of a red car",
  },
  {
    id: "pressure-washing",
    name: "Exterior Pressure Washing",
    summary:
      "Power washing for the heavy jobs: caked-on mud, work trucks, trailers and big rigs that need more than a bucket and mitt.",
    points: ["Heavy dirt & mud", "Trucks & trailers"],
    image: pressure,
    imageAlt: "Pressure washing a car in a detailing bay",
  },
  {
    id: "rock-chip-repair",
    name: "Rock Chip Repair",
    summary:
      "Small windshield rock chips repaired on the spot, helping stop them from spreading into a crack that needs a whole new windshield.",
    points: ["Windshield chips", "On-site repair"],
    image: rockChip,
    imageAlt: "Technician working on a car windshield",
  },
  {
    id: "rv-boat-camper",
    name: "RVs, Boats & Campers",
    summary:
      "Big rigs and weekend toys washed, waxed or fully detailed right where they're parked. No hauling them across town to a shop.",
    points: ["RVs & campers", "Boats"],
    image: rvBoat,
    imageAlt: "Motorhome parked beside a lake at dusk",
  },
];

export type VehicleType = {
  name: string;
  blurb: string;
  image: StaticImageData;
  imageAlt: string;
};

export const vehicleTypes: VehicleType[] = [
  { name: "Cars & SUVs", blurb: "Daily drivers to weekend cars", image: vehCar, imageAlt: "Front of a red sports car at night with headlights on" },
  { name: "Pickup Trucks", blurb: "Work trucks and show trucks", image: vehTruck, imageAlt: "White pickup truck parked at night" },
  { name: "RVs & Campers", blurb: "Motorhomes, campers and trailers", image: vehRv, imageAlt: "White motorhome parked on a road" },
  { name: "Boats", blurb: "Washed and detailed on the trailer", image: vehBoat, imageAlt: "Fishing boat on a trailer in front of a house" },
];

/** Options for the booking form. Keep in sync with `services` above. */
export const serviceOptions = [...services.map((s) => s.name), "Not sure yet, I'd like a recommendation"];
export const vehicleOptions = ["Car / Sedan", "SUV / Crossover", "Pickup Truck", "Van", "RV / Camper", "Boat", "Other"];
