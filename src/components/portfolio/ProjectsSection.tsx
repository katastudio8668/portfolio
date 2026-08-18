import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import ProjectCard, { type Project, type ProjectCategory } from "./ProjectCard";

// Import thumbnails
import xelebThumb from "@/assets/projects/xeleb.png";
import kataThumb from "@/assets/projects/kata.png";
import financeThumb from "@/assets/projects/finance.png";
import seoleoThumb from "@/assets/projects/seoleo.png";
import forwardThumb from "@/assets/projects/4ward.png";
import nixusThumb from "@/assets/projects/nixus.png";
import anspaThumb from "@/assets/projects/anspa.png";
import thansoThumb from "@/assets/projects/thanso.png";
import vouucacThumb from "@/assets/projects/vouucac.png";
import { OrbitPlanetsRunner } from "@/components/ui/animations/OrbitPlanetsRunner";

const projects: Project[] = [
  {
    name: "Kata Shop Rental Management",
    statusKey: "projects.status.developing",
    descKey: "project.kataShop.desc",
    impactKey: "project.kataShop.impact",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase",
      "Tailwind CSS",
      "TanStack Query",
      "MobX",
    ],
    role: "Full-stack Developer (AI-assisted)",
    year: "2026",
    url: "https://kata-shop.vercel.app/",
    categories: ["web", "ai"],
    highlights: ["V1 in 6 days", "Admin + Showroom", "Inventory + Orders + Payments"],
    featured: true,
  },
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
    thumbnail: xelebThumb,
  },
  {
    name: "Finance Manager",
    statusKey: "projects.status.developing",
    descKey: "project.finance.desc",
    impactKey: "project.finance.impact",
    tech: ["React Native", "Next.js", "PostgreSQL"],
    role: "Full-stack Developer",
    year: "2024",
    url: "https://kata-smart-spend.vercel.app/",
    mobileUrl: "https://play.google.com/store/apps/details?id=com.vouucac.quanlytaichinh",
    categories: ["web", "mobile"],
    highlights: ["Cross-platform", "Google Play", "Cloud sync"],
    thumbnail: financeThumb,
    featured: true,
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
    thumbnail: kataThumb,
  },
  {
    name: "Auvenir",
    statusKey: "projects.status.completed",
    descKey: "project.auvenir.desc",
    impactKey: "project.auvenir.impact",
    tech: ["ReactJS", "Redux", ".Net Core", "Docker", "MS SQL"],
    role: "Full-stack Developer",
    year: "2019 - 2023",
    categories: ["web"],
    highlights: ["Team 400+", "35 months", "Microservices"],
    teamSize: "400+",
    featured: true,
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
    impactKey: "project.0xtool.impact",
    tech: ["ReactJS", "MUI", "Mobx", "Web3"],
    role: "Frontend Developer",
    year: "2022 - 2024",
    categories: ["web", "blockchain"],
    highlights: ["$200K Google Cloud", "On-chain analytics"],
    teamSize: "2",
    featured: true,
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
    name: "CMS/UMS TTT Galaxy",
    statusKey: "projects.status.developing",
    descKey: "project.cms.desc",
    tech: ["Next.js", "Ant Design", "RBAC"],
    role: "Full-stack Developer",
    year: "2024",
    url: "https://tttgalaxy-admin.vercel.app/",
    categories: ["web"],
    highlights: ["RBAC system", "Analytics dashboard"],
  },
  {
    name: "Vô Ưu Các",
    statusKey: "projects.status.completed",
    descKey: "project.vouucac.desc",
    tech: ["Next.js", "Tailwind", "PostgreSQL", "SSR"],
    role: "Full-stack Developer",
    year: "2024",
    url: "https://www.vouucac.com/",
    mobileUrl: "https://play.google.com/store/apps/details?id=com.vouucac.tinhvancac",
    categories: ["web", "mobile"],
    highlights: ["Novel platform", "Google Play app", "SEO optimized"],
    thumbnail: vouucacThumb,
  },
  {
    name: "AN's Spa",
    statusKey: "projects.status.paused",
    descKey: "project.anspa.desc",
    tech: ["Next.js", "Tailwind", "i18n", "Booking"],
    role: "Full-stack Developer",
    year: "2024",
    url: "https://an-spa.vercel.app/",
    categories: ["web"],
    highlights: ["Multi-language", "Booking system", "3 branches"],
    thumbnail: anspaThumb,
  },
  {
    name: "Xem Thần Số",
    statusKey: "projects.status.paused",
    descKey: "project.thanso.desc",
    tech: ["Next.js", "Tailwind", "SEO", "Blog"],
    role: "Full-stack Developer",
    year: "2024",
    url: "https://xem-than-so.vercel.app/",
    categories: ["web"],
    highlights: ["Numerology", "E-commerce", "Blog system"],
    thumbnail: thansoThumb,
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
    thumbnail: seoleoThumb,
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
    thumbnail: forwardThumb,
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
    thumbnail: nixusThumb,
  },
  {
    name: "VN Historical Map",
    statusKey: "projects.status.developing",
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

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const { t } = useLanguage();

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.categories.includes(activeCategory));
  const featuredProjects = projects.filter((project) => project.featured);
  const archiveProjects = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 z-[1] hidden -translate-x-1/2 opacity-45 lg:block"
        style={{
          transform: "translate(-50%, -42%) rotateX(70deg)"
        }}
      >
        <OrbitPlanetsRunner />
      </div>
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <motion.h2
            className="text-3xl md:text-5xl font-bold mb-4 text-gradient-primary"
            initial={false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            {t("projects.title")}
          </motion.h2>
          <p className="max-w-3xl mx-auto text-sm md:text-base text-muted-foreground leading-relaxed mb-7">
            {t("projects.subtitle")}
          </p>
          <motion.div
            className="w-20 h-1 bg-primary mx-auto rounded-full mb-8"
            initial={false}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />

          <div className="flex flex-wrap justify-center gap-2">
            {filterCategories.map((cat, i) => (
              <motion.button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.value
                    ? "bg-primary text-primary-foreground shadow-[0_0_20px_-5px_hsl(var(--primary)/0.5)]"
                    : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {t(cat.labelKey)}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {activeCategory === "all" ? (
          <>
            <AnimatePresence mode="popLayout">
              <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {featuredProjects.map((project, index) => (
                  <ProjectCard key={project.name} project={project} index={index} />
                ))}
              </motion.div>
            </AnimatePresence>

            <div className="mt-14 mb-6 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-foreground">{t("projects.archive.title")}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t("projects.archive.subtitle")}</p>
              </div>
              <span className="hidden sm:inline-flex rounded-md border border-border bg-secondary/40 px-3 py-1 text-xs text-muted-foreground">
                {archiveProjects.length} {t("projects.archive.count")}
              </span>
            </div>

            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {archiveProjects.map((project, index) => (
                <ProjectCard key={project.name} project={project} index={index} />
              ))}
            </motion.div>
          </>
        ) : (
          <AnimatePresence mode="popLayout">
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProjects.map((project, index) => (
                <ProjectCard key={project.name} project={project} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
