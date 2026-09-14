import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { candidateProfile, copy, recruiterSignals } from "@/data/portfolio";
import ProgressiveReveal from "./ProgressiveReveal";

const labels = {
  en: {
    eyebrow: "Senior Technical Dossier / Vietnam",
    focus: "Current focus",
    projects: "View case studies",
    email: "Start a conversation",
    visualEyebrow: "Editorial portrait / technical profile",
    visualStatus: "Profile / 2026",
    visualTitle: "AI-NATIVE / PROD ARCHITECTURE",
    visualMeta: "10+ YEARS / SYSTEMS + PRODUCT",
    visualNote: "AI-native Software Engineer and Product Builder with senior production depth across SaaS, web, mobile, and operational systems.",
    scroll: "Read the dossier",
  },
  vi: {
    eyebrow: "Hồ sơ kỹ thuật senior / Việt Nam",
    focus: "Trọng tâm hiện tại",
    projects: "Xem case study",
    email: "Bắt đầu trao đổi",
    visualEyebrow: "Editorial portrait / technical profile",
    visualStatus: "Hồ sơ / 2026",
    visualTitle: "AI-NATIVE / PROD ARCHITECTURE",
    visualMeta: "10+ NĂM / SYSTEMS + PRODUCT",
    visualNote: "AI-native Software Engineer và Product Builder với năng lực production senior trên SaaS, web, mobile và hệ thống vận hành.",
    scroll: "Đọc hồ sơ kỹ thuật",
  },
} as const;

const HeroSection = () => {
  const { lang } = useLanguage();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 28]);
  const ui = labels[lang];

  return (
    <section id="home" ref={sectionRef} className="relative overflow-hidden border-b border-[#1f242e] bg-[#0b0d11] pt-16">
      <div className="portfolio-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1280px] px-5 md:px-8 xl:px-0">
        <div className="grid gap-12 border-x border-[#1f242e] px-0 pb-12 pt-12 md:pb-16 md:pt-16 lg:min-h-[700px] lg:grid-cols-12 lg:items-center lg:gap-0">
          <div className="lg:col-span-7 lg:border-r lg:border-[#1f242e] lg:pr-14">
            <ProgressiveReveal duration={0.45} className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono-code text-[10px] uppercase tracking-[.08em] text-[#606979]">
              <span className="inline-flex items-center gap-2 text-primary">
                <span className="h-1 w-1 bg-primary" aria-hidden="true" />
                {ui.eyebrow}
              </span>
              <span>/</span>
              <span>{candidateProfile.careerStart} — Present</span>
            </ProgressiveReveal>

            <ProgressiveReveal delay={0.05} distance={18} duration={0.58}>
              <h1 className="max-w-[11ch] text-[2.75rem] leading-[1.08] tracking-[-.03em] text-foreground sm:text-6xl md:text-[4.5rem] md:leading-[1.05]">
                {copy(candidateProfile.name, lang)}<span className="text-primary">.</span>
              </h1>
            </ProgressiveReveal>

            <ProgressiveReveal delay={0.1} className="mt-8 max-w-2xl border-l border-primary pl-5">
              <p className="text-base font-medium text-foreground md:text-lg">{copy(candidateProfile.role, lang)}</p>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#9ca3af] md:text-base">{copy(candidateProfile.summary, lang)}</p>
            </ProgressiveReveal>

            <ProgressiveReveal delay={0.15} className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-[#9ca3af]">
              <span className="inline-flex items-center gap-2"><MapPin size={14} className="text-accent" />{copy(candidateProfile.location, lang)}</span>
              <span className="hidden h-4 w-px bg-[#28303e] sm:block" aria-hidden="true" />
              <span><span className="mr-2 font-mono-code text-[10px] uppercase tracking-[.08em] text-[#606979]">{ui.focus}</span>{copy(candidateProfile.focus, lang)}</span>
            </ProgressiveReveal>

            <ProgressiveReveal delay={0.2} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className="button-primary group">{ui.projects}<ArrowDownRight size={16} /></a>
              <a href={`mailto:${candidateProfile.email}`} className="button-secondary group"><Mail size={15} />{ui.email}<ArrowUpRight size={14} /></a>
            </ProgressiveReveal>
          </div>

          <ProgressiveReveal direction="right" delay={0.08} distance={18} duration={0.6} className="lg:col-span-5 lg:pl-14">
            <div className="work-preview group overflow-hidden border border-[#28303e] bg-[#11141b]">
              <div className="flex h-11 items-center justify-between border-b border-[#1f242e] px-4 font-mono-code text-[9px] uppercase tracking-[.08em] text-[#606979]">
                <span>{ui.visualEyebrow}</span><span className="text-primary">{ui.visualStatus}</span>
              </div>
              <div className="relative aspect-[4/5] overflow-hidden bg-[#161b22]">
                <motion.img src="/profile.webp" alt="Professional portrait of Tài Trần" style={{ y: imageY }} width="800" height="1000" className="h-[106%] w-full object-cover object-[center_34%] grayscale contrast-[1.06] brightness-[.92]" />
                <div className="portrait-shade absolute inset-0" aria-hidden="true" />
                <span className="absolute bottom-0 left-0 border-r border-t border-[#28303e] bg-[#0b0d11]/90 px-3 py-2 font-mono-code text-[9px] uppercase tracking-[.08em] text-primary">{ui.visualTitle}</span>
              </div>
              <div className="border-t border-[#1f242e] p-5">
                <p className="text-sm leading-relaxed text-[#9ca3af]">{ui.visualNote}</p>
                <p className="mt-4 font-mono-code text-[9px] uppercase tracking-[.08em] text-accent">{ui.visualMeta}</p>
              </div>
            </div>
          </ProgressiveReveal>
        </div>

        <div className="grid border-x border-t border-[#1f242e] sm:grid-cols-2 lg:grid-cols-4">
          {recruiterSignals.map((signal, index) => (
            <ProgressiveReveal key={signal.value} delay={0.22 + index * 0.04} distance={10} duration={0.4} className="min-h-[112px] border-b border-[#1f242e] px-5 py-5 lg:border-b-0 lg:border-r lg:last:border-r-0">
              <span className="font-display text-3xl text-primary">{signal.value}</span>
              <span className="mt-2 block max-w-[190px] text-xs leading-relaxed text-[#9ca3af]">{copy(signal.label, lang)}</span>
            </ProgressiveReveal>
          ))}
        </div>

        <a href="#profile" className="group mx-auto flex w-fit items-center gap-3 py-5 font-mono-code text-[9px] uppercase tracking-[.08em] text-[#606979] transition-colors hover:text-foreground">{ui.scroll}<ArrowDownRight size={13} className="text-primary" /></a>
      </div>
    </section>
  );
};

export default HeroSection;
