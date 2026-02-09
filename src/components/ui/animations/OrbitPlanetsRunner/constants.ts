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
  orbitDelaySec?: number;
  appearDelaySec?: number;
  orbitClass?: string;
};

export const ORBIT_DURATION = {
  outer: 240,
  middle: 240,
  inner: 240,
} as const;

export const orbitPlanets: OrbitPlanet[] = [
  {
    // Figma node 5898:667 on the outer ring
    src: planet3,
    alt: "Outer orbit planet",
    orbitClass: "w-[80%] h-[80%]",
    sizeClass: "w-[9px] h-[9px] sm:w-[20px] sm:h-[20px]",
    startAngleDeg: -42,
    durationSec: ORBIT_DURATION.outer,
  },
  {
    // Figma node 5898:664 on the middle ring
    src: planet2,
    alt: "Middle orbit planet",
    orbitClass: "w-[52%] h-[52%]",
    sizeClass: "w-[14px] h-[14px] sm:w-[30px] sm:h-[30px]",
    startAngleDeg: 82,
    durationSec: ORBIT_DURATION.middle,
  },
  {
    // Figma node 5898:665 on the inner ring
    src: planet1,
    alt: "Inner orbit planet",
    orbitClass: "w-[120px] h-[120px] lg:w-[226px] lg:h-[226px] max-w-[30vw] max-h-[30vw]",
    sizeClass: "w-[14px] h-[14px] sm:w-[30px] sm:h-[30px]",
    startAngleDeg: -165,
    durationSec: ORBIT_DURATION.inner,
  },
  {
    // Figma node 5898:666 mapped to the outer ring
    src: planet4,
    alt: "Far outer orbit planet",
    orbitClass: "w-[80%] h-[80%]",
    sizeClass: "w-[8px] h-[8px] sm:w-[15px] sm:h-[15px]",
    startAngleDeg: -119,
    durationSec: ORBIT_DURATION.outer,
  },
];

export const orbitPlanetsAllInOne: OrbitPlanet[] = [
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