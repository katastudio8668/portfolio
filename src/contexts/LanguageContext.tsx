import { createContext, useContext, useEffect, useState, ReactNode } from "react";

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
    "hero.title": "Senior Frontend Engineer",
    "hero.positioning": "SaaS Frontend Engineer",
    "hero.subtitle":
      "Senior Frontend Engineer với 9+ năm kinh nghiệm xây dựng SaaS, admin dashboard và ứng dụng dữ liệu lớn bằng React, Next.js và TypeScript.",
    "hero.vibe.pitch":
      "Tôi biến workflow nghiệp vụ mơ hồ thành sản phẩm chạy được: dashboard, bảng dữ liệu, form phức tạp, RBAC, API integration, handover rõ ràng và UI đủ chắc để vận hành lâu dài.",
    "hero.cta.projects": "Xem Dự Án",
    "hero.cta.contact": "Liên Hệ Ngay",

    // About
    "about.title": "Về Tôi",
    "about.desc1":
      "Tôi chuyên xây dựng frontend cho SaaS và operational systems: dashboard, reports, tables, filters, complex forms, permission flows, authentication và dữ liệu theo branch/unit. Điểm mạnh là biến domain thật thành UI rõ ràng, có cấu trúc và dễ bàn giao.",
    "about.desc2":
      "Kinh nghiệm trải từ frontend architecture, reusable component systems, REST/OpenAPI integration, performance rendering đến backend vừa đủ với NestJS/.NET, PostgreSQL, Supabase và deployment trên Vercel/Google Cloud/Docker.",
    "about.location.label": "Địa điểm",
    "about.location.value": "Đắk Nông, VN",
    "about.experience.label": "Kinh nghiệm",
    "about.experience.value": "9+ Năm",
    "about.expertise.label": "Chuyên môn",
    "about.expertise.value": "SaaS Frontend",
    "about.years": "Năm KN",
    "about.projects": "Dự Án",

    // Hero stats
    "hero.stat.years": "Năm Kinh Nghiệm",
    "hero.stat.projects": "Dự Án",
    "hero.stat.team": "Team Lớn Nhất",

    // Proof
    "proof.eyebrow": "Bằng chứng năng lực",
    "proof.title": "Không chỉ là portfolio đẹp. Đây là hồ sơ của một engineer đã ship hệ thống thật.",
    "proof.subtitle":
      "Nội dung được nén lại từ CV: SaaS workflow, hospital command center, clothing rental admin, CMS, mini-game platform và nhiều sản phẩm vận hành bằng React/Next/TypeScript.",
    "proof.cta": "Xem case studies",
    "proof.metric.years": "Năm xây web app",
    "proof.metric.years.detail": "React, Next.js, TypeScript, admin dashboards và SaaS.",
    "proof.metric.team": "Kỹ sư được lead",
    "proof.metric.team.detail": "3 FE, 3 BE và team lead: planning, review, alignment.",
    "proof.metric.scale": "Môi trường dự án",
    "proof.metric.scale.detail": "Auvenir/audit workflow trong team quốc tế quy mô lớn.",
    "proof.metric.mvp": "MVP production",
    "proof.metric.mvp.detail": "Kata Shop admin + showroom, inventory, orders, payments, RBAC.",
    "proof.anchor.saas.title": "SaaS & Admin Dashboards",
    "proof.anchor.saas.desc": "Workflow, reports, data tables, forms, filters, empty/loading/error states.",
    "proof.anchor.rbac.title": "RBAC & Data Boundaries",
    "proof.anchor.rbac.desc": "JWT, route guards, permission guards, branch/unit-level data separation.",
    "proof.anchor.performance.title": "Data-heavy Frontend",
    "proof.anchor.performance.desc": "Redux/TanStack Query patterns, rendering performance, API state reliability.",
    "proof.anchor.lead.title": "Delivery Leadership",
    "proof.anchor.lead.desc": "Task breakdown, code review, FE/BE contract alignment and handover.",

    // Skills
    "skills.title": "Kỹ Năng Chính",
    "skills.frontend": "Frontend",
    "skills.architecture": "Kiến Trúc",
    "skills.performance": "Hiệu Suất",
    "skills.state": "Quản Lý State",
    "skills.design": "Design Systems",
    "skills.backend": "Backend & DB",
    "skills.realtime": "Auth & Permissions",
    "skills.devops": "DevOps & Tools",

    // Projects
    "projects.title": "Dự Án",
    "projects.subtitle":
      "Các case study được ưu tiên theo tín hiệu seniority: bài toán thật, vai trò rõ, kiến trúc, scale và kết quả có thể kiểm chứng.",
    "projects.featured": "Flagship",
    "projects.impact": "Impact:",
    "projects.archive.title": "Project archive",
    "projects.archive.subtitle": "Các sản phẩm và landing page bổ trợ cho breadth kỹ thuật, mobile/web delivery và visual execution.",
    "projects.archive.count": "dự án",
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
      "MVP vận hành thuê quần áo với admin và showroom song ngữ, bao gồm inventory, đơn thuê, thanh toán, báo cáo, RBAC và dữ liệu theo chi nhánh.",
    "project.kataShop.impact":
      "Biến workflow thuê đồ ngoài đời thành hệ thống admin + public showroom có phân quyền, dữ liệu chi nhánh và quy trình đơn thuê/thu tiền.",
    "project.auvenir.desc":
      "Hệ thống hỗ trợ kế toán viên thực hiện quy trình kiểm toán trong môi trường delivery quốc tế nhiều team.",
    "project.auvenir.impact":
      "Đóng góp frontend/platform module trong SaaS quốc tế, phối hợp nhiều team và chuẩn hóa UI/API cho audit workflow dài hạn.",
    "project.flymore.desc":
      "Nền tảng e-commerce chuyên bán linh kiện máy bay lớn. Hệ thống đấu giá tự động và tính toán giá tối ưu.",
    "project.0xtool.desc":
      "Công cụ phân tích on-chain với Safety Checklist, Smart Money và Trading Strategy. Nhận $200K tài trợ từ Google Cloud.",
    "project.0xtool.impact":
      "Xây frontend cho sản phẩm Web3 production có analytics, safety checklist và tín hiệu funding rõ ràng.",
    "project.goat.desc":
      "Trung tâm mini-game trên Telegram: Wheel of Lottery, Up & Down, Trust Battle, Goat Tap. Tích hợp blockchain token.",
    "project.command.desc":
      "Dashboard Command Center cho quản lý bệnh viện. Quản lý thông tin bệnh nhân nội/ngoại trú.",
    "project.titan.desc":
      "Dự án xây dựng core codebase làm backbone cho tất cả sản phẩm tương lai. Modular, monorepo, private registry.",
    "project.finance.desc":
      "Ứng dụng quản lý tài chính cá nhân với bản web và mobile (Google Play).",
    "project.finance.impact":
      "Ship cross-platform product có web app, mobile app công khai trên Google Play và đồng bộ dữ liệu cloud.",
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
    "exp.freelance2024.d1": "Thiết kế và maintain Next.js/React admin apps: dashboard, inventory, orders, payments, reports, settings",
    "exp.freelance2024.d2": "Chuẩn hóa frontend architecture: components, hooks, services, shared types và data access",
    "exp.freelance2024.d3": "Thiết kế RBAC, route guards, permission flows và dữ liệu theo branch/unit",
    "exp.freelance2024.d4": "Làm việc trực tiếp với stakeholder, backend và QA để clarify requirements, review quality và handover",

    "exp.titan2023.role": "Full-stack Developer",
    "exp.titan2023.d1": "Platform engineer cho Auvenir, Flymore và Titan Core với ReactJS, NestJS và .NET",
    "exp.titan2023.d2": "Chuẩn hóa API contracts, service boundaries và shared UI modules giữa FE/BE",
    "exp.titan2023.d3": "Dẫn dắt team 7 người: task breakdown, code review, FE/BE alignment và delivery planning",

    "exp.freelance2022.role": "Frontend Developer",
    "exp.freelance2022.d1": "Phát triển 0xtool - on-chain analytics ($200K Google Cloud funding)",
    "exp.freelance2022.d2": "Xây dựng landing pages cho các dự án blockchain: SEOLEO, 4Ward AI, Nixus",

    "exp.isofh.role": "Frontend Developer",
    "exp.isofh.d1": "Xây dựng real-time Command Center dashboard cho vận hành bệnh viện",
    "exp.isofh.d2": "Tích hợp nhiều nguồn REST API, chuẩn hóa Redux state và permission-based data display",
    "exp.isofh.d3": "Tối ưu large-data rendering, responsiveness và usability cho admin workflow",

    "exp.titan2019.role": "Full-stack Developer",
    "exp.titan2019.d1": "Phát triển Auvenir - hệ thống workflow kiểm toán trong môi trường SaaS quốc tế",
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
    "hero.title": "Senior Frontend Engineer",
    "hero.positioning": "SaaS Frontend Engineer",
    "hero.subtitle":
      "Senior Frontend Engineer with 9+ years building SaaS products, admin dashboards, and data-intensive apps with React, Next.js, and TypeScript.",
    "hero.vibe.pitch":
      "I turn ambiguous business workflows into shippable products: dashboards, data tables, complex forms, RBAC, API integration, clean handover, and interfaces that can survive real operations.",
    "hero.cta.projects": "View Projects",
    "hero.cta.contact": "Contact Me",

    // About
    "about.title": "About Me",
    "about.desc1":
      "I specialize in frontend for SaaS and operational systems: dashboards, reports, tables, filters, complex forms, permission flows, authentication, and branch/unit-scoped data. My edge is turning real domain complexity into clear UI architecture that teams can maintain.",
    "about.desc2":
      "My work spans frontend architecture, reusable component systems, REST/OpenAPI integration, performance-oriented rendering, and enough backend depth with NestJS/.NET, PostgreSQL, Supabase, Vercel, Google Cloud, and Docker to ship end to end.",
    "about.location.label": "Location",
    "about.location.value": "Dak Nong, VN",
    "about.experience.label": "Experience",
    "about.experience.value": "9+ Years",
    "about.expertise.label": "Expertise",
    "about.expertise.value": "SaaS Frontend",
    "about.years": "Years Exp",
    "about.projects": "Projects",

    // Hero stats
    "hero.stat.years": "Years Experience",
    "hero.stat.projects": "Projects",
    "hero.stat.team": "Largest Team",

    // Proof
    "proof.eyebrow": "Proof of work",
    "proof.title": "Not just a polished portfolio. A senior engineer profile backed by shipped systems.",
    "proof.subtitle":
      "Compressed from the CV: SaaS workflows, hospital command center, clothing rental admin, CMS, mini-game platform, and production-facing React/Next/TypeScript products.",
    "proof.cta": "View case studies",
    "proof.metric.years": "Years building web apps",
    "proof.metric.years.detail": "React, Next.js, TypeScript, admin dashboards, and SaaS.",
    "proof.metric.team": "Engineers led",
    "proof.metric.team.detail": "3 FE, 3 BE, and team lead across planning, review, alignment.",
    "proof.metric.scale": "Project environment",
    "proof.metric.scale.detail": "Auvenir/audit workflow inside a large international delivery team.",
    "proof.metric.mvp": "Production MVP",
    "proof.metric.mvp.detail": "Kata Shop admin + showroom, inventory, orders, payments, RBAC.",
    "proof.anchor.saas.title": "SaaS & Admin Dashboards",
    "proof.anchor.saas.desc": "Workflows, reports, data tables, forms, filters, empty/loading/error states.",
    "proof.anchor.rbac.title": "RBAC & Data Boundaries",
    "proof.anchor.rbac.desc": "JWT, route guards, permission guards, and branch/unit-level data separation.",
    "proof.anchor.performance.title": "Data-heavy Frontend",
    "proof.anchor.performance.desc": "Redux/TanStack Query patterns, rendering performance, and API state reliability.",
    "proof.anchor.lead.title": "Delivery Leadership",
    "proof.anchor.lead.desc": "Task breakdown, code review, FE/BE contract alignment, and handover.",

    // Skills
    "skills.title": "Core Skills",
    "skills.frontend": "Frontend",
    "skills.architecture": "Architecture",
    "skills.performance": "Performance",
    "skills.state": "State Management",
    "skills.design": "Design Systems",
    "skills.backend": "Backend & DB",
    "skills.realtime": "Auth & Permissions",
    "skills.devops": "DevOps & Tools",

    // Projects
    "projects.title": "Projects",
    "projects.subtitle":
      "Case studies are ordered by seniority signal: real problem, clear ownership, architecture, scale, and verifiable outcomes.",
    "projects.featured": "Flagship",
    "projects.impact": "Impact:",
    "projects.archive.title": "Project archive",
    "projects.archive.subtitle": "Supporting products and landing pages that show technical breadth, mobile/web delivery, and visual execution.",
    "projects.archive.count": "projects",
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
      "A bilingual clothing-rental operations MVP with admin and showroom surfaces covering inventory, rental orders, payments, reports, RBAC, and branch-scoped data.",
    "project.kataShop.impact":
      "Translated a real rental workflow into admin + public showroom software with permissions, branch-aware data, rental orders, and payment flows.",
    "project.auvenir.desc":
      "Audit workflow system for accountants delivered inside a large international, multi-team SaaS environment.",
    "project.auvenir.impact":
      "Contributed frontend/platform modules inside an international SaaS delivery environment, aligning UI and API contracts for long-running audit workflows.",
    "project.flymore.desc":
      "E-commerce platform for large aircraft spare parts. Automated auction system with optimal pricing calculations.",
    "project.0xtool.desc":
      "On-chain analytics tool with Safety Checklist, Smart Money, and Trading Strategy. Secured $200K from Google Cloud.",
    "project.0xtool.impact":
      "Built frontend for a production Web3 analytics product with safety checks, smart-money surfaces, and clear funding signal.",
    "project.goat.desc":
      "Telegram mini-game center: Wheel of Lottery, Up & Down, Trust Battle, Goat Tap. Blockchain token integration.",
    "project.command.desc":
      "Command Center dashboard for hospital management. Managing inpatient and outpatient information.",
    "project.titan.desc":
      "Core codebase project as backbone for all future products. Modular, monorepo, private registry.",
    "project.finance.desc":
      "Personal finance management app with web and mobile versions (Google Play).",
    "project.finance.impact":
      "Shipped a cross-platform product with a public web app, Google Play mobile app, and cloud data sync.",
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
    "exp.freelance2024.d1": "Designed and maintained Next.js/React admin apps: dashboards, inventory, orders, payments, reports, settings",
    "exp.freelance2024.d2": "Standardized frontend architecture across components, hooks, services, shared types, and data access",
    "exp.freelance2024.d3": "Designed RBAC, route guards, permission flows, and branch/unit-scoped data models",
    "exp.freelance2024.d4": "Worked directly with stakeholders, backend, and QA to clarify requirements, review quality, and hand over systems",

    "exp.titan2023.role": "Full-stack Developer",
    "exp.titan2023.d1": "Platform engineer for Auvenir, Flymore, and Titan Core across ReactJS, NestJS, and .NET",
    "exp.titan2023.d2": "Standardized API contracts, service boundaries, and shared UI modules between FE/BE teams",
    "exp.titan2023.d3": "Led a 7-person team through task breakdown, code review, FE/BE alignment, and delivery planning",

    "exp.freelance2022.role": "Frontend Developer",
    "exp.freelance2022.d1": "Developed 0xtool - on-chain analytics ($200K Google Cloud funding)",
    "exp.freelance2022.d2": "Built landing pages for blockchain projects: SEOLEO, 4Ward AI, Nixus",

    "exp.isofh.role": "Frontend Developer",
    "exp.isofh.d1": "Built a real-time Command Center dashboard for hospital operations",
    "exp.isofh.d2": "Integrated multiple REST API sources, standardized Redux state, and enforced permission-based data display",
    "exp.isofh.d3": "Optimized large-data rendering, responsiveness, and usability for admin workflows",

    "exp.titan2019.role": "Full-stack Developer",
    "exp.titan2019.d1": "Developed Auvenir audit workflows inside an international SaaS delivery environment",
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

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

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
