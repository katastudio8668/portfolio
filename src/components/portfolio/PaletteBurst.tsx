import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  angle: number;
  distance: number;
  duration: number;
}

interface PaletteBurstProps {
  originX: number;
  originY: number;
  colors: string[];
  active: boolean;
  paletteName: string;
  paletteEmoji: string;
  onComplete: () => void;
}

const PaletteBurst = ({
  originX,
  originY,
  colors,
  active,
  paletteName,
  paletteEmoji,
  onComplete,
}: PaletteBurstProps) => {
  if (!active) return null;

  // Generate particles
  const particles: Particle[] = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
    return {
      id: i,
      x: originX,
      y: originY,
      color: colors[i % colors.length],
      size: 4 + Math.random() * 8,
      angle,
      distance: 80 + Math.random() * 160,
      duration: 0.6 + Math.random() * 0.4,
    };
  });

  // Star sparkles
  const sparkles = Array.from({ length: 8 }, (_, i) => {
    const angle = (i / 8) * Math.PI * 2;
    return {
      id: i,
      angle,
      distance: 50 + Math.random() * 100,
      delay: Math.random() * 0.2,
    };
  });

  return (
    <div className="fixed inset-0 z-[9998] pointer-events-none">
      {/* Central flash */}
      <motion.div
        className="absolute rounded-full"
        style={{
          left: originX,
          top: originY,
          x: "-50%",
          y: "-50%",
          background: `radial-gradient(circle, ${colors[0]}, ${colors[1]}, transparent)`,
        }}
        initial={{ width: 0, height: 0, opacity: 0.9 }}
        animate={{ width: 300, height: 300, opacity: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        onAnimationComplete={onComplete}
      />

      {/* Ring wave */}
      <motion.div
        className="absolute rounded-full border-2"
        style={{
          left: originX,
          top: originY,
          x: "-50%",
          y: "-50%",
          borderColor: colors[0],
        }}
        initial={{ width: 20, height: 20, opacity: 0.8 }}
        animate={{ width: 350, height: 350, opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      {/* Particles */}
      {particles.map((p) => {
        const endX = p.x + Math.cos(p.angle) * p.distance;
        const endY = p.y + Math.sin(p.angle) * p.distance;
        return (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              left: 0,
              top: 0,
              boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
            }}
            initial={{ x: p.x, y: p.y, scale: 1, opacity: 1 }}
            animate={{ x: endX, y: endY, scale: 0, opacity: 0 }}
            transition={{
              duration: p.duration,
              ease: "easeOut",
            }}
          />
        );
      })}

      {/* Star sparkles */}
      {sparkles.map((s) => {
        const sx = originX + Math.cos(s.angle) * s.distance;
        const sy = originY + Math.sin(s.angle) * s.distance;
        return (
          <motion.div
            key={`sparkle-${s.id}`}
            className="absolute text-lg"
            style={{ left: 0, top: 0 }}
            initial={{ x: originX, y: originY, scale: 0, opacity: 0, rotate: 0 }}
            animate={{
              x: sx,
              y: sy,
              scale: [0, 1.5, 0],
              opacity: [0, 1, 0],
              rotate: 360,
            }}
            transition={{
              duration: 0.8,
              delay: s.delay,
              ease: "easeOut",
            }}
          >
            ✦
          </motion.div>
        );
      })}

      {/* Palette name toast */}
      <motion.div
        className="absolute"
        style={{
          left: originX,
          top: originY - 80,
          x: "-50%",
        }}
        initial={{ y: 0, opacity: 0, scale: 0.5 }}
        animate={{ y: -40, opacity: [0, 1, 1, 0], scale: 1 }}
        transition={{ duration: 1.2, times: [0, 0.2, 0.7, 1] }}
      >
        <div
          className="px-4 py-2 rounded-full backdrop-blur-xl border text-sm font-semibold whitespace-nowrap"
          style={{
            background: `linear-gradient(135deg, ${colors[0]}22, ${colors[1]}22)`,
            borderColor: `${colors[0]}44`,
            color: colors[0],
          }}
        >
          {paletteEmoji} {paletteName}
        </div>
      </motion.div>
    </div>
  );
};

export default PaletteBurst;
