import { cn } from "@/lib/utils";
import { NebulaBackground } from "./NebulaBackground";
import smokeImg from "@/assets/images/smoke.png";
import starImg from "@/assets/images/stars.png";

const NebulaBackgroundSample = () => {
  const nebulaBaseClassName = cn(
    "absolute top-0 h-[1200px] inset-0 z-[1] overflow-visible",
    "min-w-[1920px]"
  );

  return (
    <NebulaBackground
      transparent
      width={1920}
      height={1200}
      smoke={smokeImg}
      className={cn(nebulaBaseClassName, "w-[200vw]")}
      thickness={20}
      stars={starImg}
    />
  );
};

export default NebulaBackgroundSample;
