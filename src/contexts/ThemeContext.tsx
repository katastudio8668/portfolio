import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

export type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: (buttonRef: React.RefObject<HTMLButtonElement>) => void;
  isTransitioning: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>("dark");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const reducedMotion = useReducedMotion();

  const toggleTheme = useCallback(
    (buttonRef: React.RefObject<HTMLButtonElement>) => {
      if (isTransitioning) return;

      const newTheme = theme === "dark" ? "light" : "dark";
      const button = buttonRef.current;
      if (!button || reducedMotion) {
        setTheme(newTheme);
        document.documentElement.classList.toggle("light", newTheme === "light");
        return;
      }

      const rect = button.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      // Calculate max radius to cover entire viewport
      const maxRadius = Math.hypot(
        Math.max(cx, window.innerWidth - cx),
        Math.max(cy, window.innerHeight - cy)
      );

      // Create overlay
      const overlay = document.createElement("div");
      overlay.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 9999;
        pointer-events: none;
        background: ${
          newTheme === "light"
            ? "hsl(48, 20%, 96%)"
            : "hsl(120, 7%, 5%)"
        };
        clip-path: circle(0px at ${cx}px ${cy}px);
        transition: clip-path 0.7s cubic-bezier(0.4, 0, 0.2, 1);
      `;
      document.body.appendChild(overlay);

      setIsTransitioning(true);

      // Trigger animation
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          overlay.style.clipPath = `circle(${maxRadius}px at ${cx}px ${cy}px)`;
        });
      });

      // Switch theme mid-animation
      setTimeout(() => {
        setTheme(newTheme);
        document.documentElement.classList.toggle("light", newTheme === "light");
      }, 350);

      // Clean up overlay
      setTimeout(() => {
        overlay.style.opacity = "0";
        overlay.style.transition = "opacity 0.3s ease";
        setTimeout(() => {
          overlay.remove();
          setIsTransitioning(false);
        }, 300);
      }, 700);
    },
    [theme, isTransitioning, reducedMotion]
  );

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isTransitioning }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
