import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, ReactNode } from "react";

interface HeroFlipWrapperProps {
  children: ReactNode;
  /** Content to show behind the hero as it flips (page 2) */
  behindContent?: ReactNode;
}

const HeroFlipWrapper = ({ children, behindContent }: HeroFlipWrapperProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Page flips upward from the top edge
  const rotateX = useTransform(scrollYProgress, [0, 0.55], [0, -100]);
  const shadowOpacity = useTransform(scrollYProgress, [0, 0.25, 0.55], [0, 0.6, 0]);

  return (
    <div ref={containerRef} className="relative" style={{ height: "200vh" }}>
      {/* Page 2 (behind): sticky, sits behind the hero */}
      <div className="sticky top-0 h-screen z-10 overflow-hidden">
        {behindContent}
      </div>

      {/* Page 1 (hero): sticky, overlays page 2, flips up to reveal */}
      <div
        className="sticky top-0 h-screen z-30 pointer-events-none"
        style={{
          perspective: "1500px",
          perspectiveOrigin: "center top",
          marginTop: "-100vh",
        }}
      >
        <motion.div
          style={{
            rotateX,
            transformOrigin: "top center",
            backfaceVisibility: "hidden",
          }}
          className="h-full w-full relative will-change-transform pointer-events-auto"
        >
          {/* Bottom shadow glow during flip */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none z-20"
            style={{
              opacity: shadowOpacity,
              background:
                "linear-gradient(to top, hsl(var(--primary) / 0.3), transparent)",
            }}
          />
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default HeroFlipWrapper;
