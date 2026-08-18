import { AnimatePresence, motion, useReducedMotion, useScroll } from "framer-motion";
import { Globe2, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { id: "home", href: "#home", label: { en: "Home", vi: "Trang chủ" } },
  { id: "projects", href: "#projects", label: { en: "Work", vi: "Dự án" } },
  { id: "experience", href: "#experience", label: { en: "Experience", vi: "Kinh nghiệm" } },
  { id: "skills", href: "#skills", label: { en: "Capabilities", vi: "Năng lực" } },
  { id: "contact", href: "#contact", label: { en: "Contact", vi: "Liên hệ" } },
] as const;

const Navbar = () => {
  const { lang, setLang } = useLanguage();
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: [0, 0.1, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [mobileOpen]);

  return (
    <motion.header
      initial={reducedMotion ? false : { y: -72 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/88 backdrop-blur-xl"
    >
      <nav className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-5 md:h-[72px] md:px-8" aria-label="Primary navigation">
        <a href="#home" className="group flex items-center gap-4" onClick={() => setMobileOpen(false)}>
          <span className="font-display text-xs font-semibold text-foreground transition-colors group-hover:text-primary lg:text-sm">LẬP TRÌNH THIÊN ĐẠO</span>
          <span className="hidden h-4 w-px bg-border lg:block" aria-hidden="true" />
          <span className="hidden font-mono-code text-[9px] uppercase text-muted-foreground xl:block">AI-native Engineer / Product Builder</span>
        </a>

        <div className="hidden items-center md:flex">
          <div className="flex items-center">
            {navItems.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative px-3 py-3 text-xs font-medium transition-colors lg:px-4 ${
                    active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label[lang]}
                  <span className={`absolute inset-x-3 -bottom-[13px] h-px bg-primary transition-transform lg:inset-x-4 ${active ? "scale-x-100" : "scale-x-0"}`} />
                </a>
              );
            })}
          </div>
          <div className="ml-3 flex items-center gap-1 border-l border-border pl-3">
            <button
              type="button"
              onClick={() => setLang(lang === "vi" ? "en" : "vi")}
              className="inline-flex h-9 items-center gap-1.5 border border-transparent px-2 text-xs text-muted-foreground transition-colors hover:border-border hover:text-foreground"
              aria-label={lang === "vi" ? "Switch to English" : "Chuyển sang tiếng Việt"}
            >
              <Globe2 size={14} />
              <span className="font-mono-code text-[10px] uppercase">{lang}</span>
            </button>
            <ThemeToggle className="!rounded-none" />
          </div>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <button
            type="button"
            onClick={() => setLang(lang === "vi" ? "en" : "vi")}
            className="inline-flex h-9 items-center gap-1.5 px-2 text-muted-foreground"
            aria-label={lang === "vi" ? "Switch to English" : "Chuyển sang tiếng Việt"}
          >
            <Globe2 size={14} />
            <span className="font-mono-code text-[10px] uppercase">{lang}</span>
          </button>
          <ThemeToggle className="!rounded-none" />
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center text-foreground"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <motion.div className="absolute inset-x-0 bottom-0 h-px origin-left bg-primary" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={reducedMotion ? false : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-16 h-[calc(100svh-4rem)] border-t border-border bg-background px-5 py-8 md:hidden"
          >
            <div className="flex h-full flex-col">
              <div className="border-t border-border">
                {navItems.map((item, index) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-center justify-between border-b border-border py-5"
                  >
                    <span className="text-2xl font-semibold text-foreground transition-colors group-hover:text-primary">{item.label[lang]}</span>
                    <span className="font-mono-code text-[10px] text-primary">0{index + 1}</span>
                  </a>
                ))}
              </div>
              <div className="mt-auto border-t border-border pt-5">
                <p className="text-sm font-medium text-foreground">Lập Trình Thiên Đạo / Tài Trần</p>
                <p className="mt-1 text-xs text-muted-foreground">AI-native Software Engineer / Product Builder</p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
