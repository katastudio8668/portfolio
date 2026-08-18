import { motion } from "framer-motion";
import { Braces, Layers3, ShieldCheck, Workflow } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { capabilityGroups, copy } from "@/data/portfolio";

const labels = {
  en: {
    eyebrow: "Capabilities",
    title: "AI-native product engineering, backed by production depth.",
    intro:
      "The differentiator is not an AI tool list. It is the ability to combine model-aware workflows with product architecture, reliable states, security, and delivery discipline.",
    stack: "Working stack",
  },
  vi: {
    eyebrow: "Năng lực",
    title: "AI-native product engineering trên nền tảng production vững chắc.",
    intro:
      "Điểm khác biệt không nằm ở danh sách AI tool. Nó nằm ở khả năng kết hợp model-aware workflow với product architecture, reliable state, security và kỷ luật delivery.",
    stack: "Công nghệ sử dụng",
  },
} as const;

const groupIcons = [Braces, Layers3, ShieldCheck, Workflow];

const workingStack = [
  ["AI product", "Workflow design", "Structured context", "Human review", "Evaluation-ready UX"],
  ["Core frontend", "React", "Next.js App Router", "TypeScript", "React Native"],
  ["State & API", "TanStack Query", "Redux", "MobX", "REST / OpenAPI"],
  ["Backend & data", "NestJS", ".NET Core", "PostgreSQL", "Supabase"],
  ["Delivery", "GitHub / GitLab", "Docker", "Vercel", "Google Cloud"],
] as const;

const SkillsSection = () => {
  const { lang } = useLanguage();
  const ui = labels[lang];

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative border-b border-border bg-background py-20 md:py-28">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-16">
          <div>
            <p className="font-mono-code text-[11px] uppercase text-primary">04 / {ui.eyebrow}</p>
            <h2 id="skills-title" className="mt-5 max-w-xl text-3xl font-semibold leading-tight text-foreground md:text-5xl">
              {ui.title}
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground lg:justify-self-end md:text-lg">{ui.intro}</p>
        </div>

        <div className="mt-14 grid border-y border-border md:grid-cols-2 md:mt-20">
          {capabilityGroups.map((group, index) => {
            const Icon = groupIcons[index];
            return (
              <motion.article
                key={group.label.en}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: (index % 2) * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative min-h-[300px] border-b border-border p-7 transition-colors hover:bg-card/50 md:p-9 ${
                  index % 2 === 0 ? "md:border-r" : ""
                } ${index > 1 ? "md:border-b-0" : ""}`}
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center border border-border text-primary transition-colors group-hover:border-primary">
                    <Icon size={19} />
                  </span>
                  <span className="font-mono-code text-[10px] text-muted-foreground">0{index + 1}</span>
                </div>
                <h3 className="mt-10 text-2xl font-semibold text-foreground">{copy(group.label, lang)}</h3>
                <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-3">
                  {group.items.map((item) => (
                    <span key={item} className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-foreground/80">
                      <span className="mt-2 h-px w-3 shrink-0 bg-primary" aria-hidden="true" />
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-20 md:mt-28">
          <p className="font-mono-code text-[10px] uppercase text-muted-foreground">{ui.stack}</p>
          <div className="mt-5 grid border-y border-border sm:grid-cols-2 lg:grid-cols-5">
            {workingStack.map(([group, ...items]) => (
              <div key={group} className="border-b border-border px-0 py-6 sm:px-5 lg:border-b-0 lg:border-r lg:last:border-r-0">
                <p className="text-sm font-semibold text-primary">{group}</p>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
