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

  // Flip starts at 35% scroll progress, fully flipped at 85%
  const rotateX = useTransform(scrollYProgress, [0.35, 0.85], [0, -90]);
  const scale = useTransform(scrollYProgress, [0.35, 0.85], [1, 0.92]);
  const shadowOpacity = useTransform(scrollYProgress, [0.35, 0.6, 0.85], [0, 0.4, 0]);

  return (
    <div ref={containerRef} className="relative" style={{ height: "160vh" }}>
      <div
        className="sticky top-0 h-screen overflow-hidden"
        style={{
          perspective: "1800px",
          perspectiveOrigin: "center bottom",
        }}
      >
        <motion.div
          style={{
            rotateX,
            scale,
            transformOrigin: "bottom center",
          }}
          className="h-full w-full relative"
        >
          {/* Bottom edge glow during flip */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-20"
            style={{
              opacity: shadowOpacity,
              background:
                "linear-gradient(to top, hsl(var(--primary) / 0.15), transparent)",
            }}
          />
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default HeroFlipWrapper;
