import { cn } from "@/lib/utils";
import { OrbitPlanet } from "./constants";
import styles from "./index.module.css"

export const OrbitRunnerAllInOne = ({
  src,
  alt,
  sizeClass,
  startAngleDeg,
  durationSec,
  orbitDelaySec,
  appearDelaySec,
}: OrbitPlanet) => {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0" style={{ transform: `rotate(${startAngleDeg}deg)` }}>
        <div
          className={cn(styles.animateIntroOrbit, "absolute inset-0 will-change-transform")}
          style={{ animationDuration: `${durationSec}s`, animationDelay: `${orbitDelaySec}s` }}
        >
          <img
            src={src}
            alt={alt}
            className={cn(`absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2`, sizeClass, styles.animateIntroPlanetAppear)}
            style={{ animationDelay: `${appearDelaySec}s` }}
          />
        </div>
      </div>
    </div>
  );
};

// USING THIS COMPONENT
// {orbitPlanets.map((planet, index) => (
//           <OrbitRunnerAllInOne key={`${planet.src}-${index}`} {...planet} />
//         ))}