import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { candidateProfile, copy, recruiterSignals } from "@/data/portfolio";

const labels = {
  en: {
    eyebrow: "Vietnam / Frontend specialist",
    focus: "Building",
    projects: "Selected case studies",
    email: "Email me",
    visualEyebrow: "Candidate profile",
    visualStatus: "Profile / 2026",
    visualTitle: "Tran Thanh Tai",
    visualMeta: "Vietnam / 9+ years",
    visualNote: "Senior Frontend Engineer focused on SaaS, admin systems, and data-intensive product UI.",
    scroll: "Explore proof of work",
  },
  vi: {
    eyebrow: "Việt Nam / Chuyên gia Frontend",
    focus: "Tập trung",
    projects: "Xem case study",
    email: "Gửi email",
    visualEyebrow: "Hồ sơ ứng viên",
    visualStatus: "Hồ sơ / 2026",
    visualTitle: "Trần Thanh Tài",
    visualMeta: "Việt Nam / 9+ năm",
    visualNote: "Senior Frontend Engineer tập trung vào SaaS, admin system và product UI xử lý nhiều dữ liệu.",
    scroll: "Khám phá bằng chứng năng lực",
  },
} as const;

const HeroSection = () => {
  const { lang } = useLanguage();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 44]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 20]);
  const ui = labels[lang];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-border/70 bg-background pt-24 md:pt-28"
    >
      <div className="portfolio-grid absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-px bg-primary/60" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid gap-12 pb-14 pt-8 lg:min-h-[680px] lg:grid-cols-[minmax(0,1.02fr)_minmax(420px,0.98fr)] lg:items-center lg:gap-16 lg:pb-16 lg:pt-10">
          <motion.div style={{ y: textY }} className="max-w-3xl">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono-code text-[11px] uppercase text-muted-foreground"
            >
              <span className="inline-flex items-center gap-2 text-primary">
                <span className="h-1.5 w-1.5 bg-primary" aria-hidden="true" />
                {ui.eyebrow}
              </span>
              <span className="text-border" aria-hidden="true">/</span>
              <span>{candidateProfile.careerStart} - Present</span>
            </motion.div>

            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl text-5xl font-semibold leading-[0.96] text-foreground md:text-7xl lg:text-8xl"
            >
              {copy(candidateProfile.name, lang)}<span className="text-primary">.</span>
            </motion.h1>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 border-l-2 border-primary pl-5 md:mt-9 md:pl-7"
            >
              <p className="text-xl font-medium text-foreground md:text-2xl">
                {copy(candidateProfile.role, lang)}
              </p>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {copy(candidateProfile.summary, lang)}
              </p>
            </motion.div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.6 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin size={15} className="text-accent" />
                {copy(candidateProfile.location, lang)}
              </span>
              <span className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
              <span>
                <span className="mr-2 text-foreground">{ui.focus}</span>
                {copy(candidateProfile.focus, lang)}
              </span>
            </motion.div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.6 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <a href="#projects" className="button-primary group">
                {ui.projects}
                <ArrowDownRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a href={`mailto:${candidateProfile.email}`} className="button-secondary group">
                <Mail size={16} />
                {ui.email}
                <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 42, rotate: 1.5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ delay: 0.18, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:pl-4"
          >
            <div className="work-preview group relative overflow-hidden border border-border bg-card shadow-[0_32px_100px_-56px_hsl(var(--primary)/0.55)]">
              <div className="flex h-12 items-center justify-between border-b border-border bg-card/95 px-4 font-mono-code text-[10px] uppercase text-muted-foreground md:px-5">
                <span>{ui.visualEyebrow}</span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 bg-primary" aria-hidden="true" />
                  {ui.visualStatus}
                </span>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary/30 md:aspect-[16/11]">
                <motion.img
                  src="/profile.webp"
                  alt="Professional portrait of Tran Thanh Tai"
                  style={{ y: imageY }}
                  width="800"
                  height="1000"
                  fetchPriority="high"
                  className="h-[112%] w-full object-cover object-[center_34%] saturate-[0.82] contrast-[1.04] transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="portrait-shade absolute inset-0" aria-hidden="true" />
              </div>
              <div className="grid gap-4 border-t border-border bg-card p-5 sm:grid-cols-[1fr_auto] sm:items-end md:p-6">
                <div>
                  <p className="text-lg font-semibold text-foreground">{ui.visualTitle}</p>
                  <p className="mt-1 max-w-md text-sm leading-relaxed text-muted-foreground">{ui.visualNote}</p>
                </div>
                <span className="font-mono-code text-[10px] uppercase text-accent">{ui.visualMeta}</span>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-2 hidden border border-border bg-background px-4 py-3 font-mono-code text-[10px] uppercase text-muted-foreground md:block lg:-left-1">
              React / Next.js / TypeScript
            </div>
          </motion.div>
        </div>

        <div className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {recruiterSignals.map((signal, index) => (
            <motion.div
              key={signal.value}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.46 + index * 0.07, duration: 0.5 }}
              className="grid min-h-[104px] grid-cols-[auto_1fr] items-center gap-4 border-b border-border px-1 py-5 sm:px-5 lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <span className="text-3xl font-semibold text-primary">{signal.value}</span>
              <span className="max-w-[180px] text-xs leading-relaxed text-muted-foreground">
                {copy(signal.label, lang)}
              </span>
            </motion.div>
          ))}
        </div>

        <a
          href="#profile"
          className="group mx-auto flex w-fit items-center gap-3 py-5 font-mono-code text-[10px] uppercase text-muted-foreground transition-colors hover:text-foreground"
        >
          {ui.scroll}
          <ArrowDownRight size={14} className="text-primary transition-transform group-hover:translate-y-0.5" />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
