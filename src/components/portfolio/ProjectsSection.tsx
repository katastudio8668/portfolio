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
import ProgressiveReveal from "./ProgressiveReveal";

const labels = {
  en: {
    eyebrow: "Featured Projects",
    title: "Products and systems I built, led, and productized.",
    intro:
      "Three flagship case studies, ordered by product ownership and seniority signal: problem, role, architecture, hard problems, result, and evidence.",
    problem: "Problem",
    ownership: "My role",
    architecture: "Architecture",
    hardProblems: "Hard problems",
    result: "Result",
    proof: "Evidence / status",
    privateVisual: "Product architecture visual for case study",
    archiveEyebrow: "Public interface archive",
    archiveTitle: "Live builds you can inspect.",
    archiveIntro: "Only currently reachable public deployments are listed here.",
    open: "Open live website",
    mobile: "Open mobile app",
    personalProduct: "Personal product",
  },
  vi: {
    eyebrow: "Featured Projects",
    title: "Sản phẩm và hệ thống tôi trực tiếp xây dựng, dẫn dắt và productize.",
    intro:
      "Ba flagship case study được sắp theo product ownership và tín hiệu seniority: bài toán, vai trò, kiến trúc, vấn đề khó, kết quả và bằng chứng.",
    problem: "Bài toán",
    ownership: "Vai trò",
    architecture: "Kiến trúc",
    hardProblems: "Vấn đề khó",
    result: "Kết quả",
    proof: "Bằng chứng / trạng thái",
    privateVisual: "Product architecture visual cho case study",
    archiveEyebrow: "Kho giao diện public",
    archiveTitle: "Các bản build có thể kiểm tra trực tiếp.",
    archiveIntro: "Chỉ những deployment public đang truy cập được mới xuất hiện ở đây.",
    open: "Mở website",
    mobile: "Mở ứng dụng mobile",
    personalProduct: "Sản phẩm cá nhân",
  },
} as const;

interface CaseStudyRowProps {
  project: FlagshipCaseStudy;
  index: number;
  language: Language;
}

const CaseStudyRow = ({ project, index, language }: CaseStudyRowProps) => {
  const ui = labels[language];
  const contentOrder = index % 2 === 0 ? "lg:order-1" : "lg:order-2";
  const visualOrder = index % 2 === 0 ? "lg:order-2" : "lg:order-1";

  return (
    <article className="grid gap-10 border-t border-border py-14 md:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
      <ProgressiveReveal
        direction={index % 2 === 0 ? "left" : "right"}
        distance={24}
        duration={0.68}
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
            [ui.problem, copy(project.context, language)],
            [ui.ownership, copy(project.ownership, language)],
            [ui.architecture, copy(project.architecture, language)],
            [ui.hardProblems, copy(project.hardProblems, language)],
            [ui.result, copy(project.result, language)],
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
      </ProgressiveReveal>

      <ProgressiveReveal
        direction={index % 2 === 0 ? "right" : "left"}
        delay={0.08}
        distance={20}
        duration={0.7}
        className={`order-2 ${visualOrder}`}
      >
        <CaseStudyVisual visual={project.visual} label={`${ui.privateVisual}: ${copy(project.title, language)}`} />
      </ProgressiveReveal>
    </article>
  );
};

const PublicProjectCard = ({ project, language, index }: { project: PublicProject; language: Language; index: number }) => {
  const ui = labels[language];

  return (
    <ProgressiveReveal
      as="article"
      delay={(index % 3) * 0.07}
      duration={0.56}
      className="group border-t border-border pt-4"
    >
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="archive-image-reveal relative block aspect-[16/11] overflow-hidden border border-border bg-secondary/30"
        aria-label={`${ui.open}: ${project.title}`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} interface preview`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.035]"
          />
        ) : (
          <div className="flex h-full flex-col justify-between bg-secondary/40 p-6 transition-colors duration-500 group-hover:bg-secondary/60">
            <span className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-primary">
              {ui.personalProduct}
            </span>
            <div>
              <p className="max-w-[12ch] text-3xl font-semibold leading-tight text-foreground md:text-4xl">
                {project.title}
              </p>
              <p className="mt-3 font-mono-code text-[10px] uppercase text-muted-foreground">
                {project.stack.slice(0, 2).join(" · ")}
              </p>
            </div>
          </div>
        )}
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
    </ProgressiveReveal>
  );
};

const ProjectsSection = () => {
  const { lang } = useLanguage();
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
