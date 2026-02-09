import { cn } from "@/lib/utils";
import { OrbitRunnerAllInOne } from "./OrbitRunnerAllInOne";
import { orbitPlanets, orbitPlanetsAllInOne } from "./constants";
import { OrbitPlanet } from "./OrbitPlanet";

export const OrbitPlanetsAllInOneRunner = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      <div className={cn(
        "relative -translate-x-1/2 -z-[1]",
        "w-[900px] sm:w-[1100px] lg:w-[1300px]",
        "h-[900px] sm:h-[1100px] lg:h-[1300px]",
        "left-1/2 lg:left-[52%] top-[-260px] sm:top-[-320px] lg:top-[-1080px] ",
        "opacity-40 sm:opacity-55 lg:opacity-65",
      )}>
        <div className="absolute inset-0 rounded-full border border-white/8" />
        <div className="absolute inset-[120px] rounded-full border border-white/6" />
        <div className="absolute inset-[240px] rounded-full border border-white/4" />

        {orbitPlanetsAllInOne.map((planet, index) => (
          <OrbitRunnerAllInOne key={`${planet.src}-${index}`} {...planet} />
        ))}
      </div>
    </div>
  );
};

export const OrbitPlanetsRunner = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-1">
      <div className={cn(
        "relative -z-[1]",
        "w-[900px] sm:w-[1100px] lg:w-[1300px]",
        "h-[900px] sm:h-[1100px] lg:h-[1300px]",
        "left-1/2 lg:left-[52%]",
        "opacity-40 sm:opacity-55 lg:opacity-65",
      )}>
        <div className={cn("relative w-full h-full")}>
          {orbitPlanets.map((planet, index) => (
            <div key={`${planet.src}-${index}`}
              className={cn(planet.orbitClass,
                "absolute z-[5] -translate-x-1/2 -translate-y-1/2"
              )}>
              <div className={cn("relative w-full h-full rounded-full border border-white/8")}>
                <OrbitPlanet {...planet} orbitIndex={index} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

