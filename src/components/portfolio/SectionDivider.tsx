import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface SectionDividerProps {
  variant?: "glow" | "wave" | "fade";
}

const SectionDivider = ({ variant = "glow" }: SectionDividerProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "0px" });

  if (variant === "wave") {
    return (
      <div ref={ref} className="relative h-24 -my-12 z-10 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        </motion.div>
      </div>
    );
  }

  if (variant === "fade") {
    return (
      <div ref={ref} className="relative h-32 -my-16 z-10 pointer-events-none">
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.03] to-transparent"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1.5 }}
        />
      </div>
    );
  }

  return (
    <div ref={ref} className="relative h-20 -my-10 z-10 pointer-events-none">
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full blur-[60px]"
        style={{ background: "hsl(var(--primary) / 0.08)" }}
        initial={{ scale: 0, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
      <motion.div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px"
        style={{
          background: "linear-gradient(90deg, transparent 0%, hsl(var(--primary) / 0.15) 30%, hsl(var(--primary) / 0.25) 50%, hsl(var(--primary) / 0.15) 70%, transparent 100%)"
        }}
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
    </div>
  );
};

export default SectionDivider;
