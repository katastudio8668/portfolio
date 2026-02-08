import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React + Vite", "Next.js (App Router, SSR/SSG/ISR, RSC)", "TypeScript", "HTML5 / CSS3"],
  },
  {
    title: "Kiến Trúc",
    skills: ["Atomic + Layered + Modular design", "Monorepo (PNPM/Turbo)", "Reusable UI libraries", "Micro-frontend"],
  },
  {
    title: "Hiệu Suất",
    skills: ["Lighthouse & Web Vitals", "Virtualization", "React Profiler", "Code Splitting & Lazy Loading"],
  },
  {
    title: "Quản Lý State",
    skills: ["Redux / Redux Saga", "Mobx", "TanStack Query", "Zustand"],
  },
  {
    title: "Design Systems",
    skills: ["Tailwind CSS", "shadcn/ui", "Ant Design", "MUI / Mantine"],
  },
  {
    title: "Backend & DB",
    skills: ["NestJS / Node.js", "PostgreSQL / MongoDB", "REST / GraphQL", "Docker / Microservices"],
  },
  {
    title: "Dữ Liệu & Real-Time",
    skills: ["WebSocket / SSE", "Recharts", "Web3 / Blockchain", "Cheerio Crawler"],
  },
  {
    title: "DevOps & Tools",
    skills: ["GitHub / GitLab CI/CD", "Docker", "Vercel / Google Cloud", "Koyeb"],
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gradient-primary">
            Kỹ Năng Chính
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card-hover p-6 group"
            >
              <h3 className="text-sm font-semibold text-primary mb-4 uppercase tracking-wider font-mono">
                {category.title}
              </h3>
              <ul className="space-y-2.5">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-sm text-muted-foreground group-hover:text-foreground transition-colors flex items-start gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-1.5 shrink-0" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
