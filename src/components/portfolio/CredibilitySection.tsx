import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Boxes, Gauge, ShieldCheck, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const proofMetrics = [
  { value: "9+", labelKey: "proof.metric.years", detailKey: "proof.metric.years.detail" },
  { value: "7", labelKey: "proof.metric.team", detailKey: "proof.metric.team.detail" },
  { value: "400+", labelKey: "proof.metric.scale", detailKey: "proof.metric.scale.detail" },
  { value: "6d", labelKey: "proof.metric.mvp", detailKey: "proof.metric.mvp.detail" },
];

const trustAnchors = [
  { icon: Boxes, titleKey: "proof.anchor.saas.title", descKey: "proof.anchor.saas.desc" },
  { icon: ShieldCheck, titleKey: "proof.anchor.rbac.title", descKey: "proof.anchor.rbac.desc" },
  { icon: Gauge, titleKey: "proof.anchor.performance.title", descKey: "proof.anchor.performance.desc" },
  { icon: Users, titleKey: "proof.anchor.lead.title", descKey: "proof.anchor.lead.desc" },
];

const CredibilitySection = () => {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="proof-title"
      className="relative px-4 md:px-8 -mt-16 md:-mt-24 pb-16"
    >
      <div className="max-w-6xl mx-auto relative z-20">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="border border-glass-border/70 bg-background/80 backdrop-blur-xl shadow-[0_28px_90px_-45px_hsl(var(--primary)/0.8)] rounded-lg overflow-hidden"
        >
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-glass-border/60">
              <div className="flex items-center gap-2 text-primary mb-4">
                <BadgeCheck size={18} />
                <span className="font-mono-code text-xs uppercase tracking-[0.28em]">
                  {t("proof.eyebrow")}
                </span>
              </div>
              <h2 id="proof-title" className="text-2xl md:text-4xl font-bold text-foreground leading-tight">
                {t("proof.title")}
              </h2>
              <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                {t("proof.subtitle")}
              </p>
              <a
                href="#projects"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-primary transition-colors"
              >
                {t("proof.cta")}
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="p-4 md:p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                {proofMetrics.map((metric, index) => (
                  <motion.div
                    key={metric.labelKey}
                    initial={false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + index * 0.06, duration: 0.35 }}
                    className="rounded-md bg-secondary/40 border border-border/70 px-4 py-4 min-h-[132px]"
                  >
                    <div className="text-3xl font-bold text-primary">{metric.value}</div>
                    <div className="mt-2 text-xs font-semibold text-foreground">{t(metric.labelKey)}</div>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                      {t(metric.detailKey)}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {trustAnchors.map((anchor, index) => (
                  <motion.div
                    key={anchor.titleKey}
                    initial={false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.28 + index * 0.06, duration: 0.35 }}
                    className="rounded-md border border-border/70 bg-card/45 p-4 flex gap-3 min-h-[118px]"
                  >
                    <div className="w-10 h-10 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                      <anchor.icon size={18} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">{t(anchor.titleKey)}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t(anchor.descKey)}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CredibilitySection;
