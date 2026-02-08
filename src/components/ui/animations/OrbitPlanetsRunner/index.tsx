import { cn } from "@/lib/utils";
import { OrbitRunner } from "./OrbitRunner";
import { orbitPlanets } from "./constants";

const OrbitPlanetsRunner = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      <div className={cn(
        "relative absolute -translate-x-1/2 ",
        "w-[900px] sm:w-[1100px] lg:w-[1300px]",
        "h-[900px] sm:h-[1100px] lg:h-[1300px]",
        "left-1/2 lg:left-[52%] top-[-260px] sm:top-[-320px] lg:top-[-1080px] ",
        "opacity-40 sm:opacity-55 lg:opacity-65",
      )}>
        <div className="absolute inset-0 rounded-full border border-white/8" />
        <div className="absolute inset-[120px] rounded-full border border-white/6" />
        <div className="absolute inset-[240px] rounded-full border border-white/4" />

        {orbitPlanets.map((planet, index) => (
          <OrbitRunner key={`${planet.src}-${index}`} {...planet} />
        ))}
      </div>
    </div>
  );
};

export default OrbitPlanetsRunner;
