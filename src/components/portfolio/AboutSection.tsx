import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Clock, Code2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import profileImg from "@/assets/profile.jpg";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  return (
    <section id="about" className="section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gradient-primary">
            {t("about.title")}
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:col-span-2"
          >
            <div className="relative">
              <div className="w-full aspect-[3/4] rounded-2xl overflow-hidden border border-glass-border">
                <img src={profileImg} alt="Tài Trần" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center backdrop-blur-sm">
                <div className="text-center">
                  <span className="text-2xl font-bold text-primary">9+</span>
                  <p className="text-xs text-muted-foreground">{t("about.years")}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="md:col-span-3"
          >
            <p className="text-muted-foreground leading-relaxed mb-6 text-base md:text-lg">
              {t("about.desc1")}
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 text-base">
              {t("about.desc2")}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-card p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MapPin size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{t("about.location.label")}</p>
                  <p className="text-sm font-medium text-foreground">{t("about.location.value")}</p>
                </div>
              </div>
              <div className="glass-card p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Clock size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{t("about.experience.label")}</p>
                  <p className="text-sm font-medium text-foreground">{t("about.experience.value")}</p>
                </div>
              </div>
              <div className="glass-card p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Code2 size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{t("about.expertise.label")}</p>
                  <p className="text-sm font-medium text-foreground">{t("about.expertise.value")}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
