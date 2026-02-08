import planet1 from "@/assets/images/planet-1.svg";
import planet2 from "@/assets/images/planet-2.svg";
import planet3 from "@/assets/images/planet-3.svg";
import planet4 from "@/assets/images/planet-4.svg";

export type OrbitPlanet = {
  src: string;
  alt: string;
  sizeClass: string;
  startAngleDeg: number;
  durationSec: number;
  orbitDelaySec: number;
  appearDelaySec: number;
};

export const orbitPlanets: OrbitPlanet[] = [
  {
    src: planet2,
    alt: "Green planet",
    sizeClass: "h-[24px] w-[24px]",
    startAngleDeg: 22,
    durationSec: 140,
    orbitDelaySec: 0.1,
    appearDelaySec: 0.2,
  },
  {
    src: planet3,
    alt: "Orange planet",
    sizeClass: "h-[16px] w-[16px]",
    startAngleDeg: -85,
    durationSec: 140,
    orbitDelaySec: 0.35,
    appearDelaySec: 0.4,
  },
  {
    src: planet1,
    alt: "Cyan planet",
    sizeClass: "h-[22px] w-[22px]",
    startAngleDeg: 210,
    durationSec: 140,
    orbitDelaySec: 0.6,
    appearDelaySec: 0.55,
  },
  {
    src: planet4,
    alt: "Blue planet",
    sizeClass: "h-[14px] w-[14px]",
    startAngleDeg: 140,
    durationSec: 140,
    orbitDelaySec: 0.85,
    appearDelaySec: 0.75,
  },
];