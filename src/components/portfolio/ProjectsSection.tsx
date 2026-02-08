import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Smartphone, Globe } from "lucide-react";
import { useLanguage, type Language } from "@/contexts/LanguageContext";

type ProjectCategory = "web" | "mobile" | "blockchain" | "ai" | "all";

interface Project {
  name: string;
  statusKey: string;
  descKey: string;
  tech: string[];
  role: string;
  year: string;
  url?: string;
  mobileUrl?: string;
  categories: ProjectCategory[];
  highlights?: string[];
  teamSize?: string;
}

const projects: Project[] = [
  {
    name: "Xeleb Landing",
    statusKey: "projects.status.completed",
    descKey: "project.xeleb.desc",
    tech: ["Next.js", "Tailwind", "Framer Motion", "Responsive"],
    role: "Frontend Lead",
    year: "2025",
    url: "https://xeleb-landing.vercel.app/",
    categories: ["web", "ai"],
    highlights: ["Parallax effects", "Complex animations", "High-converting CTA"],
  },
  {
    name: "Kata Makeup",
    statusKey: "projects.status.developing",
    descKey: "project.kata.desc",
    tech: ["Next.js", "Tailwind", "Animation", "SEO"],
    role: "Frontend Lead",
    year: "2024 - nay",
    url: "https://kata.makeup/",
    categories: ["web"],
    highlights: ["Modern UI", "SEO optimized", "Booking integration"],
  },
  {
    name: "Auvenir",
    statusKey: "projects.status.completed",
    descKey: "project.auvenir.desc",
    tech: ["ReactJS", "Redux", ".Net Core", "Docker", "MS SQL"],
    role: "Full-stack Developer",
    year: "2019 - 2023",
    categories: ["web"],
    highlights: ["Team 400+", "35 months", "Microservices"],
    teamSize: "400+",
  },
  {
    name: "Flymore",
    statusKey: "projects.status.completed",
    descKey: "project.flymore.desc",
    tech: ["ReactJS", "Mantine UI", "NestJS", "PostgreSQL"],
    role: "Full-stack Developer",
    year: "2023 - 2024",
    categories: ["web"],
    highlights: ["Automated auction", "Optimal pricing"],
    teamSize: "15-20",
  },
  {
    name: "0xtool",
    statusKey: "projects.status.completed",
    descKey: "project.0xtool.desc",
    tech: ["ReactJS", "MUI", "Mobx", "Web3"],
    role: "Frontend Developer",
    year: "2022 - 2024",
    categories: ["web", "blockchain"],
    highlights: ["$200K Google Cloud", "On-chain analytics"],
    teamSize: "2",
  },
  {
    name: "Goat Games",
    statusKey: "projects.status.completed",
    descKey: "project.goat.desc",
    tech: ["ReactJS", "NestJS", "Telegram Bot", "Mobx"],
    role: "Full-stack Developer",
    year: "2024",
    categories: ["web", "blockchain", "mobile"],
    highlights: ["Telegram mini-app", "Multiple games", "Token airdrop"],
    teamSize: "2",
  },
  {
    name: "Command Center (ISOFH)",
    statusKey: "projects.status.completed",
    descKey: "project.command.desc",
    tech: ["ReactJS", "Ant Design", "Redux"],
    role: "Frontend Developer",
    year: "2021 - 2022",
    categories: ["web"],
    highlights: ["Hospital management", "Solo module dev"],
    teamSize: "30",
  },
  {
    name: "Titan Core",
    statusKey: "projects.status.completed",
    descKey: "project.titan.desc",
    tech: ["ReactJS", "Mantine", "NestJS", "Monorepo"],
    role: "Frontend Developer",
    year: "2024",
    categories: ["web"],
    highlights: ["Modular architecture", "Private registry"],
    teamSize: "6",
  },
  {
    name: "Finance Manager",
    statusKey: "projects.status.developing",
    descKey: "project.finance.desc",
    tech: ["React Native", "Next.js", "PostgreSQL"],
    role: "Full-stack Developer",
    year: "2024",
    url: "https://kata-smart-spend.vercel.app/",
    mobileUrl: "https://play.google.com/store/apps/details?id=com.vouucac.quanlytaichinh",
    categories: ["web", "mobile"],
  },
  {
    name: "CMS/UMS TTT Galaxy",
    statusKey: "projects.status.completed",
    descKey: "project.cms.desc",
    tech: ["Next.js", "Ant Design", "RBAC"],
    role: "Full-stack Developer",
    year: "2024",
    url: "https://tttgalaxy-admin.vercel.app/",
    categories: ["web"],
  },
  {
    name: "SEOLEO",
    statusKey: "projects.status.completed",
    descKey: "project.seoleo.desc",
    tech: ["Next.js", "Tailwind", "AOS"],
    role: "Frontend Developer",
    year: "2022",
    url: "https://seoleo.vercel.app/",
    categories: ["web", "blockchain"],
  },
  {
    name: "4Ward AI",
    statusKey: "projects.status.completed",
    descKey: "project.4ward.desc",
    tech: ["Next.js", "Tailwind", "Motion"],
    role: "Frontend Developer",
    year: "2022",
    url: "https://4wardai.vercel.app/",
    categories: ["web", "ai"],
  },
  {
    name: "Nixus AI",
    statusKey: "projects.status.completed",
    descKey: "project.nixus.desc",
    tech: ["Next.js", "Tailwind", "Lottie"],
    role: "Frontend Developer",
    year: "2022",
    url: "https://nixus.vercel.app/",
    categories: ["web", "ai"],
  },
  {
    name: "VN Historical Map",
    statusKey: "projects.status.completed",
    descKey: "project.vnmap.desc",
    tech: ["React", "Mapbox/Leaflet"],
    role: "Personal",
    year: "2023",
    url: "https://vn-historical-map.vercel.app/",
    categories: ["web"],
  },
  {
    name: "Maestro",
    statusKey: "projects.status.completed",
    descKey: "project.maestro.desc",
    tech: ["ReactJS", "Redux", "Mocha"],
    role: "Frontend Developer",
    year: "2017 - 2018",
    categories: ["web"],
    teamSize: "20",
  },
];

