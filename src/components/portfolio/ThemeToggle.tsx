import { useRef } from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const ThemeToggle = ({ className = "" }: { className?: string }) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { theme, toggleTheme, isTransitioning } = useTheme();

  return (
    <motion.button
      ref={buttonRef}
      onClick={() => toggleTheme(buttonRef)}
      disabled={isTransitioning}
      className={`relative flex items-center justify-center w-9 h-9 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-300 border border-transparent hover:border-border ${className}`}
      whileTap={{ scale: 0.9 }}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      <motion.div
        initial={false}
        animate={{
          rotate: theme === "dark" ? 0 : 180,
          scale: [1, 0.8, 1],
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      >
        {theme === "dark" ? (
          <Sun size={16} className="text-accent" />
        ) : (
          <Moon size={16} className="text-primary" />
        )}
      </motion.div>
    </motion.button>
  );
};

export default ThemeToggle;
