import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Mail, ChevronRight, Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { usePalette, palettes } from "@/contexts/PaletteContext";
import { useIsMobile } from "@/hooks/use-mobile";
import { useEffect, useState, useRef, useCallback } from "react";
import heroBg from "@/assets/hero-bg.jpg";
import avatar from "@/assets/avatar.png";
import MagneticButton from "./MagneticButton";
import ShinyButton from "./ShinyButton";
import { NebulaBackground } from "@/components/ui/animations/NebulaBackground/NebulaBackground";
import { cn } from "@/lib/utils";
import smokeImg from "@/assets/images/smoke.png";
import starImg from "@/assets/images/background.png";
import PaletteBurst from "./PaletteBurst";

const TypingText = ({
  texts,
  className,
  disableAnimation = false,
}: {
  texts: string[];
  className?: string;
  disableAnimation?: boolean;
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (disableAnimation) {
      setCurrentIndex(0);
      setIsDeleting(false);
      setDisplayed(texts[0] || "");
      return;
    }

    const current = texts[currentIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayed(current.slice(0, displayed.length + 1));
          if (displayed.length === current.length) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setDisplayed(current.slice(0, displayed.length - 1));
          if (displayed.length === 0) {
            setIsDeleting(false);
            setCurrentIndex((prev) => (prev + 1) % texts.length);
          }
        }
      },
      isDeleting ? 40 : 80
    );
    return () => clearTimeout(timeout);
  }, [disableAnimation, displayed, isDeleting, currentIndex, texts]);

  return (
    <span className={className}>
      {displayed}
      {!disableAnimation && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.6, repeat: Infinity }}
          className="inline-block w-[3px] h-[1em] bg-primary ml-1 align-middle"
        />
      )}
    </span>
  );
};

