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

  // Flip starts at 20% scroll progress, fully flipped at 70%
  const rotateX = useTransform(scrollYProgress, [0.2, 0.7], [0, -90]);
  const scale = useTransform(scrollYProgress, [0.2, 0.7], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0.2, 0.7], [1, 0]);
  const shadowOpacity = useTransform(scrollYProgress, [0.2, 0.45, 0.7], [0, 0.5, 0]);

  return (
    <div ref={containerRef} className="relative" style={{ height: "130vh" }}>
      <div
        className="sticky top-0 h-screen overflow-hidden"
        style={{
          perspective: "1200px",
          perspectiveOrigin: "center bottom",
        }}
      >
        <motion.div
          style={{
            rotateX,
            scale,
            opacity,
            transformOrigin: "bottom center",
          }}
          className="h-full w-full relative will-change-transform"
        >
          {/* Bottom edge glow during flip */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-20"
            style={{
              opacity: shadowOpacity,
              background:
                "linear-gradient(to top, hsl(var(--primary) / 0.25), transparent)",
            }}
          />
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default HeroFlipWrapper;
