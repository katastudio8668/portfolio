import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { candidateProfile, copy } from "@/data/portfolio";

const Footer = () => {
  const { lang } = useLanguage();

  return (
    <footer className="border-t border-border bg-background px-5 py-8 md:px-8">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-sm font-semibold text-foreground">{candidateProfile.brand}</p>
          <p className="mt-1 text-xs text-muted-foreground">{copy(candidateProfile.name, lang)} / {copy(candidateProfile.role, lang)}</p>
        </div>
        <div className="flex items-center justify-between gap-6 sm:justify-end">
          <p className="font-mono-code text-[10px] text-muted-foreground">© 2026 / Vietnam</p>
          <a href="#home" className="icon-link" title="Back to top" aria-label="Back to top">
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
