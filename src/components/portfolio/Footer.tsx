import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { t } = useLanguage();

  return (
    <motion.footer
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      className="py-8 px-4 border-t border-border"
    >
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm text-muted-foreground flex items-center justify-center gap-1.5">
          © 2025 Tai.Tran Developer · {t("footer.madeWith")}
          <Heart size={14} className="text-primary fill-primary" />
        </p>
      </div>
    </motion.footer>
  );
};

export default Footer;
