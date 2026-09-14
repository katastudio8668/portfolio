import { AnimatePresence, motion, useReducedMotion, useScroll } from "framer-motion";
import { Globe2, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { id: "profile", href: "#profile", index: "01", label: { en: "Systems", vi: "Hệ thống" } },
  { id: "projects", href: "#projects", index: "02", label: { en: "Case Studies", vi: "Case Study" } },
  { id: "experience", href: "#experience", index: "03", label: { en: "Trajectory", vi: "Hành trình" } },
  { id: "contact", href: "#contact", index: "04", label: { en: "Contact", vi: "Liên hệ" } },
] as const;

const Navbar = () => {
  const { lang, setLang } = useLanguage();
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const [activeSection, setActiveSection] = useState("profile");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.id)).filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-18% 0px -68% 0px", threshold: [0, .1, .25, .5] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMobileOpen(false); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [mobileOpen]);

  return (
    <motion.header
      initial={reducedMotion ? false : { y: -64 }}
      animate={{ y: 0 }}
      transition={{ duration: .45, ease: [.22, 1, .36, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-[#1f242e] bg-[#0b0d11]/85 backdrop-blur-xl"
    >
      <nav className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:px-8 xl:px-0" aria-label="Primary navigation">
        <a href="#home" className="flex min-w-0 items-center gap-4" onClick={() => setMobileOpen(false)}>
          <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[.08em] text-foreground">TÀI TRẦN</span>
          <span className="hidden h-4 w-px bg-[#28303e] lg:block" aria-hidden="true" />
          <span className="hidden items-center gap-2 font-mono-code text-[9px] uppercase tracking-[.08em] text-[#9ca3af] lg:inline-flex">
            <span className="status-dot h-1.5 w-1.5 rounded-full bg-[#22c55e]" aria-hidden="true" />
            Available for high-leverage builds
          </span>
        </a>

        <div className="hidden items-center md:flex">
          <div className="flex items-center">
            {navItems.map((item) => {
              const active = activeSection === item.id;
              return (
                <a key={item.id} href={item.href} className={`group relative flex items-center gap-2 px-3 py-5 font-mono-code text-[10px] uppercase tracking-[.06em] transition-colors ${active ? "text-primary" : "text-[#9ca3af] hover:text-foreground"}`}>
                  <span className="text-[9px] text-[#606979]">{item.index}</span>
                  <span>{item.label[lang]}</span>
                  <span className={`absolute inset-x-3 bottom-0 h-px bg-primary transition-transform ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                </a>
              );
            })}
          </div>
          <div className="ml-2 flex items-center gap-0 border-l border-[#1f242e] pl-2">
            <button type="button" onClick={() => setLang(lang === "vi" ? "en" : "vi")} className="inline-flex h-9 items-center gap-1.5 px-2 text-[#9ca3af] transition-colors hover:text-foreground" aria-label={lang === "vi" ? "Switch to English" : "Chuyển sang tiếng Việt"}>
              <Globe2 size={13} />
              <span className="font-mono-code text-[9px] uppercase">{lang}</span>
            </button>
            <ThemeToggle className="!rounded-none !border-0 !bg-transparent" />
          </div>
        </div>

        <div className="flex items-center md:hidden">
          <button type="button" onClick={() => setLang(lang === "vi" ? "en" : "vi")} className="inline-flex h-9 items-center gap-1.5 px-2 text-[#9ca3af]" aria-label={lang === "vi" ? "Switch to English" : "Chuyển sang tiếng Việt"}>
            <Globe2 size={13} /><span className="font-mono-code text-[9px] uppercase">{lang}</span>
          </button>
          <ThemeToggle className="!rounded-none !border-0 !bg-transparent" />
          <button type="button" onClick={() => setMobileOpen((open) => !open)} className="inline-flex h-10 w-10 items-center justify-center text-foreground" aria-expanded={mobileOpen} aria-controls="mobile-navigation" aria-label={mobileOpen ? "Close navigation" : "Open navigation"}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <motion.div className="absolute inset-x-0 bottom-0 h-px origin-left bg-primary/70" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div id="mobile-navigation" initial={reducedMotion ? false : { opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .2 }} className="fixed inset-x-0 top-16 h-[calc(100svh-4rem)] border-t border-[#1f242e] bg-[#0b0d11] px-5 py-6 md:hidden">
            <div className="flex h-full flex-col">
              <div className="border-t border-[#1f242e]">
                {navItems.map((item) => (
                  <a key={item.id} href={item.href} onClick={() => setMobileOpen(false)} className="group grid grid-cols-[42px_1fr] items-center border-b border-[#1f242e] py-5">
                    <span className="font-mono-code text-[10px] text-primary">{item.index}</span>
                    <span className="font-display text-3xl text-foreground transition-colors group-hover:text-primary">{item.label[lang]}</span>
                  </a>
                ))}
              </div>
              <div className="mt-auto border-t border-[#1f242e] pt-5 font-mono-code text-[10px] uppercase tracking-[.08em] text-[#606979]">
                AI-native software engineer / product builder
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
