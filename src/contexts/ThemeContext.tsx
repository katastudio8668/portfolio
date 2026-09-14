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

      const washColor =
        newTheme === "light"
          ? "rgba(250, 250, 244, 0.13)"
          : "rgba(4, 8, 5, 0.15)";
      const haloColor =
        newTheme === "light"
          ? "rgba(148, 242, 53, 0.05)"
          : "rgba(148, 242, 53, 0.04)";

      const overlay = document.createElement("div");
      overlay.dataset.themeWash = newTheme;
      overlay.setAttribute("aria-hidden", "true");
      overlay.className = "theme-wash";
      overlay.style.setProperty("--theme-origin-x", `${cx}px`);
      overlay.style.setProperty("--theme-origin-y", `${cy}px`);
      overlay.style.setProperty("--theme-radius", `${maxRadius}px`);
      overlay.style.setProperty("--theme-wash-color", washColor);
      overlay.style.setProperty("--theme-halo-color", haloColor);
      document.documentElement.classList.add("theme-transitioning");
      document.body.appendChild(overlay);

      setIsTransitioning(true);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          overlay.classList.add("is-active");
        });
      });

      setTimeout(() => {
        setTheme(newTheme);
        document.documentElement.classList.toggle("light", newTheme === "light");
      }, 260);

      setTimeout(() => {
        overlay.classList.add("is-fading");
      }, 520);

      setTimeout(() => {
        overlay.remove();
        document.documentElement.classList.remove("theme-transitioning");
        setIsTransitioning(false);
      }, 760);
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
