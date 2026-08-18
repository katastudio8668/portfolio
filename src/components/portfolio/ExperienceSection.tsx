import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { careerHighlights, copy } from "@/data/portfolio";
import ProgressiveReveal from "./ProgressiveReveal";

const labels = {
  en: {
    eyebrow: "Experience",
    title: "10+ years from software delivery to AI-native products.",
    intro:
      "A career spanning game development, full-stack systems, enterprise SaaS, team leadership, shipped mobile products, and independent AI-native product building.",
    span: "2015 - Present",
    education: "Education",
    degree: "B.S. in Software Technology",
    university: "University of Science, VNU-HCM",
    period: "2011 - 2015",
  },
  vi: {
    eyebrow: "Kinh nghiệm",
    title: "10+ năm từ software delivery đến sản phẩm AI-native.",
    intro:
      "Hành trình từ game development, hệ thống full-stack, enterprise SaaS và team leadership đến mobile product đã phát hành và sản phẩm AI-native độc lập.",
    span: "2015 - Hiện tại",
    education: "Học vấn",
    degree: "Cử nhân Công nghệ Phần mềm",
    university: "Đại học Khoa học Tự nhiên, ĐHQG TP.HCM",
    period: "2011 - 2015",
  },
} as const;

const ExperienceSection = () => {
  const { lang } = useLanguage();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.72", "end 0.7"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.25 });
  const ui = labels[lang];

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-title"
      className="relative border-b border-border bg-card/35 py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-[1360px] gap-12 px-5 md:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <ProgressiveReveal direction="left" className="lg:sticky lg:top-28 lg:h-fit">
          <p className="font-mono-code text-[11px] uppercase text-primary">03 / {ui.eyebrow}</p>
          <h2 id="experience-title" className="mt-5 max-w-xl text-3xl font-semibold leading-tight text-foreground md:text-5xl">
            {ui.title}
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">{ui.intro}</p>
          <div className="mt-9 flex items-center gap-4">
            <span className="font-mono-code text-[10px] uppercase text-muted-foreground">{ui.span}</span>
            <span className="relative h-px flex-1 overflow-hidden bg-border">
              <motion.span
                className="absolute inset-0 origin-left bg-primary"
                style={{ scaleX: reducedMotion ? 1 : progress }}
              />
            </span>
          </div>
        </ProgressiveReveal>

        <div className="border-t border-border">
          {careerHighlights.map((item, index) => (
            <ProgressiveReveal
              as="article"
              key={`${item.period}-${item.company}`}
              direction="right"
              delay={(index % 2) * 0.04}
              duration={0.62}
              className="grid gap-6 border-b border-border py-9 sm:grid-cols-[92px_1fr] md:py-12"
            >
              <div>
                <span className="font-mono-code text-[11px] text-primary">0{index + 1}</span>
                <p className="mt-3 font-mono-code text-[10px] leading-relaxed text-muted-foreground">{item.period}</p>
              </div>
              <div>
                <div className="grid gap-2 md:grid-cols-[1fr_auto] md:items-start">
                  <div>
                    <h3 className="text-2xl font-semibold text-foreground md:text-3xl">{item.company}</h3>
                    <p className="mt-2 text-sm font-medium text-accent">{copy(item.role, lang)}</p>
                  </div>
                  <span className="hidden h-2 w-2 bg-primary md:block" aria-hidden="true" />
                </div>
                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                  {copy(item.summary, lang)}
                </p>
                <ul className="mt-6 space-y-3">
                  {item.highlights[lang].map((highlight) => (
                    <li key={highlight} className="grid grid-cols-[16px_1fr] gap-3 text-sm leading-relaxed text-foreground/80">
                      <span className="mt-2 h-px bg-primary" aria-hidden="true" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </ProgressiveReveal>
          ))}

          <ProgressiveReveal className="grid gap-6 border-b border-border py-9 sm:grid-cols-[92px_1fr] md:py-12">
            <div className="flex h-10 w-10 items-center justify-center border border-border text-primary">
              <GraduationCap size={18} />
            </div>
            <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-start">
              <div>
                <p className="font-mono-code text-[10px] uppercase text-muted-foreground">{ui.education}</p>
                <h3 className="mt-3 text-xl font-semibold text-foreground md:text-2xl">{ui.degree}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{ui.university}</p>
              </div>
              <span className="font-mono-code text-[10px] text-primary">{ui.period}</span>
            </div>
          </ProgressiveReveal>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
