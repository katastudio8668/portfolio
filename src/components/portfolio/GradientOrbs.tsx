import { motion } from "framer-motion";

interface GradientOrbsProps {
  variant?: "primary" | "accent" | "mixed";
}

const GradientOrbs = ({ variant = "primary" }: GradientOrbsProps) => {
  const orbs = variant === "mixed"
    ? [
        { color: "hsl(var(--primary) / 0.15)", size: 400, x: "10%", y: "20%", duration: 20 },
        { color: "hsl(var(--accent) / 0.1)", size: 300, x: "80%", y: "60%", duration: 25 },
        { color: "hsl(var(--primary) / 0.08)", size: 500, x: "50%", y: "80%", duration: 30 },
      ]
    : variant === "accent"
    ? [
        { color: "hsl(var(--accent) / 0.12)", size: 350, x: "20%", y: "30%", duration: 22 },
        { color: "hsl(var(--accent) / 0.08)", size: 450, x: "70%", y: "70%", duration: 28 },
      ]
    : [
        { color: "hsl(var(--primary) / 0.12)", size: 400, x: "15%", y: "25%", duration: 20 },
        { color: "hsl(var(--primary) / 0.08)", size: 350, x: "75%", y: "65%", duration: 26 },
      ];

  return (
    <div className="absolute inset-0 pointer-events-none" style={{ zIndex: -1 }}>
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            width: orb.size,
            height: orb.size,
            background: orb.color,
            left: orb.x,
            top: orb.y,
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -40, 20, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default GradientOrbs;
