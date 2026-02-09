import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const codeLines = [
  { text: "const developer = {", color: "text-primary" },
  { text: '  name: "Tài Trần",', color: "text-accent" },
  { text: '  role: "Senior Web Dev",', color: "text-accent" },
  { text: "  experience: 9,", color: "text-muted-foreground" },
  { text: "  skills: [", color: "text-primary" },
  { text: '    "React", "TypeScript",', color: "text-accent" },
  { text: '    "Next.js", "Node.js",', color: "text-accent" },
  { text: "  ],", color: "text-primary" },
  { text: "  passion: true,", color: "text-muted-foreground" },
  { text: "};", color: "text-primary" },
];

const CodeTerminal = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (isInView) {
      setVisibleLines(0);
      const interval = setInterval(() => {
        setVisibleLines((prev) => {
          if (prev >= codeLines.length) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 150);
      return () => clearInterval(interval);
    } else {
      setVisibleLines(0);
    }
  }, [isInView]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -60, rotate: -3 }}
      animate={isInView ? { opacity: 1, x: 0, rotate: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
      className="relative group"
    >
      <div className="w-full rounded-2xl overflow-hidden border border-glass-border bg-card/80 backdrop-blur-md transition-all duration-500 group-hover:border-primary/30 group-hover:shadow-[0_0_40px_-10px_hsl(var(--primary)/0.3)]">
        {/* Terminal header */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-glass-border bg-muted/30">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-destructive/70" />
            <div className="w-3 h-3 rounded-full bg-accent/70" />
            <div className="w-3 h-3 rounded-full bg-primary/70" />
          </div>
          <span className="text-xs text-muted-foreground font-mono-code ml-2">about.ts</span>
        </div>

        {/* Code content */}
        <div className="p-5 font-mono-code text-sm leading-relaxed min-h-[280px]">
          {codeLines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={i < visibleLines ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
              transition={{ duration: 0.3 }}
              className="flex"
            >
              <span className="text-muted-foreground/40 w-6 text-right mr-4 select-none text-xs">
                {i + 1}
              </span>
              <span className={line.color}>{line.text}</span>
              {i === visibleLines - 1 && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity }}
                  className="inline-block w-[2px] h-[1.1em] bg-primary ml-0.5 self-center"
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Glow effect behind */}
      <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 -z-10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
};

export default CodeTerminal;
