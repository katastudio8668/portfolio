import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ExternalLink, Smartphone } from "lucide-react";
import type { Language } from "@/contexts/LanguageContext";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  copy,
  flagshipCaseStudies,
  publicProjectArchive,
  type FlagshipCaseStudy,
  type PublicProject,
} from "@/data/portfolio";
import CaseStudyVisual from "./CaseStudyVisual";

const labels = {
  en: {
    eyebrow: "Selected work",
    title: "Systems that show how I think.",
    intro:
      "Three CV-backed case studies selected for product complexity, ownership, and operational value - not visual novelty alone.",
    context: "Context",
    ownership: "What I owned",
    outcome: "Result",
    proof: "Evidence signal",
    privateVisual: "Interactive system map for a private product case study",
    archiveEyebrow: "Public interface archive",
    archiveTitle: "Live builds you can inspect.",
    archiveIntro: "Only currently reachable public deployments are listed here.",
    open: "Open live website",
    mobile: "Open mobile app",
  },
  vi: {
    eyebrow: "Dự án tiêu biểu",
    title: "Những hệ thống thể hiện cách tôi tư duy.",
    intro:
      "Ba case study từ CV được chọn vì độ phức tạp sản phẩm, phạm vi sở hữu và giá trị vận hành, không chỉ vì phần nhìn.",
    context: "Bối cảnh",
    ownership: "Phần tôi đảm nhiệm",
    outcome: "Kết quả",
    proof: "Tín hiệu bằng chứng",
    privateVisual: "System map tương tác cho case study sản phẩm private",
    archiveEyebrow: "Kho giao diện public",
    archiveTitle: "Các bản build có thể kiểm tra trực tiếp.",
    archiveIntro: "Chỉ những deployment public đang truy cập được mới xuất hiện ở đây.",
    open: "Mở website",
    mobile: "Mở ứng dụng mobile",
  },
} as const;

interface CaseStudyRowProps {
  project: FlagshipCaseStudy;
  index: number;
  language: Language;
  reducedMotion: boolean | null;
}

const CaseStudyRow = ({ project, index, language, reducedMotion }: CaseStudyRowProps) => {
  const ui = labels[language];
  const contentOrder = index % 2 === 0 ? "lg:order-1" : "lg:order-2";
  const visualOrder = index % 2 === 0 ? "lg:order-2" : "lg:order-1";

  return (
    <article className="grid gap-10 border-t border-border py-14 md:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, x: index % 2 === 0 ? -28 : 28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`order-1 ${contentOrder}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono-code text-[10px] uppercase">
          <span className="text-primary">{project.index} / {copy(project.eyebrow, language)}</span>
          <span className="text-muted-foreground">{project.period}</span>
        </div>
        <h3 className="mt-5 max-w-2xl text-3xl font-semibold leading-tight text-foreground md:text-5xl">
          {copy(project.title, language)}
        </h3>
        <p className="mt-4 text-sm font-medium text-accent">{copy(project.role, language)}</p>

        <dl className="mt-9 border-y border-border">
          {[
            [ui.context, copy(project.context, language)],
            [ui.ownership, copy(project.ownership, language)],
            [ui.outcome, copy(project.outcome, language)],
          ].map(([label, value]) => (
            <div key={label} className="grid gap-2 border-b border-border py-5 last:border-b-0 sm:grid-cols-[120px_1fr] sm:gap-6">
              <dt className="font-mono-code text-[10px] uppercase text-muted-foreground">{label}</dt>
              <dd className="text-sm leading-relaxed text-foreground/80">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex items-start gap-3 text-sm text-foreground">
          <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-primary" />
          <div>
            <span className="font-mono-code text-[10px] uppercase text-muted-foreground">{ui.proof}</span>
            <p className="mt-1">{copy(project.proof, language)}</p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span key={item} className="border border-border px-3 py-1.5 font-mono-code text-[10px] text-muted-foreground">
              {item}
            </span>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 32, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ delay: 0.08, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className={`order-2 ${visualOrder}`}
      >
        <CaseStudyVisual visual={project.visual} label={`${ui.privateVisual}: ${copy(project.title, language)}`} />
      </motion.div>
    </article>
  );
};

const PublicProjectCard = ({ project, language, index }: { project: PublicProject; language: Language; index: number }) => {
  const reducedMotion = useReducedMotion();
  const ui = labels[language];

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ delay: (index % 3) * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group border-t border-border pt-4"
    >
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="archive-image-reveal relative block aspect-[16/11] overflow-hidden border border-border bg-secondary/30"
        aria-label={`${ui.open}: ${project.title}`}
      >
        <img
          src={project.image}
          alt={`${project.title} interface preview`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.035]"
        />
        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-white/20 bg-black/55 text-white backdrop-blur-sm transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowUpRight size={16} />
        </span>
      </a>
      <div className="flex items-start justify-between gap-4 py-5">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-primary">{project.title}</h3>
            <span className="font-mono-code text-[10px] text-muted-foreground">{project.year}</span>
          </div>
          <p className="mt-1 text-xs font-medium text-accent">{copy(project.role, language)}</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">{copy(project.description, language)}</p>
          <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono-code text-[9px] uppercase text-muted-foreground">
            {project.stack.map((item) => <span key={item}>{item}</span>)}
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="icon-link" title={ui.open} aria-label={`${ui.open}: ${project.title}`}>
            <ExternalLink size={15} />
          </a>
          {project.mobileUrl ? (
            <a href={project.mobileUrl} target="_blank" rel="noopener noreferrer" className="icon-link" title={ui.mobile} aria-label={`${ui.mobile}: ${project.title}`}>
              <Smartphone size={15} />
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
};

const ProjectsSection = () => {
  const { lang } = useLanguage();
  const reducedMotion = useReducedMotion();
  const ui = labels[lang];

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative border-b border-border bg-background py-20 md:py-28">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-16">
          <div>
            <p className="font-mono-code text-[11px] uppercase text-primary">02 / {ui.eyebrow}</p>
            <h2 id="projects-title" className="mt-5 max-w-2xl text-3xl font-semibold leading-tight text-foreground md:text-5xl">
              {ui.title}
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground lg:justify-self-end md:text-lg">{ui.intro}</p>
        </div>

        <div className="mt-14 md:mt-20">
          {flagshipCaseStudies.map((project, index) => (
            <CaseStudyRow
              key={project.id}
              project={project}
              index={index}
              language={lang}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>

        <div className="mt-10 border-t border-border pt-20 md:mt-16 md:pt-28">
          <div className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-16">
            <div>
              <p className="font-mono-code text-[11px] uppercase text-primary">02.B / {ui.archiveEyebrow}</p>
              <h3 className="mt-5 text-3xl font-semibold text-foreground md:text-5xl">{ui.archiveTitle}</h3>
            </div>
            <p className="text-base leading-relaxed text-muted-foreground lg:justify-self-end md:text-lg">{ui.archiveIntro}</p>
          </div>
          <div className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {publicProjectArchive.map((project, index) => (
              <PublicProjectCard key={project.title} project={project} language={lang} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
