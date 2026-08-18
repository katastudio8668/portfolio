import { motion, useMotionValue, useTransform, PanInfo } from "framer-motion";
import { useState, useEffect, useCallback } from "react";

const STICKER_EMOJIS = [
  "⚛️", "🚀", "💻", "🎨", "⚡", "🔥", "✨", "🎯", "🧩", "🌟",
  "💡", "🎮", "🔧", "📱", "🌐", "🏆", "💎", "🎪", "🦄", "🍀",
];

interface Sticker {
  id: number;
  emoji: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  delay: number;
  speed: number;
}

const FallingSticker = ({ sticker, onLand }: { sticker: Sticker; onLand: (id: number, y: number) => void }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [hasLanded, setHasLanded] = useState(false);
  const [landedPosition, setLandedPosition] = useState<{ x: number; y: number } | null>(null);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    setHasLanded(true);
    setLandedPosition({ x: info.point.x, y: info.point.y });
  };

  if (hasLanded && landedPosition) {
    return (
      <motion.div
        drag
        dragMomentum={false}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={() => setIsDragging(false)}
        whileDrag={{ scale: 1.3, zIndex: 100 }}
        className="fixed select-none cursor-grab active:cursor-grabbing"
        style={{
          fontSize: `${sticker.scale * 28}px`,
          zIndex: 40,
          filter: isDragging ? "drop-shadow(0 8px 20px rgba(0,0,0,0.4))" : "none",
        }}
      >
        {sticker.emoji}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{
        x: sticker.x,
        y: -60,
        rotate: sticker.rotation,
        opacity: 0,
      }}
      animate={{
        y: typeof window !== "undefined" ? window.innerHeight + 100 : 1200,
        rotate: sticker.rotation + (Math.random() > 0.5 ? 360 : -360),
        opacity: [0, 1, 1, 1, 0.8],
      }}
      transition={{
        duration: sticker.speed,
        delay: sticker.delay,
        ease: "linear",
      }}
      onAnimationComplete={() => {
        // Reset: generate a new fall
        onLand(sticker.id, 0);
      }}
      drag
      dragMomentum={false}
      onDragStart={() => {
        setIsDragging(true);
      }}
      onDragEnd={handleDragEnd}
      whileDrag={{ scale: 1.4, zIndex: 100 }}
      className="fixed select-none cursor-grab active:cursor-grabbing pointer-events-auto"
      style={{
        fontSize: `${sticker.scale * 28}px`,
        zIndex: 40,
        filter: isDragging ? "drop-shadow(0 8px 20px rgba(0,0,0,0.4))" : "none",
      }}
    >
      {sticker.emoji}
    </motion.div>
  );
};

const FallingStickers = () => {
  const [stickers, setStickers] = useState<Sticker[]>([]);
  const [isVisible, setIsVisible] = useState(true);

  const createSticker = useCallback((id: number, delay = 0): Sticker => {
    const windowWidth = typeof window !== "undefined" ? window.innerWidth : 1200;
    return {
      id,
      emoji: STICKER_EMOJIS[Math.floor(Math.random() * STICKER_EMOJIS.length)],
      x: Math.random() * (windowWidth - 60),
      y: -60,
      rotation: Math.random() * 360 - 180,
      scale: 0.7 + Math.random() * 0.8,
      delay,
      speed: 8 + Math.random() * 12,
    };
  }, []);

  useEffect(() => {
    // Create initial batch staggered
    const initial: Sticker[] = [];
    for (let i = 0; i < 8; i++) {
      initial.push(createSticker(i, i * 2 + Math.random() * 3));
    }
    setStickers(initial);
  }, [createSticker]);

  const handleLand = useCallback((id: number) => {
    setStickers((prev) =>
      prev.map((s) => (s.id === id ? createSticker(id, Math.random() * 5) : s))
    );
  }, [createSticker]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {/* Toggle button */}
      <motion.button
        onClick={() => setIsVisible(false)}
        className="fixed bottom-4 right-4 z-50 w-10 h-10 rounded-full bg-secondary/80 backdrop-blur-sm border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-all pointer-events-auto"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title="Hide stickers"
      >
        <span className="text-sm">✕</span>
      </motion.button>

      {stickers.map((sticker) => (
        <FallingSticker key={sticker.id} sticker={sticker} onLand={handleLand} />
      ))}
    </div>
  );
};

export default FallingStickers;
