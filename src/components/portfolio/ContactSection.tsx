import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { candidateProfile, copy } from "@/data/portfolio";

const labels = {
  en: {
    eyebrow: "Contact",
    title: "Need someone to own the complex frontend?",
    intro:
      "I work best on SaaS and operational products where architecture, data states, permissions, and delivery quality all matter.",
    start: "Start a conversation",
    profile: "Candidate profile",
    role: "Role",
    focus: "Focus",
    location: "Location",
    experience: "Experience",
    years: "years",
    telegram: "Telegram",
    zalo: "Zalo",
    messenger: "Messenger",
  },
  vi: {
    eyebrow: "Liên hệ",
    title: "Bạn cần người phụ trách phần frontend phức tạp?",
    intro:
      "Tôi phù hợp nhất với SaaS và sản phẩm vận hành, nơi kiến trúc, trạng thái dữ liệu, phân quyền và chất lượng delivery đều quan trọng.",
    start: "Bắt đầu trao đổi",
    profile: "Hồ sơ ứng viên",
    role: "Vai trò",
    focus: "Chuyên môn",
    location: "Địa điểm",
    experience: "Kinh nghiệm",
    years: "năm",
    telegram: "Telegram",
    zalo: "Zalo",
    messenger: "Messenger",
  },
} as const;

const ContactSection = () => {
  const { lang } = useLanguage();
  const reducedMotion = useReducedMotion();
  const ui = labels[lang];

  const profileRows = [
    [ui.role, copy(candidateProfile.role, lang)],
    [ui.focus, copy(candidateProfile.focus, lang)],
    [ui.location, copy(candidateProfile.location, lang)],
    [ui.experience, `${candidateProfile.experienceYears} ${ui.years}`],
  ];

  const socialLinks = [
    { href: "https://t.me/kakashi0506", label: ui.telegram, icon: Send },
    { href: "https://zalo.me/0972828264", label: ui.zalo, icon: MessageCircle },
    { href: "https://m.me/476522792200296", label: ui.messenger, icon: MessageCircle },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="contact-lines absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1360px] gap-14 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono-code text-[11px] uppercase text-primary-foreground/65">05 / {ui.eyebrow}</p>
          <h2 id="contact-title" className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.04] md:text-6xl lg:text-7xl">
            {ui.title}
          </h2>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-primary-foreground/75 md:text-lg">{ui.intro}</p>

          <div className="mt-10">
            <p className="font-mono-code text-[10px] uppercase text-primary-foreground/55">{ui.start}</p>
            <a
              href={`mailto:${candidateProfile.email}`}
              className="group mt-3 inline-flex max-w-full items-center gap-3 border-b-2 border-primary-foreground pb-2 text-xl font-semibold md:text-3xl"
            >
              <Mail size={22} className="shrink-0" />
              <span className="break-all">{candidateProfile.email}</span>
              <ArrowUpRight size={22} className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href={`tel:${candidateProfile.phone.replaceAll(" ", "")}`} className="contact-action">
              <Phone size={16} />
              {candidateProfile.phone}
            </a>
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="contact-icon" title={link.label} aria-label={link.label}>
                <link.icon size={17} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ delay: 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="border-y border-primary-foreground/30 lg:border-l lg:border-y-0 lg:pl-12"
        >
          <p className="py-5 font-mono-code text-[10px] uppercase text-primary-foreground/55">{ui.profile}</p>
          <div>
            {profileRows.map(([label, value]) => (
              <div key={label} className="grid gap-2 border-t border-primary-foreground/25 py-5 sm:grid-cols-[90px_1fr] sm:gap-5">
                <span className="font-mono-code text-[9px] uppercase text-primary-foreground/55">{label}</span>
                <span className="text-sm font-medium leading-relaxed">{value}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 border-t border-primary-foreground/25 py-5 text-sm">
            <MapPin size={15} />
            {copy(candidateProfile.location, lang)}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
