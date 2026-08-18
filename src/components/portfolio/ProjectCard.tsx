import { motion } from "framer-motion";
import { Smartphone, Globe, ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export type ProjectCategory = "web" | "mobile" | "blockchain" | "ai" | "all";

export interface Project {
  name: string;
  statusKey: string;
  descKey: string;
  impactKey?: string;
  tech: string[];
  role: string;
  year: string;
  url?: string;
  mobileUrl?: string;
  demoVideoUrl?: string;
  categories: ProjectCategory[];
  highlights?: string[];
  teamSize?: string;
  thumbnail?: string;
  featured?: boolean;
}

const statusColorMap: Record<string, string> = {
  "projects.status.developing": "bg-primary/20 text-primary",
  "projects.status.completed": "bg-green-500/20 text-green-400",
  "projects.status.paused": "bg-accent/20 text-accent",
  "projects.status.practice": "bg-blue-500/20 text-blue-400",
};

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const { t } = useLanguage();

  return (
    <motion.div
      layout
      initial={false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.06, type: "spring", stiffness: 80 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className={`glass-card group overflow-hidden flex flex-col ${
        project.featured ? "border-primary/40 shadow-[0_22px_80px_-55px_hsl(var(--primary)/0.9)]" : ""
      }`}
    >
      {/* Thumbnail */}
      {project.thumbnail && (
        <div className="relative h-40 overflow-hidden">
          <motion.img
            src={project.thumbnail}
            alt={project.name}
            className="w-full h-full object-cover object-top"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--glass))] via-transparent to-transparent" />
          
          {/* Overlay links */}
          <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center hover:bg-primary/40 transition-colors backdrop-blur-sm"
              >
                <ExternalLink size={16} className="text-primary" />
              </a>
            )}
            {project.mobileUrl && (
              <a
                href={project.mobileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center hover:bg-primary/40 transition-colors backdrop-blur-sm"
              >
                <Smartphone size={16} className="text-primary" />
              </a>
            )}
          </div>

          {/* Status badge on image */}
          <span
            className={`absolute top-3 right-3 px-2.5 py-1 rounded-md text-xs font-medium backdrop-blur-sm ${
              statusColorMap[project.statusKey] || ""
            }`}
          >
            {t(project.statusKey)}
          </span>
        </div>
      )}

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-3">
          <div>
            {project.featured && (
              <span className="mb-2 inline-flex rounded-md border border-accent/25 bg-accent/10 px-2 py-0.5 text-[10px] font-mono-code uppercase tracking-widest text-accent">
                {t("projects.featured")}
              </span>
            )}
            <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
              {project.name}
            </h3>
          </div>
          {!project.thumbnail && (
            <span
              className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap ${
                statusColorMap[project.statusKey] || ""
              }`}
            >
              {t(project.statusKey)}
            </span>
          )}
        </div>

        <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-1">
          {t(project.descKey)}
        </p>

        {project.impactKey && (
          <div className="mb-4 rounded-md border border-primary/15 bg-primary/5 px-3 py-2 text-xs leading-relaxed text-foreground/85">
            <span className="font-semibold text-primary">{t("projects.impact")}</span>{" "}
            {t(project.impactKey)}
          </div>
        )}

        {project.demoVideoUrl && (
          <div className="mb-4 overflow-hidden rounded-lg border border-border bg-secondary/20">
            <div className="aspect-video w-full">
              <iframe
                width="560"
                height="315"
                src={project.demoVideoUrl}
                title={`${project.name} demo video`}
                className="h-full w-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        )}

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
            <span
              key={techItem}
              className="text-xs px-2.5 py-1 rounded-md bg-secondary text-muted-foreground"
            >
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
      </div>
    </motion.div>
  );
};

export default ProjectCard;
