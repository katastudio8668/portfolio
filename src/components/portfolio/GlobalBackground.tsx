import { motion } from "framer-motion";
import { useMemo } from "react";

const GlobalBackground = () => {
  // Generate star field
  const stars = useMemo(() => {
    return Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.5 + 0.1,
      duration: 3 + Math.random() * 6,
      delay: Math.random() * 5,
    }));
  }, []);

  // Generate floating orbs that move across the whole page
  const orbs = useMemo(() => [
    { color: "hsl(var(--primary) / 0.08)", size: 600, x: "10%", y: "5%", duration: 40, xRange: 60, yRange: 40 },
    { color: "hsl(var(--accent) / 0.05)", size: 500, x: "80%", y: "15%", duration: 50, xRange: 40, yRange: 50 },
    { color: "hsl(var(--primary) / 0.06)", size: 700, x: "50%", y: "30%", duration: 45, xRange: 50, yRange: 30 },
    { color: "hsl(var(--accent) / 0.04)", size: 400, x: "20%", y: "50%", duration: 55, xRange: 70, yRange: 40 },
    { color: "hsl(var(--primary) / 0.05)", size: 550, x: "70%", y: "65%", duration: 42, xRange: 45, yRange: 35 },
    { color: "hsl(var(--accent) / 0.06)", size: 450, x: "30%", y: "80%", duration: 48, xRange: 55, yRange: 45 },
  ], []);

  return (
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
      {/* Base gradient background */}
      <div className="absolute inset-0 bg-background" />
      
      {/* Subtle radial gradients for depth */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 20% 20%, hsl(var(--primary) / 0.08) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 60%, hsl(var(--accent) / 0.06) 0%, transparent 50%),
            radial-gradient(ellipse 100% 60% at 50% 100%, hsl(var(--primary) / 0.04) 0%, transparent 40%)
          `
        }}
      />

      {/* Floating orbs */}
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-[100px]"
          style={{
            width: orb.size,
            height: orb.size,
            background: orb.color,
            left: orb.x,
            top: orb.y,
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            x: [0, orb.xRange, -orb.xRange / 2, 0],
            y: [0, -orb.yRange, orb.yRange / 2, 0],
            scale: [1, 1.2, 0.8, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Star field */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-foreground"
          style={{
            width: star.size,
            height: star.size,
            left: `${star.x}%`,
            top: `${star.y}%`,
            opacity: star.opacity,
          }}
          animate={{
            opacity: [star.opacity * 0.3, star.opacity, star.opacity * 0.3],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Noise texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
};

export default GlobalBackground;
