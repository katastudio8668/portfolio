import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, Globe, MapPin, Send } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const contactInfo = [
    {
      icon: Mail,
      labelKey: "contact.email",
      value: "thanhtai.itwork@gmail.com",
      href: "mailto:thanhtai.itwork@gmail.com",
    },
    {
      icon: Phone,
      labelKey: "contact.phone",
      value: "+84 97 282 8264",
      href: "tel:+84972828264",
    },
    {
      icon: Globe,
      labelKey: "contact.portfolio",
      value: "tttgalaxy.vercel.app",
      href: "https://tttgalaxy.vercel.app/",
    },
    {
      icon: MapPin,
      labelKey: "contact.address",
      valueKey: "contact.address.value",
      href: null as string | null,
    },
  ];

  return (
    <section id="contact" className="section-padding" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gradient-primary">
            {t("contact.title")}
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground text-lg">{t("contact.subtitle")}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {contactInfo.map((item, index) => (
            <motion.div
              key={item.labelKey}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="glass-card-hover p-6 flex items-center gap-4 block group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <item.icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">{t(item.labelKey)}</p>
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                      {item.value}
                    </p>
                  </div>
                </a>
              ) : (
                <div className="glass-card p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <item.icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">{t(item.labelKey)}</p>
                    <p className="text-sm font-medium text-foreground">
                      {item.valueKey ? t(item.valueKey) : item.value}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="flex justify-center gap-4">
            <a
              href="https://t.me/kakashi0506"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center hover:bg-primary/20 hover:border-primary/30 border border-transparent transition-all"
              title="Telegram"
            >
              <Send size={18} className="text-muted-foreground" />
            </a>
            <a
              href="https://zalo.me/0972828264"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center hover:bg-primary/20 hover:border-primary/30 border border-transparent transition-all text-sm font-bold text-muted-foreground"
              title="Zalo"
            >
              Z
            </a>
            <a
              href="https://m.me/476522792200296"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center hover:bg-primary/20 hover:border-primary/30 border border-transparent transition-all"
              title="Messenger"
            >
              <Mail size={18} className="text-muted-foreground" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
