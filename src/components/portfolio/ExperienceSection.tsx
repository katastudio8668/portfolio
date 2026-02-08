import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import GradientOrbs from "./GradientOrbs";

interface ExperienceItem {
  period: string;
  company: string;
  companyKey?: string;
  roleKey: string;
  descKeys: string[];
  type: "work" | "education";
}

const experiences: ExperienceItem[] = [
  {
    period: "2024 - ",
    company: "Freelance",
    roleKey: "exp.freelance2024.role",
    descKeys: ["exp.freelance2024.d1", "exp.freelance2024.d2", "exp.freelance2024.d3", "exp.freelance2024.d4"],
    type: "work",
  },
  {
    period: "2023 - 2024",
    company: "TiTan Technology",
    roleKey: "exp.titan2023.role",
    descKeys: ["exp.titan2023.d1", "exp.titan2023.d2", "exp.titan2023.d3"],
    type: "work",
  },
  {
    period: "2022 - 2023",
    company: "Freelance",
    roleKey: "exp.freelance2022.role",
    descKeys: ["exp.freelance2022.d1", "exp.freelance2022.d2"],
    type: "work",
  },
  {
    period: "2021 - 2022",
    company: "ISOFH",
    roleKey: "exp.isofh.role",
    descKeys: ["exp.isofh.d1", "exp.isofh.d2", "exp.isofh.d3"],
    type: "work",
  },
  {
    period: "2019 - 2021",
    company: "TiTan Technology",
    roleKey: "exp.titan2019.role",
    descKeys: ["exp.titan2019.d1", "exp.titan2019.d2", "exp.titan2019.d3"],
    type: "work",
  },
  {
    period: "2017 - 2018",
    company: "KoLab LLC / Curio",
    roleKey: "exp.kolab.role",
    descKeys: ["exp.kolab.d1", "exp.kolab.d2"],
    type: "work",
  },
  {
    period: "2016 - 2017",
    company: "Citynow",
    roleKey: "exp.citynow.role",
    descKeys: ["exp.citynow.d1", "exp.citynow.d2"],
    type: "work",
  },
  {
    period: "2015 - 2016",
    company: "GameLoft",
    roleKey: "exp.gameloft.role",
    descKeys: ["exp.gameloft.d1"],
    type: "work",
  },
  {
    period: "2011 - 2015",
    company: "",
    companyKey: "exp.university.company",
    roleKey: "exp.university.role",
    descKeys: ["exp.university.d1", "exp.university.d2"],
    type: "education",
  },
];

const ExperienceCard = ({ exp, index }: { exp: ExperienceItem; index: number }) => {
  const { t } = useLanguage();
  const cardRef = useRef(null);
  const isCardInView = useInView(cardRef, { once: false, margin: "-80px" });
  const isLeft = index % 2 === 0;
  const displayPeriod = exp.period.endsWith(" ")
    ? exp.period + t("experience.present")
    : exp.period;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      animate={isCardInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? -60 : 60 }}
      transition={{ duration: 0.6, delay: 0.1, type: "spring" as const, stiffness: 80 }}
      className={`relative flex items-start mb-8 ${
        isLeft ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Timeline dot - centered on the line */}
      <motion.div
        className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full border-2 border-primary bg-background -translate-x-1/2 mt-6 z-10"
        initial={{ scale: 0 }}
        animate={isCardInView ? { scale: 1 } : { scale: 0 }}
        transition={{ delay: 0.2, type: "spring" as const, stiffness: 300 }}
      >
        <motion.div
          className="absolute inset-0.5 rounded-full bg-primary"
          animate={isCardInView ? { scale: [0, 1.5, 1] } : { scale: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        />
      </motion.div>

      <div
        className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${
          isLeft ? "md:pr-0 md:mr-auto md:text-right" : "md:pl-0 md:ml-auto"
        }`}
      >
        <motion.div
          className="glass-card-hover p-5 relative overflow-hidden group"
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
        >
          {/* Decorative line */}
          <motion.div
            className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0"
            initial={{ scaleX: 0 }}
            animate={isCardInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          />

          <div className={`flex items-center gap-2 mb-2 ${isLeft ? "md:justify-end" : ""}`}>
            <motion.div
              whileHover={{ rotate: 10, scale: 1.2 }}
              transition={{ type: "spring" }}
            >
              {exp.type === "education" ? (
                <GraduationCap size={16} className="text-accent" />
              ) : (
                <Briefcase size={16} className="text-primary" />
              )}
            </motion.div>
            <span className="text-xs font-mono-code text-primary">{displayPeriod}</span>
          </div>
          
          <h3 className="text-base font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
            {exp.companyKey ? t(exp.companyKey) : exp.company}
          </h3>
          <p className="text-sm text-accent mb-3">{t(exp.roleKey)}</p>
          
          <ul className={`space-y-1.5 ${isLeft ? "md:text-right" : ""}`}>
            {exp.descKeys.map((key, i) => (
              <motion.li
                key={i}
                className="text-xs text-muted-foreground leading-relaxed flex items-start gap-1.5"
                style={{ justifyContent: isLeft ? "flex-end" : "flex-start" }}
                initial={{ opacity: 0 }}
                animate={isCardInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                <ChevronRight size={10} className="text-primary/50 mt-0.5 shrink-0" />
                {t(key)}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.div>
  );
};

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });
  const { t } = useLanguage();

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="section-padding bg-background relative" ref={ref}>
      <GradientOrbs variant="primary" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gradient-primary">
            {t("experience.title")}
          </h2>
          <motion.div
            className="w-20 h-1 bg-primary mx-auto rounded-full"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </motion.div>

        <div className="relative" ref={containerRef}>
          {/* Static timeline line - centered */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border/50 -translate-x-1/2 md:-translate-x-1/2" />
          
          {/* Animated progress line */}
          <motion.div
            className="absolute left-6 md:left-1/2 top-0 w-px bg-gradient-to-b from-primary via-primary to-transparent -translate-x-1/2 md:-translate-x-1/2 origin-top"
            style={{ height: lineHeight }}
          />

          {experiences.map((exp, index) => (
            <ExperienceCard
              key={`${exp.company || exp.companyKey}-${exp.period}`}
              exp={exp}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
