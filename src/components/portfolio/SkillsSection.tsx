import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import TechMarquee from "./TechMarquee";

const skillCategories = [
  {
    titleKey: "skills.frontend",
    icon: "⚛️",
    skills: ["React + Vite", "Next.js (App Router, SSR/SSG/ISR, RSC)", "TypeScript", "HTML5 / CSS3"],
  },
  {
    titleKey: "skills.architecture",
    icon: "🏗️",
    skills: ["Atomic + Layered + Modular design", "Monorepo (PNPM/Turbo)", "Reusable UI libraries", "Micro-frontend"],
  },
  {
    titleKey: "skills.performance",
    icon: "⚡",
    skills: ["Lighthouse & Web Vitals", "Virtualization", "React Profiler", "Code Splitting & Lazy Loading"],
  },
  {
    titleKey: "skills.state",
    icon: "🔄",
    skills: ["Redux / Redux Saga", "Mobx", "TanStack Query", "Zustand"],
  },
  {
    titleKey: "skills.design",
    icon: "🎨",
    skills: ["Tailwind CSS", "shadcn/ui", "Ant Design", "MUI / Mantine"],
  },
  {
    titleKey: "skills.backend",
    icon: "🗄️",
    skills: ["NestJS / Node.js", "PostgreSQL / MongoDB", "REST / GraphQL", "Docker / Microservices"],
  },
  {
    titleKey: "skills.realtime",
    icon: "📊",
    skills: ["WebSocket / SSE", "Recharts", "Web3 / Blockchain", "Cheerio Crawler"],
  },
  {
    titleKey: "skills.devops",
    icon: "🚀",
    skills: ["GitHub / GitLab CI/CD", "Docker", "Vercel / Google Cloud", "Koyeb"],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, type: "spring" as const, stiffness: 100 },
  },
};

const skillItemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.3 + i * 0.05, duration: 0.3 },
  }),
};

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });
  const { t } = useLanguage();

  return (
    <section id="skills" className="section-padding relative" ref={ref}>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gradient-primary">
            {t("skills.title")}
          </h2>
          <motion.div
            className="w-20 h-1 bg-primary mx-auto rounded-full"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </motion.div>

        <TechMarquee />
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.titleKey}
              variants={cardVariants}
              whileHover={{
                y: -8,
                transition: { duration: 0.3 },
              }}
              className="glass-card-hover p-6 group relative overflow-hidden"
            >
              {/* Hover glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl">{category.icon}</span>
                  <h3 className="text-sm font-semibold text-primary uppercase tracking-wider font-mono-code">
                    {t(category.titleKey)}
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.li
                      key={skill}
                      className="text-sm text-muted-foreground group-hover:text-foreground transition-colors flex items-start gap-2"
                      variants={skillItemVariants}
                      custom={skillIndex}
                    >
                      <motion.span
                        className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-1.5 shrink-0"
                        whileHover={{ scale: 2, backgroundColor: "hsl(var(--primary))" }}
                      />
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
