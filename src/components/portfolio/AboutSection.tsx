import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Clock, Code2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import profileImg from "@/assets/profile.jpg";
import AnimatedCounter from "./AnimatedCounter";
import TextReveal from "./TextReveal";
import { cn } from "@/lib/utils";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });
  const { t } = useLanguage();

  const stats = [
    { icon: MapPin, labelKey: "about.location.label", valueKey: "about.location.value" },
    { icon: Clock, labelKey: "about.experience.label", valueKey: "about.experience.value" },
    { icon: Code2, labelKey: "about.expertise.label", valueKey: "about.expertise.value" },
  ];

  return (
    <section id="about"
      className={cn(
        "relative h-[420px] overflow-visible min-[390px]:h-[480px]",
        "min-[430px]:h-[520px] sm:mt-0 sm:h-[760px] md:h-[980px] lg:h-[1560px] xl:h-[1848px]"
      )} ref={ref}>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gradient-primary">
            {t("about.title")}
          </h2>
          <motion.div
            className="w-20 h-1 bg-primary mx-auto rounded-full"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60, rotate: -5 }}
            animate={isInView ? { opacity: 1, x: 0, rotate: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
            className="md:col-span-2"
          >
            <div className="relative group">
              <div className="w-full aspect-[3/4] rounded-2xl overflow-hidden border border-glass-border transition-all duration-500 group-hover:border-primary/30 group-hover:shadow-[0_0_40px_-10px_hsl(var(--primary)/0.3)]">
                <motion.img
                  src={profileImg}
                  alt="Tài Trần"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                />
              </div>

              {/* Experience badge */}
              <motion.div
                className="absolute -bottom-4 -right-4 w-24 h-24 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center backdrop-blur-sm"
                initial={{ scale: 0, rotate: -20 }}
                animate={isInView ? { scale: 1, rotate: 0 } : {}}
                transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <div className="text-center">
                  <AnimatedCounter target={9} suffix="+" className="text-2xl font-bold text-primary" />
                  <p className="text-xs text-muted-foreground">{t("about.years")}</p>
                </div>
              </motion.div>

              {/* Projects badge */}
              <motion.div
                className="absolute -top-3 -left-3 px-4 py-2 rounded-lg bg-accent/10 border border-accent/30 backdrop-blur-sm"
                initial={{ scale: 0, rotate: 20 }}
                animate={isInView ? { scale: 1, rotate: 0 } : {}}
                transition={{ delay: 1, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="text-center">
                  <AnimatedCounter target={15} suffix="+" className="text-lg font-bold text-accent" />
                  <p className="text-xs text-muted-foreground">{t("about.projects")}</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
            className="md:col-span-3"
          >
            <TextReveal
              as="p"
              className="text-muted-foreground leading-relaxed mb-6 text-base md:text-lg"
              delay={0.5}
            >
              {t("about.desc1")}
            </TextReveal>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1 }}
              className="text-muted-foreground leading-relaxed mb-8 text-base"
            >
              {t("about.desc2")}
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.labelKey}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.15, type: "spring" }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="glass-card-hover p-4 flex items-center gap-3"
                >
                  <motion.div
                    className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center"
                    whileHover={{ rotate: 10, scale: 1.1 }}
                  >
                    <stat.icon size={18} className="text-primary" />
                  </motion.div>
                  <div>
                    <p className="text-xs text-muted-foreground">{t(stat.labelKey)}</p>
                    <p className="text-sm font-medium text-foreground">{t(stat.valueKey)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
