import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealDirection = "up" | "left" | "right";
type RevealElement = "div" | "article";

interface ProgressiveRevealProps {
  as?: RevealElement;
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: RevealDirection;
  distance?: number;
  duration?: number;
}

export const progressiveRevealMinimumOpacity = 0.84;

const ProgressiveReveal = ({
  as = "div",
  children,
  className,
  delay = 0,
  direction = "up",
  distance = 18,
  duration = 0.58,
}: ProgressiveRevealProps) => {
  const elementRef = useRef<HTMLElement | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const reducedMotion = useReducedMotion();
  const inView = useInView(elementRef, {
    once: true,
    amount: 0.08,
    margin: "0px 0px 120px 0px",
  });

  useEffect(() => {
    setHydrated(true);
  }, []);

  const shouldAnimate = hydrated && inView && !reducedMotion;
  const x = direction === "left" ? [-distance, 0] : direction === "right" ? [distance, 0] : undefined;
  const y = direction === "up" ? [distance, 0] : undefined;
  const animation = shouldAnimate
    ? {
        opacity: [progressiveRevealMinimumOpacity, 1],
        filter: ["blur(2px)", "blur(0px)"],
        ...(x ? { x } : {}),
        ...(y ? { y } : {}),
      }
    : undefined;
  const sharedProps = {
    animate: animation,
    className,
    "data-progressive-reveal": direction,
    "data-reveal-active": shouldAnimate ? "true" : "false",
    initial: false as const,
    transition: {
      delay,
      duration,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  };

  if (as === "article") {
    return (
      <motion.article ref={(node) => { elementRef.current = node; }} {...sharedProps}>
        {children}
      </motion.article>
    );
  }

  return (
    <motion.div ref={(node) => { elementRef.current = node; }} {...sharedProps}>
      {children}
    </motion.div>
  );
};

export default ProgressiveReveal;
