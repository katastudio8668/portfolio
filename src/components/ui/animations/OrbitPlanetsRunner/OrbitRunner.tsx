import { OrbitPlanet } from "./constants";

export const OrbitRunner = ({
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
          className="absolute inset-0 animate-intro-orbit will-change-transform"
          style={{ animationDuration: `${durationSec}s`, animationDelay: `${orbitDelaySec}s` }}
        >
          <img
            src={src}
            alt={alt}
            className={`absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 ${sizeClass} animate-intro-planet-appear`}
            style={{ animationDelay: `${appearDelaySec}s` }}
          />
        </div>
      </div>
    </div>
  );
};

// USING THIS COMPONENT
// {orbitPlanets.map((planet, index) => (
//           <OrbitRunner key={`${planet.src}-${index}`} {...planet} />
//         ))}