import { ReactNode } from "react";
import { motion } from "framer-motion";

interface ShinyButtonProps {
  children: ReactNode;
  className?: string;
  as?: "a" | "button";
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
}

const ShinyButton = ({
  children,
  className = "",
  as: Tag = "button",
  ...props
}: ShinyButtonProps) => {
  return (
    <motion.div
      className="relative inline-block group"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      {/* Outer glow on hover */}
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-40 blur-lg transition-opacity duration-500" />

      <Tag
        className={`shiny-button relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-sm overflow-hidden ${className}`}
        {...(props as any)}
      >
        {/* Animated gradient background */}
        <span className="shiny-button-bg absolute inset-0 rounded-xl" />

        {/* Moving shine streak */}
        <span className="absolute inset-0 overflow-hidden rounded-xl">
          <span className="shiny-button-streak absolute inset-0" />
        </span>

        {/* Content */}
        <span className="relative z-10 flex items-center gap-2">
          {children}
        </span>
      </Tag>
    </motion.div>
  );
};

export default ShinyButton;