const filterCategories: { labelKey: string; value: ProjectCategory }[] = [
  { labelKey: "projects.filter.all", value: "all" },
  { labelKey: "projects.filter.web", value: "web" },
  { labelKey: "projects.filter.mobile", value: "mobile" },
  { labelKey: "projects.filter.blockchain", value: "blockchain" },
  { labelKey: "projects.filter.ai", value: "ai" },
];

const statusColorMap: Record<string, string> = {
  "projects.status.developing": "bg-primary/20 text-primary",
  "projects.status.completed": "bg-green-500/20 text-green-400",
  "projects.status.paused": "bg-accent/20 text-accent",
  "projects.status.practice": "bg-blue-500/20 text-blue-400",
};

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const { t } = useLanguage();

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.categories.includes(activeCategory));

  return (
    <section id="projects" className="section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gradient-primary">
            {t("projects.title")}
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-8" />

          <div className="flex flex-wrap justify-center gap-2">
            {filterCategories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {t(cat.labelKey)}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.name}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass-card-hover p-6 flex flex-col"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-foreground">{project.name}</h3>
                <span
                  className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap ${
                    statusColorMap[project.statusKey] || ""
                  }`}
                >
                  {t(project.statusKey)}
                </span>
              </div>

              <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-1">
                {t(project.descKey)}
              </p>

              {project.highlights && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-xs px-2 py-0.5 rounded-md bg-primary/5 text-primary/80 border border-primary/10"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.map((techItem) => (
                  <span key={techItem} className="text-xs px-2.5 py-1 rounded-md bg-secondary text-muted-foreground">
                    {techItem}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border">
                <div className="text-xs text-muted-foreground">
                  <span className="text-foreground/70">{project.role}</span>
                  {project.teamSize && <span> · Team {project.teamSize}</span>}
                  <span> · {project.year}</span>
                </div>
                <div className="flex gap-2">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      title="Open website"
                    >
                      <Globe size={16} />
                    </a>
                  )}
                  {project.mobileUrl && (
                    <a
                      href={project.mobileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      title="Open mobile app"
                    >
                      <Smartphone size={16} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
