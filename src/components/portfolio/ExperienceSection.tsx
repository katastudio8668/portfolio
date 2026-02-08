import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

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

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  return (
    <section id="experience" className="section-padding" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gradient-primary">
            {t("experience.title")}
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;
            const displayPeriod = exp.period.endsWith(" ")
              ? exp.period + t("experience.present")
              : exp.period;

            return (
              <motion.div
                key={`${exp.company || exp.companyKey}-${exp.period}`}
                initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-start mb-8 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full bg-primary border-2 border-background -translate-x-1.5 mt-6 z-10" />

                <div
                  className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${
                    isLeft ? "md:pr-0 md:mr-auto md:text-right" : "md:pl-0 md:ml-auto"
                  }`}
                >
                  <div className="glass-card-hover p-5">
                    <div className={`flex items-center gap-2 mb-2 ${isLeft ? "md:justify-end" : ""}`}>
                      {exp.type === "education" ? (
                        <GraduationCap size={16} className="text-accent" />
                      ) : (
                        <Briefcase size={16} className="text-primary" />
                      )}
                      <span className="text-xs font-mono text-primary">{displayPeriod}</span>
                    </div>
                    <h3 className="text-base font-semibold text-foreground mb-1">
                      {exp.companyKey ? t(exp.companyKey) : exp.company}
                    </h3>
                    <p className="text-sm text-accent mb-3">{t(exp.roleKey)}</p>
                    <ul className={`space-y-1.5 ${isLeft ? "md:text-right" : ""}`}>
                      {exp.descKeys.map((key, i) => (
                        <li key={i} className="text-xs text-muted-foreground leading-relaxed">
                          {t(key)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
