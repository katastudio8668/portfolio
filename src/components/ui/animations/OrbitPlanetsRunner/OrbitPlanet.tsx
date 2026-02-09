import { cn } from "@/lib/utils";
import { OrbitPlanet as TypeOrbitPlanet } from "./constants";
import styles from "./index.module.css"

export type OrbitPlanetProps = TypeOrbitPlanet & {
  orbitIndex: number;
};

export const OrbitPlanet = ({
  src,
  alt,
  orbitClass,
  sizeClass,
  startAngleDeg,
  durationSec,
  orbitIndex,
}: OrbitPlanetProps) => {
  return (
    <div
      className={`pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 w-full h-full`}
    >
      <div
        className="absolute inset-0"
        style={{ transform: `rotate(${startAngleDeg}deg)` }}
      >
        <div
          className={cn("absolute inset-0 will-change-transform", styles.animateRunningOrbit)}
          style={{ animationDuration: `${durationSec}s`, animationDelay: `${orbitIndex * 0.2}s` }}
        >
          <img
            src={src}
            alt={alt}
            className={`absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 ${sizeClass}`}
          />
        </div>
      </div>
    </div>
  );
};
