import { motion } from "framer-motion";
import { Braces, ChartNoAxesCombined, DatabaseZap, GitBranch, Layers3, LockKeyhole, MonitorCog, Rocket } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import TechMarquee from "./TechMarquee";

const skillCategories = [
  {
    titleKey: "skills.frontend",
    icon: Braces,
    skills: ["React + Next.js App Router", "TypeScript", "Reusable UI foundations", "Responsive production UI"],
  },
  {
    titleKey: "skills.architecture",
    icon: Layers3,
    skills: ["Domain/module structure", "Component -> Hook -> Query -> Service", "Shared types", "PNPM/Turbo monorepos"],
  },
  {
    titleKey: "skills.performance",
    icon: Rocket,
    skills: ["Large-data rendering", "Code splitting", "React Profiler", "Loading/empty/error states"],
  },
  {
    titleKey: "skills.state",
    icon: DatabaseZap,
    skills: ["TanStack Query", "Redux / Redux Saga", "MobX", "API service layers"],
  },
  {
    titleKey: "skills.design",
    icon: MonitorCog,
    skills: ["Admin dashboards", "Tables / filters / forms", "Ant Design / Mantine", "Tailwind / shadcn/ui"],
  },
  {
    titleKey: "skills.backend",
    icon: ChartNoAxesCombined,
    skills: ["NestJS / Node.js", ".NET Core", "PostgreSQL / MongoDB", "Reports & operational workflows"],
  },
  {
    titleKey: "skills.realtime",
    icon: LockKeyhole,
    skills: ["JWT / refresh token", "RBAC", "Route/permission guards", "Branch-level data separation"],
  },
  {
    titleKey: "skills.devops",
    icon: GitBranch,
    skills: ["GitHub / GitLab", "Docker", "Vercel / Google Cloud", "Technical handover"],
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
  const { t } = useLanguage();

  return (
    <section id="skills" className="section-padding relative">
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gradient-primary">
            {t("skills.title")}
          </h2>
          <motion.div
            className="w-20 h-1 bg-primary mx-auto rounded-full"
            initial={false}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </motion.div>

        <TechMarquee />
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          variants={containerVariants}
          initial={false}
          animate="visible"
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
                  <span className="w-9 h-9 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <category.icon size={18} className="text-primary" />
                  </span>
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
