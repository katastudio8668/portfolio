import { createContext, useContext, useState, ReactNode } from "react";

export type Language = "vi" | "en";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  vi: {
    // Navbar
    "nav.home": "Trang Chủ",
    "nav.about": "Giới Thiệu",
    "nav.skills": "Kỹ Năng",
    "nav.projects": "Dự Án",
    "nav.experience": "Kinh Nghiệm",
    "nav.contact": "Liên Hệ",

    // Hero
    "hero.greeting": "Xin chào, tôi là",
    "hero.name": "Tài Trần",
    "hero.title": "Senior Web Developer",
    "hero.subtitle":
      "Frontend Engineer với 9+ năm kinh nghiệm xây dựng ứng dụng web hiệu suất cao, kiến trúc có khả năng mở rộng và giao diện người dùng chuyên nghiệp.",
    "hero.vibe.pitch":
      "Bạn vibe code, bug tràn lan và bạn không thể tiếp tục sửa hay cải thiện. Liên hệ mình, mình chuyên gia giúp bạn cải thiện vibe code đã bị rối.",
    "hero.cta.projects": "Xem Dự Án",
    "hero.cta.contact": "Liên Hệ Ngay",

    // About
    "about.title": "Về Tôi",
    "about.desc1":
      "Frontend Engineer với 9+ năm kinh nghiệm xây dựng ứng dụng web hiệu suất cao, kiến trúc có khả năng mở rộng và UI cho developers. Chuyên sâu về TypeScript, React, Next.js, hệ thống monorepo, design systems, micro-services và tối ưu hiệu suất.",
    "about.desc2":
      "Tôi có khả năng thiết kế và xây dựng ứng dụng web từ database design (PostgreSQL) đến tạo APIs với kiến trúc microservice (NestJS) và phát triển client-side với ReactJS. Ngoài ra, tôi có thể triển khai ứng dụng trên Google Cloud, Vercel, và Docker.",
    "about.location.label": "Địa điểm",
    "about.location.value": "Đắk Nông, VN",
    "about.experience.label": "Kinh nghiệm",
    "about.experience.value": "9+ Năm",
    "about.expertise.label": "Chuyên môn",
    "about.expertise.value": "Full-stack",
    "about.years": "Năm KN",
    "about.projects": "Dự Án",

    // Hero stats
    "hero.stat.years": "Năm Kinh Nghiệm",
    "hero.stat.projects": "Dự Án",
    "hero.stat.team": "Team Lớn Nhất",

    // Skills
    "skills.title": "Kỹ Năng Chính",
    "skills.frontend": "Frontend",
    "skills.architecture": "Kiến Trúc",
    "skills.performance": "Hiệu Suất",
    "skills.state": "Quản Lý State",
    "skills.design": "Design Systems",
    "skills.backend": "Backend & DB",
    "skills.realtime": "Dữ Liệu & Real-Time",
    "skills.devops": "DevOps & Tools",

    // Projects
    "projects.title": "Dự Án",
    "projects.filter.all": "Tất Cả",
    "projects.filter.web": "Web",
    "projects.filter.mobile": "Di Động",
    "projects.filter.blockchain": "Blockchain",
    "projects.filter.ai": "AI",
    "projects.status.developing": "Đang Phát Triển",
    "projects.status.completed": "Hoàn Thành",
    "projects.status.paused": "Tạm Dừng",
    "projects.status.practice": "Thực Hành",

    // Experience
    "experience.title": "Kinh Nghiệm",
    "experience.present": "Hiện tại",

    // Contact
    "contact.title": "Liên Hệ",
    "contact.subtitle": "Hãy cùng xây dựng điều tuyệt vời",
    "contact.email": "Email",
    "contact.phone": "Điện thoại",
    "contact.portfolio": "Portfolio",
    "contact.address": "Địa chỉ",
    "contact.address.value": "Đắk Nông – Lâm Đồng, Việt Nam",

    // Footer
    "footer.madeWith": "Made with",
    "footer.portfolios": "Các Portfolio Trước Đây",

    // Project descriptions
    "project.xeleb.desc":
      "Landing page cho nền tảng biến Social Profiles thành AI Influencers. Thiết kế hiện đại với hiệu ứng parallax, floating elements.",
    "project.kata.desc":
      "Trang landing và booking cho studio Kata Makeup. UI hiện đại, SEO tối ưu và tích hợp booking.",
    "project.kataShop.desc":
      "Website quản lý thuê quần áo + showroom chọn đồ online. Bản v1 hoàn thành sau 6 ngày với AI hỗ trợ (Vibe code), gồm inventory, đơn thuê, thanh toán, phân quyền và trang showroom public.",
    "project.auvenir.desc":
      "Hệ thống hỗ trợ kế toán viên thực hiện quy trình kiểm toán. Quản lý rủi ro và quy trình kiểm toán với team 400+ người.",
    "project.flymore.desc":
      "Nền tảng e-commerce chuyên bán linh kiện máy bay lớn. Hệ thống đấu giá tự động và tính toán giá tối ưu.",
    "project.0xtool.desc":
      "Công cụ phân tích on-chain với Safety Checklist, Smart Money và Trading Strategy. Nhận $200K tài trợ từ Google Cloud.",
    "project.goat.desc":
      "Trung tâm mini-game trên Telegram: Wheel of Lottery, Up & Down, Trust Battle, Goat Tap. Tích hợp blockchain token.",
    "project.command.desc":
      "Dashboard Command Center cho quản lý bệnh viện. Quản lý thông tin bệnh nhân nội/ngoại trú.",
    "project.titan.desc":
      "Dự án xây dựng core codebase làm backbone cho tất cả sản phẩm tương lai. Modular, monorepo, private registry.",
    "project.finance.desc":
      "Ứng dụng quản lý tài chính cá nhân với bản web và mobile (Google Play).",
    "project.cms.desc":
      "Hệ thống CMS/UMS quản lý ứng dụng TTT Galaxy với RBAC và dashboard số liệu.",
    "project.seoleo.desc":
      "Landing page giới thiệu giải pháp blockchain SEOLEO với branding và animate on scroll.",
    "project.4ward.desc":
      "Trang giới thiệu nền tảng AI 4Ward với AI theme và gradient động.",
    "project.nixus.desc":
      "Landing page Nixus AI với giao diện sci-fi, hiệu ứng Lottie và CTA rõ ràng.",
    "project.vnmap.desc":
      "Bản đồ lịch sử Việt Nam tương tác với dữ liệu lịch sử chi tiết.",
    "project.maestro.desc":
      "Hệ thống quản lý lịch trình và sự kiện cho người nổi tiếng. Team 20 người.",
    "project.vouucac.desc":
      "Nền tảng đọc truyện online Tinh Văn Các với giao diện cổ phong. Có ứng dụng trên Google Play.",
    "project.anspa.desc":
      "Hệ thống đặt lịch hẹn online cho AN's Spa với đa ngôn ngữ (VI, EN, JP, KR), quản lý 3 chi nhánh.",
    "project.thanso.desc":
      "Nền tảng tra cứu thần số học online, bán sách & khóa học. Tích hợp blog và e-commerce.",

    // Experience descriptions
    "exp.freelance2024.role": "Senior Frontend / Full-stack Engineer",
    "exp.freelance2024.d1": "Phát triển giao diện AI assistant & landing page (Xeleb)",
    "exp.freelance2024.d2": "Phát triển hệ thống CMS/UMS và quản lý nội dung",
    "exp.freelance2024.d3": "Phát triển giao diện ứng dụng blockchain & mini-game Telegram",
    "exp.freelance2024.d4": "Phát triển landing page thương hiệu (Kata Makeup)",

    "exp.titan2023.role": "Full-stack Developer",
    "exp.titan2023.d1": "Kỹ sư chính cho Auvenir, Flymore, Titan Core",
    "exp.titan2023.d2": "Phát triển cả frontend (ReactJS, Mantine) & backend (NestJS, .Net)",
    "exp.titan2023.d3": "Dẫn dắt nhóm FE 6 thành viên, code review & provide solutions",

    "exp.freelance2022.role": "Frontend Developer",
    "exp.freelance2022.d1": "Phát triển 0xtool - on-chain analytics ($200K Google Cloud funding)",
    "exp.freelance2022.d2": "Xây dựng landing pages cho các dự án blockchain: SEOLEO, 4Ward AI, Nixus",

    "exp.isofh.role": "Frontend Developer",
    "exp.isofh.d1": "Xây dựng dashboard Command Center cho quản lý bệnh viện",
    "exp.isofh.d2": "Phát triển UI quản lý nguồn lực y tế",
    "exp.isofh.d3": "Cải thiện thời gian tải và phản hồi tương tác",

    "exp.titan2019.role": "Full-stack Developer",
    "exp.titan2019.d1": "Phát triển Auvenir - hệ thống kiểm toán với team 400+ người",
    "exp.titan2019.d2": "Xây dựng cả frontend (ReactJS) & backend (.Net Core)",
    "exp.titan2019.d3": "Triển khai microservices, Docker containerization",

    "exp.kolab.role": "Frontend Developer",
    "exp.kolab.d1": "Phát triển Maestro - hệ thống quản lý lịch trình cho người nổi tiếng",
    "exp.kolab.d2": "Làm việc trong team 20 người với ReactJS & Redux",

    "exp.citynow.role": "Full-stack Developer",
    "exp.citynow.d1": "Phát triển Swallow - nền tảng môi giới việc làm & du học Nhật Bản",
    "exp.citynow.d2": "Full-stack với ReactJS, ScalaJS, PostgreSQL",

    "exp.gameloft.role": "Game Developer",
    "exp.gameloft.d1": "Phát triển game và bắt đầu sự nghiệp lập trình chuyên nghiệp",

    "exp.university.company": "ĐH Khoa học Tự nhiên TP.HCM",
    "exp.university.role": "Cử nhân Công nghệ Phần mềm",
    "exp.university.d1": "Bachelor of Software Technology",
    "exp.university.d2": "Ho Chi Minh City University of Science",
  },
  en: {
    // Navbar
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.contact": "Contact",

    // Hero
    "hero.greeting": "Hello, I'm",
    "hero.name": "Tai Tran",
    "hero.title": "Senior Web Developer",
    "hero.subtitle":
      "Frontend Engineer with 9+ years of experience building high-performance web applications, scalable architecture, and professional user interfaces.",
    "hero.vibe.pitch":
      "You're vibe coding, bugs everywhere, and you can't keep fixing or improving it. Contact me - I specialize in untangling messy vibe code.",
    "hero.cta.projects": "View Projects",
    "hero.cta.contact": "Contact Me",

    // About
    "about.title": "About Me",
    "about.desc1":
      "Frontend Engineer with 9+ years of experience building high-performance web apps, scalable architecture, and developer-focused UI. Specialized in TypeScript, React, Next.js, monorepo systems, design systems, micro-services, and performance optimization.",
    "about.desc2":
      "I can design and build web applications from database design (PostgreSQL) to creating APIs with microservice architecture (NestJS) and developing client-side with ReactJS. Additionally, I can deploy applications on Google Cloud, Vercel, and Docker.",
    "about.location.label": "Location",
    "about.location.value": "Dak Nong, VN",
    "about.experience.label": "Experience",
    "about.experience.value": "9+ Years",
    "about.expertise.label": "Expertise",
    "about.expertise.value": "Full-stack",
    "about.years": "Years Exp",
    "about.projects": "Projects",

    // Hero stats
    "hero.stat.years": "Years Experience",
    "hero.stat.projects": "Projects",
    "hero.stat.team": "Largest Team",

    // Skills
    "skills.title": "Core Skills",
    "skills.frontend": "Frontend",
    "skills.architecture": "Architecture",
    "skills.performance": "Performance",
    "skills.state": "State Management",
    "skills.design": "Design Systems",
    "skills.backend": "Backend & DB",
    "skills.realtime": "Data & Real-Time",
    "skills.devops": "DevOps & Tools",

    // Projects
    "projects.title": "Projects",
    "projects.filter.all": "All",
    "projects.filter.web": "Web",
    "projects.filter.mobile": "Mobile",
    "projects.filter.blockchain": "Blockchain",
    "projects.filter.ai": "AI",
    "projects.status.developing": "In Development",
    "projects.status.completed": "Completed",
    "projects.status.paused": "Paused",
    "projects.status.practice": "Practice",

    // Experience
    "experience.title": "Experience",
    "experience.present": "Present",

    // Contact
    "contact.title": "Contact",
    "contact.subtitle": "Let's build something amazing together",
    "contact.email": "Email",
    "contact.phone": "Phone",
    "contact.portfolio": "Portfolio",
    "contact.address": "Address",
    "contact.address.value": "Dak Nong – Lam Dong, Vietnam",

    // Footer
    "footer.madeWith": "Made with",
    "footer.portfolios": "Previous Portfolios",

    // Project descriptions
    "project.xeleb.desc":
      "Landing page for a platform that turns Social Profiles into AI Influencers. Modern design with parallax effects and floating elements.",
    "project.kata.desc":
      "Landing and booking page for Kata Makeup studio. Modern UI, optimized SEO, and integrated booking system.",
    "project.kataShop.desc":
      "Clothing rental management + online showroom platform. V1 was delivered in 6 days with AI-assisted development (Vibe code), including inventory, rental orders, payments, RBAC, and a public showroom page.",
    "project.auvenir.desc":
      "Audit management system for accountants. Risk management and audit process management with a 400+ person team.",
    "project.flymore.desc":
      "E-commerce platform for large aircraft spare parts. Automated auction system with optimal pricing calculations.",
    "project.0xtool.desc":
      "On-chain analytics tool with Safety Checklist, Smart Money, and Trading Strategy. Secured $200K from Google Cloud.",
    "project.goat.desc":
      "Telegram mini-game center: Wheel of Lottery, Up & Down, Trust Battle, Goat Tap. Blockchain token integration.",
    "project.command.desc":
      "Command Center dashboard for hospital management. Managing inpatient and outpatient information.",
    "project.titan.desc":
      "Core codebase project as backbone for all future products. Modular, monorepo, private registry.",
    "project.finance.desc":
      "Personal finance management app with web and mobile versions (Google Play).",
    "project.cms.desc":
      "CMS/UMS system for TTT Galaxy app management with RBAC and analytics dashboard.",
    "project.seoleo.desc":
      "Landing page for SEOLEO blockchain solution with branding and scroll animations.",
    "project.4ward.desc":
      "4Ward AI platform introduction page with AI theme and dynamic gradients.",
    "project.nixus.desc":
      "Nixus AI landing page with sci-fi interface, Lottie effects, and clear CTAs.",
    "project.vnmap.desc":
      "Interactive Vietnamese historical map with detailed historical data.",
    "project.maestro.desc":
      "Celebrity scheduling and event management system. 20-person team.",
    "project.vouucac.desc":
      "Online novel reading platform Tinh Van Cac with classical Chinese-style UI. Available on Google Play.",
    "project.anspa.desc":
      "Online booking system for AN's Spa with multi-language support (VI, EN, JP, KR), managing 3 branches.",
    "project.thanso.desc":
      "Numerology consultation platform with book sales & courses. Integrated blog and e-commerce.",

    // Experience descriptions
    "exp.freelance2024.role": "Senior Frontend / Full-stack Engineer",
    "exp.freelance2024.d1": "Developed AI assistant interfaces & landing pages (Xeleb)",
    "exp.freelance2024.d2": "Built CMS/UMS systems and content management",
    "exp.freelance2024.d3": "Developed blockchain app interfaces & Telegram mini-games",
    "exp.freelance2024.d4": "Created brand landing pages (Kata Makeup)",

    "exp.titan2023.role": "Full-stack Developer",
    "exp.titan2023.d1": "Lead engineer for Auvenir, Flymore, Titan Core",
    "exp.titan2023.d2": "Developed frontend (ReactJS, Mantine) & backend (NestJS, .Net)",
    "exp.titan2023.d3": "Led 6-member FE team, code review & solution design",

    "exp.freelance2022.role": "Frontend Developer",
    "exp.freelance2022.d1": "Developed 0xtool - on-chain analytics ($200K Google Cloud funding)",
    "exp.freelance2022.d2": "Built landing pages for blockchain projects: SEOLEO, 4Ward AI, Nixus",

    "exp.isofh.role": "Frontend Developer",
    "exp.isofh.d1": "Built Command Center dashboard for hospital management",
    "exp.isofh.d2": "Developed healthcare resource management UI",
    "exp.isofh.d3": "Improved load times and interaction responsiveness",

    "exp.titan2019.role": "Full-stack Developer",
    "exp.titan2019.d1": "Developed Auvenir - audit system with 400+ person team",
    "exp.titan2019.d2": "Built frontend (ReactJS) & backend (.Net Core)",
    "exp.titan2019.d3": "Implemented microservices, Docker containerization",

    "exp.kolab.role": "Frontend Developer",
    "exp.kolab.d1": "Developed Maestro - celebrity scheduling system",
    "exp.kolab.d2": "Worked in 20-person team with ReactJS & Redux",

    "exp.citynow.role": "Full-stack Developer",
    "exp.citynow.d1": "Developed Swallow - job & study abroad platform for Japan",
    "exp.citynow.d2": "Full-stack with ReactJS, ScalaJS, PostgreSQL",

    "exp.gameloft.role": "Game Developer",
    "exp.gameloft.d1": "Game development and started professional programming career",

    "exp.university.company": "HCMC University of Science",
    "exp.university.role": "Bachelor of Software Technology",
    "exp.university.d1": "Bachelor of Software Technology",
    "exp.university.d2": "Ho Chi Minh City University of Science",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>("en");

  const t = (key: string): string => {
    return translations[lang][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
