import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const portfolioLinks = [
  { name: "TTT Galaxy", url: "https://tttgalaxy.vercel.app/", year: 2025 },
  { name: "Tai Tran Dev", url: "https://tai-tran-dev.vercel.app", year: 2024 },
  { name: "Apps Center", url: "https://apps-center-nine.vercel.app/me", year: 2023 },
  { name: "Tai Tran Developer", url: "https://tai-tran-developer.vercel.app/", year: 2022 },
];

const Footer = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { t } = useLanguage();

  return (
    <motion.footer
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      className="py-12 px-4 border-t border-border"
    >
      <div className="max-w-6xl mx-auto">
        {/* Portfolio links */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 text-center font-mono-code">
            {t("footer.portfolios")}
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {portfolioLinks.map((link, i) => (
              <motion.a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -3, scale: 1.02 }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-secondary/50 border border-border hover:border-primary/30 hover:bg-secondary transition-all group"
              >
                <span className="text-xs font-mono-code text-primary/70">{link.year}</span>
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {link.name}
                </span>
                <ExternalLink size={12} className="text-muted-foreground/50 group-hover:text-primary transition-colors" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-1.5">
            © 2025 Tai.Tran Developer · {t("footer.madeWith")}
            <Heart size={14} className="text-primary fill-primary" />
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
