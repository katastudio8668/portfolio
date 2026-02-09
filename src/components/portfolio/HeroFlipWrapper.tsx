import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, ReactNode } from "react";

interface HeroFlipWrapperProps {
  children: ReactNode;
}

const HeroFlipWrapper = ({ children }: HeroFlipWrapperProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Flip to the left as user scrolls down
  const rotateY = useTransform(scrollYProgress, [0.15, 0.65], [0, 90]);
  const scale = useTransform(scrollYProgress, [0.15, 0.65], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0.4, 0.65], [1, 0]);
  const shadowOpacity = useTransform(scrollYProgress, [0.15, 0.4, 0.65], [0, 0.5, 0]);

  return (
    <div ref={containerRef} className="relative z-20" style={{ height: "100vh", marginBottom: "0px" }}>
      <div
        className="sticky top-0 h-screen overflow-hidden z-20"
        style={{
          perspective: "1200px",
          perspectiveOrigin: "left center",
        }}
      >
        <motion.div
          style={{
            rotateY,
            scale,
            opacity,
            transformOrigin: "left center",
          }}
          className="h-full w-full relative will-change-transform"
        >
          {/* Left edge glow during flip */}
          <motion.div
            className="absolute top-0 left-0 bottom-0 w-40 pointer-events-none z-20"
            style={{
              opacity: shadowOpacity,
              background:
                "linear-gradient(to right, hsl(var(--primary) / 0.25), transparent)",
            }}
          />
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default HeroFlipWrapper;
