import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from "react";

export interface PaletteColors {
  primary: string;
  accent: string;
  ring: string;
  glowPrimary: string;
  glowAccent: string;
}

export interface Palette {
  name: string;
  emoji: string;
  dark: PaletteColors;
  light: PaletteColors;
}

const palettes: Palette[] = [
  {
    name: "Teal Ocean",
    emoji: "🌊",
    dark: {
      primary: "174 72% 56%",
      accent: "38 92% 60%",
      ring: "174 72% 56%",
      glowPrimary: "174 72% 56%",
      glowAccent: "38 92% 60%",
    },
    light: {
      primary: "174 72% 36%",
      accent: "38 92% 48%",
      ring: "174 72% 36%",
      glowPrimary: "174 72% 36%",
      glowAccent: "38 92% 48%",
    },
  },
  {
    name: "Cyber Purple",
    emoji: "🔮",
    dark: {
      primary: "270 70% 65%",
      accent: "330 85% 62%",
      ring: "270 70% 65%",
      glowPrimary: "270 70% 65%",
      glowAccent: "330 85% 62%",
    },
    light: {
      primary: "270 65% 50%",
      accent: "330 80% 50%",
      ring: "270 65% 50%",
      glowPrimary: "270 65% 50%",
      glowAccent: "330 80% 50%",
    },
  },
  {
    name: "Sunset Blaze",
    emoji: "🌅",
    dark: {
      primary: "25 90% 58%",
      accent: "45 95% 58%",
      ring: "25 90% 58%",
      glowPrimary: "25 90% 58%",
      glowAccent: "45 95% 58%",
    },
    light: {
      primary: "25 85% 45%",
      accent: "45 90% 45%",
      ring: "25 85% 45%",
      glowPrimary: "25 85% 45%",
      glowAccent: "45 90% 45%",
    },
  },
  {
    name: "Forest Glow",
    emoji: "🌿",
    dark: {
      primary: "142 65% 48%",
      accent: "80 75% 55%",
      ring: "142 65% 48%",
      glowPrimary: "142 65% 48%",
      glowAccent: "80 75% 55%",
    },
    light: {
      primary: "142 60% 35%",
      accent: "80 70% 40%",
      ring: "142 60% 35%",
      glowPrimary: "142 60% 35%",
      glowAccent: "80 70% 40%",
    },
  },
  {
    name: "Rose Wave",
    emoji: "🌸",
    dark: {
      primary: "340 72% 60%",
      accent: "185 78% 52%",
      ring: "340 72% 60%",
      glowPrimary: "340 72% 60%",
      glowAccent: "185 78% 52%",
    },
    light: {
      primary: "340 68% 48%",
      accent: "185 72% 38%",
      ring: "340 68% 48%",
      glowPrimary: "340 68% 48%",
      glowAccent: "185 72% 38%",
    },
  },
  {
    name: "Royal Indigo",
    emoji: "👑",
    dark: {
      primary: "240 62% 64%",
      accent: "38 88% 58%",
      ring: "240 62% 64%",
      glowPrimary: "240 62% 64%",
      glowAccent: "38 88% 58%",
    },
    light: {
      primary: "240 58% 48%",
      accent: "38 82% 45%",
      ring: "240 58% 48%",
      glowPrimary: "240 58% 48%",
      glowAccent: "38 82% 45%",
    },
  },
];

interface PaletteContextType {
  currentPalette: Palette;
  paletteIndex: number;
  cyclePalette: () => number; // returns new index
}

const PaletteContext = createContext<PaletteContextType | undefined>(undefined);

export const PaletteProvider = ({ children }: { children: ReactNode }) => {
  const [paletteIndex, setPaletteIndex] = useState(0);

  const applyPalette = useCallback((index: number) => {
    const palette = palettes[index];
    const isLight = document.documentElement.classList.contains("light");
    const colors = isLight ? palette.light : palette.dark;
    const root = document.documentElement;

    root.style.setProperty("--primary", colors.primary);
    root.style.setProperty("--ring", colors.ring);
    root.style.setProperty("--accent", colors.accent);
    root.style.setProperty("--glow-primary", colors.glowPrimary);
    root.style.setProperty("--glow-accent", colors.glowAccent);
  }, []);

  const cyclePalette = useCallback(() => {
    const newIndex = (paletteIndex + 1) % palettes.length;
    setPaletteIndex(newIndex);
    applyPalette(newIndex);
    return newIndex;
  }, [paletteIndex, applyPalette]);

  // Re-apply palette when theme (light/dark) changes via MutationObserver
  useEffect(() => {
    if (paletteIndex === 0) return; // Default palette doesn't need re-application

    const observer = new MutationObserver(() => {
      applyPalette(paletteIndex);
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, [paletteIndex, applyPalette]);

  const currentPalette = palettes[paletteIndex];

  return (
    <PaletteContext.Provider value={{ currentPalette, paletteIndex, cyclePalette }}>
      {children}
    </PaletteContext.Provider>
  );
};

export const usePalette = (): PaletteContextType => {
  const context = useContext(PaletteContext);
  if (!context) {
    throw new Error("usePalette must be used within a PaletteProvider");
  }
  return context;
};

export { palettes };