const HeroSection = () => {
  const isMobile = useIsMobile();
  const { t } = useLanguage();
  const { currentPalette, cyclePalette } = usePalette();
  const containerRef = useRef<HTMLElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);
  const [burst, setBurst] = useState<{
    active: boolean;
    x: number;
    y: number;
    colors: string[];
    name: string;
    emoji: string;
  }>({ active: false, x: 0, y: 0, colors: [], name: "", emoji: "" });

  const handleAvatarClick = useCallback(() => {
    if (burst.active) return;
    const newIndex = cyclePalette();
    if (isMobile) return;

    const el = avatarRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    // Get palette colors as CSS hsl strings for particle effects
    const isLight = document.documentElement.classList.contains("light");
    const newPalette = palettes[newIndex];
    const colors = isLight ? newPalette.light : newPalette.dark;

    const colorStrings = [
      `hsl(${colors.primary})`,
      `hsl(${colors.accent})`,
      `hsl(${colors.glowPrimary})`,
      `hsl(${colors.glowAccent})`,
    ];

    setBurst({
      active: true,
      x: cx,
      y: cy,
      colors: colorStrings,
      name: newPalette.name,
      emoji: newPalette.emoji,
    });
  }, [burst.active, cyclePalette, isMobile]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-full min-h-screen flex items-center justify-center overflow-hidden"
    >
      {!isMobile && (
        <>
          <NebulaBackground
            transparent
            width={1920}
            height={1700}
            className={cn(
              "absolute top-0 h-[100vh] inset-0 z-[1] overflow-visible",
              "min-w-[1920px]"
            )}
            thickness={20}
            stars={starImg}
          />
          <NebulaBackground
            transparent
            width={1920}
            height={1200}
            smoke={smokeImg}
            className={cn(
              "absolute -top-[500px] h-screen inset-0 z-[1] overflow-visible",
              "min-w-[1920px] w-[200vw]"
            )}
            thickness={20}
          />
        </>
      )}

      {/* Parallax background */}
      <motion.div className="absolute inset-0 z-[5]" style={{ y: bgY }}>
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-60 scale-110" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/50 to-background" />
      </motion.div>

      {/* Floating particles with variety */}
      {!isMobile &&
        [...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className={` z-20 absolute rounded-full ${i % 3 === 0 ? "bg-primary/50 w-1.5 h-1.5" : i % 3 === 1 ? "bg-accent/40 w-1 h-1" : "bg-primary/30 w-0.5 h-0.5"}`}
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
            animate={{
              y: [0, -(20 + Math.random() * 40), 0],
              x: [0, (Math.random() - 0.5) * 30, 0],
              opacity: [0.1, 0.8, 0.1],
            }}
            transition={{
              duration: 3 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 4,
            }}
          />
        ))}

      {/* Content */}
      <motion.div
        className=" z-20 relative z-20 text-center max-w-4xl mx-auto px-4"
        style={{ y: contentY, opacity }}
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          className="mb-8 inline-block"
        >
          <div className="relative cursor-pointer group" ref={avatarRef} onClick={handleAvatarClick}>
            <motion.div
              className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-2 border-primary/50 glow-primary mx-auto transition-all duration-300 group-hover:border-primary group-active:scale-90"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9, rotate: 15 }}
            >
              <img src={avatar} alt="Tài Trần" className="w-full h-full object-cover" />
            </motion.div>
            {/* Rotating ring */}
            {!isMobile && (
              <motion.div
                className="absolute -inset-3 rounded-full border border-dashed border-primary/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
            )}
            {!isMobile && (
              <motion.div
                className="absolute -inset-6 rounded-full border border-dashed border-accent/20"
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />
            )}
            {/* Hint tooltip */}
            <motion.div
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <span className="text-[10px] text-muted-foreground font-mono-code whitespace-nowrap bg-background/80 px-2 py-0.5 rounded-full border border-glass-border/30">
                🎨 click me
              </span>
            </motion.div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-muted-foreground text-lg mb-4 font-mono-code"
        >
          {t("hero.greeting")}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.7, type: "spring" }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 text-gradient-primary"
        >
          {t("hero.name")}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-xl md:text-3xl font-semibold text-foreground mb-2"
        >
          <TypingText
            texts={["Senior Web Developer", "Frontend Engineer", "Full-stack Developer", "UI/UX Enthusiast"]}
            className="text-gradient-accent"
            disableAnimation={isMobile}
          />
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {t("hero.subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1.0, duration: 0.5 }}
          className="mb-8 max-w-3xl mx-auto rounded-2xl border border-primary/40 bg-background/55 px-4 py-4 md:px-6 backdrop-blur-md shadow-[0_0_35px_hsl(var(--primary)/0.2)]"
        >
          <p className="text-sm md:text-base text-foreground/95 leading-relaxed">
            {t("hero.vibe.pitch")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <ShinyButton
            as="a"
            href="#projects"
            className="text-primary-foreground"
          >
            <Sparkles size={16} />
            {t("hero.cta.projects")}
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </ShinyButton>
          <MagneticButton
            as="a"
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-glass-border bg-glass/40 backdrop-blur-sm text-foreground font-semibold text-sm hover:border-primary/40 transition-all"
          >
            <Mail size={18} />
            {t("hero.cta.contact")}
          </MagneticButton>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="mt-16 flex justify-center gap-8 md:gap-16"
        >
          {[
            { value: "9+", labelKey: "hero.stat.years" },
            { value: "15+", labelKey: "hero.stat.projects" },
            { value: "400+", labelKey: "hero.stat.team" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="text-center"
              whileHover={{ scale: 1.1 }}
            >
              <div className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{t(stat.labelKey)}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.button
        className="z-20 absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
        animate={isMobile ? undefined : { y: [0, 12, 0] }}
        transition={isMobile ? undefined : { duration: 2, repeat: Infinity, ease: "easeInOut" }}
        onClick={() => {
          const aboutSection = document.getElementById("projects");
          if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: isMobile ? "auto" : "smooth", block: "start" });
          }
        }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-muted-foreground font-mono-code tracking-widest uppercase">
            Scroll
          </span>
          <ArrowDown size={20} className="text-primary" />
        </div>
      </motion.button>
      {/* Palette burst effect */}
      <PaletteBurst
        originX={burst.x}
        originY={burst.y}
        colors={burst.colors}
        active={burst.active}
        paletteName={burst.name}
        paletteEmoji={burst.emoji}
        onComplete={() => setBurst((prev) => ({ ...prev, active: false }))}
      />
    </section>
  );
};

export default HeroSection;
