import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Layers3, ShieldCheck, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { careerHighlights, copy } from "@/data/portfolio";

const sectionCopy = {
  en: {
    eyebrow: "Credibility, not adjectives",
    title: "Senior engineering depth. AI-native product ownership.",
    intro:
      "AI-native is not a chat wrapper here. It means designing the product, context, review loops, state, and system boundaries so AI can participate without making the software unreliable.",
    fit: "Positioning",
    fitValue: "AI-native Software Engineer / Product Builder",
    ownership: "Ownership areas",
    career: "Recent career snapshot",
    experienceLink: "Full work experience",
    projectsLink: "See the systems behind the claims",
  },
  vi: {
    eyebrow: "Credibility, không phải tính từ",
    title: "Chiều sâu senior engineering. Quyền sở hữu sản phẩm AI-native.",
    intro:
      "AI-native ở đây không phải một chat wrapper. Đó là thiết kế product, context, review loop, state và system boundary để AI tham gia mà không làm phần mềm mất độ tin cậy.",
    fit: "Định vị",
    fitValue: "AI-native Software Engineer / Product Builder",
    ownership: "Vai trò",
    career: "Tóm tắt hành trình gần đây",
    experienceLink: "Xem đầy đủ kinh nghiệm",
    projectsLink: "Xem hệ thống đứng sau các bằng chứng",
  },
} as const;

const ownershipAreas = [
  {
    icon: Layers3,
    title: {
      en: "AI-native product systems",
      vi: "Hệ thống sản phẩm AI-native",
    },
    description: {
      en: "Structured context, reusable AI workflows, explicit human approval, versioned outputs, and model-aware interaction design.",
      vi: "Structured context, AI workflow tái sử dụng, human approval rõ ràng, versioned output và interaction design hiểu giới hạn của model.",
    },
  },
  {
    icon: ShieldCheck,
    title: {
      en: "Production architecture",
      vi: "Kiến trúc production",
    },
    description: {
      en: "Domain boundaries, data contracts, RBAC, reliable async states, service layers, and systems teams can maintain after handover.",
      vi: "Domain boundary, data contract, RBAC, async state tin cậy, service layer và hệ thống team có thể maintain sau bàn giao.",
    },
  },
  {
    icon: Users,
    title: {
      en: "Cross-functional delivery",
      vi: "Delivery đa chức năng",
    },
    description: {
      en: "Requirement clarification, FE/BE contract alignment, code review, QA collaboration, and technical handover.",
      vi: "Làm rõ yêu cầu, thống nhất contract FE/BE, code review, phối hợp QA và bàn giao kỹ thuật.",
    },
  },
] as const;

const CredibilitySection = () => {
  const { lang } = useLanguage();
  const ui = sectionCopy[lang];

  return (
    <section id="profile" aria-labelledby="profile-title" className="relative border-b border-border bg-card/35 py-20 md:py-28">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-16">
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono-code text-[11px] uppercase text-primary">01 / {ui.eyebrow}</p>
            <h2 id="profile-title" className="mt-5 max-w-xl text-3xl font-semibold leading-tight text-foreground md:text-5xl">
              {ui.title}
            </h2>
          </motion.div>
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:max-w-2xl lg:justify-self-end"
          >
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{ui.intro}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
              <span className="text-muted-foreground">{ui.fit}</span>
              <span className="h-px w-8 bg-primary" aria-hidden="true" />
              <span className="font-medium text-foreground">{ui.fitValue}</span>
            </div>
          </motion.div>
        </div>

        <div className="mt-14 grid border-y border-border lg:grid-cols-[1.08fr_0.92fr] md:mt-20">
          <div className="py-2 lg:border-r lg:border-border lg:pr-12">
            <p className="py-5 font-mono-code text-[10px] uppercase text-muted-foreground">{ui.ownership}</p>
            {ownershipAreas.map((area, index) => (
              <motion.article
                key={area.title.en}
                initial={false}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ delay: index * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="group grid gap-4 border-t border-border py-7 sm:grid-cols-[44px_1fr_auto] sm:items-start"
              >
                <span className="flex h-10 w-10 items-center justify-center border border-border text-primary transition-colors group-hover:border-primary">
                  <area.icon size={18} />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">{copy(area.title, lang)}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {copy(area.description, lang)}
                  </p>
                </div>
                <span className="hidden font-mono-code text-[10px] text-muted-foreground sm:block">0{index + 1}</span>
              </motion.article>
            ))}
            <a href="#projects" className="group inline-flex items-center gap-2 py-7 text-sm font-semibold text-foreground hover:text-primary">
              {ui.projectsLink}
              <ArrowDownRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>

          <div className="border-t border-border py-2 lg:border-t-0 lg:pl-12">
            <p className="py-5 font-mono-code text-[10px] uppercase text-muted-foreground">{ui.career}</p>
            {careerHighlights.slice(0, 3).map((item, index) => (
              <motion.article
                key={`${item.period}-${item.company}`}
                initial={false}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ delay: index * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="border-t border-border py-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-foreground">{item.company}</h3>
                  <span className="font-mono-code text-[10px] text-primary">{item.period}</span>
                </div>
                <p className="mt-2 text-sm font-medium text-accent">{copy(item.role, lang)}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy(item.summary, lang)}</p>
              </motion.article>
            ))}
            <a href="#experience" className="group inline-flex items-center gap-2 py-7 text-sm font-semibold text-foreground hover:text-primary">
              {ui.experienceLink}
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CredibilitySection;
