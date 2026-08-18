import type { Language } from "@/contexts/LanguageContext";
import financeImage from "@/assets/projects/finance.webp";
import kataImage from "@/assets/projects/kata.webp";
import xelebImage from "@/assets/projects/xeleb.webp";
import seoleoImage from "@/assets/projects/seoleo.webp";
import forwardImage from "@/assets/projects/4ward.webp";
import nixusImage from "@/assets/projects/nixus.webp";

export type LocalizedText = Record<Language, string>;

export const copy = (value: LocalizedText, language: Language) => value[language];

export const candidateProfile = {
  name: {
    en: "Tran Thanh Tai",
    vi: "Trần Thanh Tài",
  },
  role: {
    en: "Senior Frontend Engineer",
    vi: "Kỹ sư Frontend cao cấp",
  },
  focus: {
    en: "SaaS, admin dashboards, and data-intensive web applications",
    vi: "SaaS, admin dashboard và ứng dụng web xử lý nhiều dữ liệu",
  },
  summary: {
    en: "I turn operational complexity into maintainable React and Next.js products, from multi-role workflows and permissions to dense tables, forms, reports, and API-driven states.",
    vi: "Tôi chuyển độ phức tạp trong vận hành thành sản phẩm React và Next.js dễ bảo trì, từ workflow đa vai trò và phân quyền đến bảng dữ liệu, form, báo cáo và trạng thái từ API.",
  },
  location: {
    en: "Vietnam",
    vi: "Việt Nam",
  },
  experienceYears: "9+",
  teamLed: "7",
  careerStart: "2015",
  email: "thanhtai.itwork@gmail.com",
  phone: "+84 97 282 8264",
  portfolioUrl: "https://tai-tran.vercel.app/",
  primaryStack: ["React", "Next.js", "TypeScript", "REST API"],
} as const;

export const recruiterSignals = [
  {
    value: "9+",
    label: {
      en: "years in software delivery",
      vi: "năm phát triển sản phẩm",
    },
  },
  {
    value: "7",
    label: {
      en: "engineers led across FE and BE",
      vi: "kỹ sư FE và BE từng dẫn dắt",
    },
  },
  {
    value: "3",
    label: {
      en: "core domains: SaaS, healthcare, retail ops",
      vi: "domain chính: SaaS, y tế, vận hành bán lẻ",
    },
  },
  {
    value: "FE+",
    label: {
      en: "frontend depth with backend context",
      vi: "frontend chuyên sâu, hiểu backend",
    },
  },
] satisfies Array<{ value: string; label: LocalizedText }>;

export interface FlagshipCaseStudy {
  id: string;
  index: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  role: LocalizedText;
  period: string;
  context: LocalizedText;
  ownership: LocalizedText;
  outcome: LocalizedText;
  proof: LocalizedText;
  stack: string[];
  visual: "audit" | "healthcare" | "rental";
}

export const flagshipCaseStudies: FlagshipCaseStudy[] = [
  {
    id: "audit-saas",
    index: "01",
    eyebrow: {
      en: "Enterprise SaaS",
      vi: "SaaS doanh nghiệp",
    },
    title: {
      en: "SaaS Audit Workflow Platform",
      vi: "Nền tảng quy trình kiểm toán SaaS",
    },
    role: {
      en: "Frontend / Platform Engineer",
      vi: "Frontend / Platform Engineer",
    },
    period: "2019 - 2024",
    context: {
      en: "An international audit product covering engagements, documents, internal collaboration, risk, and progress tracking across long-running workflows.",
      vi: "Sản phẩm kiểm toán quốc tế bao phủ engagement, tài liệu, cộng tác nội bộ, rủi ro và tiến độ trong các workflow kéo dài.",
    },
    ownership: {
      en: "Built reusable frontend and platform modules, then aligned shared UI foundations, API contracts, and service boundaries with backend teams.",
      vi: "Xây dựng module frontend và platform tái sử dụng, đồng thời thống nhất nền tảng UI, API contract và service boundary với backend.",
    },
    outcome: {
      en: "Improved consistency, maintainability, delivery speed, and cross-screen reliability for a large multi-team SaaS environment.",
      vi: "Cải thiện tính nhất quán, khả năng bảo trì, tốc độ delivery và độ ổn định giữa các màn hình trong môi trường SaaS nhiều team.",
    },
    proof: {
      en: "Large international delivery environment",
      vi: "Môi trường delivery quốc tế quy mô lớn",
    },
    stack: ["React", ".NET Core", "REST API", "Docker"],
    visual: "audit",
  },
  {
    id: "hospital-command-center",
    index: "02",
    eyebrow: {
      en: "Healthcare operations",
      vi: "Vận hành y tế",
    },
    title: {
      en: "Hospital Command Center Dashboard",
      vi: "Dashboard trung tâm điều hành bệnh viện",
    },
    role: {
      en: "Frontend Developer",
      vi: "Frontend Developer",
    },
    period: "2021 - 2022",
    context: {
      en: "A responsive, real-time command center for hospital operations with dense inpatient and outpatient data from multiple systems.",
      vi: "Trung tâm điều hành thời gian thực cho bệnh viện, tổng hợp lượng lớn dữ liệu nội trú và ngoại trú từ nhiều hệ thống.",
    },
    ownership: {
      en: "Integrated multiple REST API sources, standardized Redux state, enforced permission-based data display, and tuned large-data rendering.",
      vi: "Tích hợp nhiều nguồn REST API, chuẩn hóa Redux state, áp dụng hiển thị theo quyền và tối ưu render dữ liệu lớn.",
    },
    outcome: {
      en: "Reduced cross-screen synchronization issues while improving responsiveness and usability for daily administrative workflows.",
      vi: "Giảm lỗi đồng bộ giữa các màn hình, đồng thời cải thiện độ phản hồi và khả năng sử dụng trong workflow vận hành hằng ngày.",
    },
    proof: {
      en: "Real-time, permission-aware operational UI",
      vi: "UI vận hành real-time và theo phân quyền",
    },
    stack: ["React", "Redux", "REST API", "Data visualization"],
    visual: "healthcare",
  },
  {
    id: "rental-operations",
    index: "03",
    eyebrow: {
      en: "Retail operations MVP",
      vi: "MVP vận hành bán lẻ",
    },
    title: {
      en: "Clothing Rental Operations MVP",
      vi: "MVP vận hành cho thuê trang phục",
    },
    role: {
      en: "Senior Frontend / Full-stack Engineer",
      vi: "Senior Frontend / Full-stack Engineer",
    },
    period: "2024 - Present",
    context: {
      en: "A bilingual admin and showroom product covering inventory lifecycle, rental orders, payments, reporting, roles, and branch-scoped data.",
      vi: "Sản phẩm admin và showroom song ngữ cho vòng đời tồn kho, đơn thuê, thanh toán, báo cáo, vai trò và dữ liệu theo chi nhánh.",
    },
    ownership: {
      en: "Designed the domain structure, reusable UI foundations, RBAC and route guards, API layers, responsive workflows, and technical handover.",
      vi: "Thiết kế cấu trúc domain, nền tảng UI tái sử dụng, RBAC và route guard, lớp API, workflow responsive và tài liệu bàn giao.",
    },
    outcome: {
      en: "Converted a manual operational model into a coherent product foundation ready for iterative delivery across admin and customer-facing surfaces.",
      vi: "Chuyển mô hình vận hành thủ công thành nền tảng sản phẩm nhất quán để phát triển lặp cho cả admin và giao diện khách hàng.",
    },
    proof: {
      en: "Private product - architecture and workflow case study",
      vi: "Sản phẩm private - case study về kiến trúc và workflow",
    },
    stack: ["Next.js", "TypeScript", "Supabase", "TanStack Query"],
    visual: "rental",
  },
];

export interface PublicProject {
  title: string;
  role: LocalizedText;
  description: LocalizedText;
  year: string;
  image: string;
  url?: string;
  mobileUrl?: string;
  stack: string[];
}

export const publicProjectArchive: PublicProject[] = [
  {
    title: "Xeleb Landing",
    role: { en: "Frontend Lead", vi: "Frontend Lead" },
    description: {
      en: "Responsive product landing experience with layered motion, parallax, and conversion-focused interaction design.",
      vi: "Landing page responsive với motion nhiều lớp, parallax và hệ thống tương tác tập trung vào chuyển đổi.",
    },
    year: "2025",
    image: xelebImage,
    url: "https://xeleb-landing.vercel.app/",
    stack: ["Next.js", "Tailwind", "Motion"],
  },
  {
    title: "Finance Manager",
    role: { en: "Full-stack Developer", vi: "Full-stack Developer" },
    description: {
      en: "A web and mobile personal-finance product with authentication, cloud synchronization, and a public Google Play release.",
      vi: "Sản phẩm quản lý tài chính trên web và mobile, có xác thực, đồng bộ cloud và bản phát hành công khai trên Google Play.",
    },
    year: "2024",
    image: financeImage,
    url: "https://kata-smart-spend.vercel.app/",
    mobileUrl: "https://play.google.com/store/apps/details?id=com.vouucac.quanlytaichinh",
    stack: ["React Native", "Next.js", "PostgreSQL"],
  },
  {
    title: "Kata Makeup",
    role: { en: "Frontend Lead", vi: "Frontend Lead" },
    description: {
      en: "A visual booking and service website with responsive art direction, SEO foundations, and customer contact flows.",
      vi: "Website dịch vụ và đặt lịch với art direction responsive, nền tảng SEO và luồng liên hệ khách hàng.",
    },
    year: "2024",
    image: kataImage,
    url: "https://www.kata.makeup/",
    stack: ["Next.js", "Tailwind", "SEO"],
  },
  {
    title: "SEOLEO",
    role: { en: "Frontend Developer", vi: "Frontend Developer" },
    description: {
      en: "A branded blockchain landing page with responsive layouts and scroll-led product storytelling.",
      vi: "Landing page blockchain có branding, responsive layout và cách kể sản phẩm theo cuộn trang.",
    },
    year: "2022",
    image: seoleoImage,
    url: "https://seoleo.vercel.app/",
    stack: ["Next.js", "Tailwind", "AOS"],
  },
  {
    title: "4Ward AI",
    role: { en: "Frontend Developer", vi: "Frontend Developer" },
    description: {
      en: "An AI product introduction site focused on responsive composition, motion, and clear product calls to action.",
      vi: "Website giới thiệu sản phẩm AI tập trung vào bố cục responsive, motion và CTA sản phẩm rõ ràng.",
    },
    year: "2022",
    image: forwardImage,
    url: "https://4wardai.vercel.app/",
    stack: ["Next.js", "Tailwind", "Motion"],
  },
  {
    title: "Nixus AI",
    role: { en: "Frontend Developer", vi: "Frontend Developer" },
    description: {
      en: "A product landing page combining responsive UI, Lottie motion, and a structured conversion path.",
      vi: "Landing page sản phẩm kết hợp UI responsive, motion Lottie và luồng chuyển đổi có cấu trúc.",
    },
    year: "2022",
    image: nixusImage,
    url: "https://nixus.vercel.app/",
    stack: ["Next.js", "Tailwind", "Lottie"],
  },
];

export const careerHighlights = [
  {
    period: "2024 - Present",
    company: "Independent",
    role: {
      en: "Senior Frontend / Full-stack Engineer",
      vi: "Senior Frontend / Full-stack Engineer",
    },
    summary: {
      en: "React and Next.js admin products, architecture, RBAC, API integration, stakeholder delivery, and handover.",
      vi: "Sản phẩm admin React và Next.js, kiến trúc, RBAC, tích hợp API, làm việc với stakeholder và bàn giao.",
    },
    highlights: {
      en: [
        "Designed responsive admin workflows for dashboards, inventory, orders, payments, reports, and settings.",
        "Separated components, hooks, services, types, and data access to reduce duplicated and hard-coded logic.",
        "Worked directly with stakeholders, backend, and QA through clarification, integration, review, and handover.",
      ],
      vi: [
        "Thiết kế workflow admin responsive cho dashboard, inventory, orders, payments, reports và settings.",
        "Tách components, hooks, services, types và data access để giảm logic trùng lặp và hard-code.",
        "Làm việc trực tiếp với stakeholder, backend và QA từ làm rõ yêu cầu đến tích hợp, review và bàn giao.",
      ],
    },
  },
  {
    period: "2019 - 2024",
    company: "Titan Technology",
    role: {
      en: "Team Lead / Platform / Full-stack Engineer",
      vi: "Team Lead / Platform / Full-stack Engineer",
    },
    summary: {
      en: "Reusable platform modules, API boundaries, shared UI foundations, and leadership for a seven-person engineering team.",
      vi: "Module platform tái sử dụng, API boundary, nền tảng UI dùng chung và dẫn dắt team kỹ thuật bảy người.",
    },
    highlights: {
      en: [
        "Built reusable frontend and platform modules across React, NestJS, and .NET products.",
        "Standardized API contracts, service boundaries, and shared UI foundations between frontend and backend.",
        "Led three frontend and three backend engineers through planning, code review, alignment, and delivery.",
      ],
      vi: [
        "Xây dựng module frontend và platform tái sử dụng trên các sản phẩm React, NestJS và .NET.",
        "Chuẩn hóa API contract, service boundary và nền tảng UI dùng chung giữa frontend và backend.",
        "Dẫn dắt ba frontend và ba backend engineer qua planning, code review, alignment và delivery.",
      ],
    },
  },
  {
    period: "2021 - 2022",
    company: "ISOFH",
    role: {
      en: "Frontend Developer",
      vi: "Frontend Developer",
    },
    summary: {
      en: "Real-time hospital command center, multi-source APIs, Redux state, permissions, and large-data rendering.",
      vi: "Command center bệnh viện real-time, API đa nguồn, Redux state, phân quyền và render dữ liệu lớn.",
    },
    highlights: {
      en: [
        "Built a responsive, real-time React command center for hospital operations.",
        "Integrated multiple API sources and standardized Redux state across operational screens.",
        "Improved large-data rendering, permission-based display, responsiveness, and admin usability.",
      ],
      vi: [
        "Xây dựng React command center responsive và real-time cho vận hành bệnh viện.",
        "Tích hợp nhiều nguồn API và chuẩn hóa Redux state giữa các màn hình vận hành.",
        "Cải thiện render dữ liệu lớn, hiển thị theo quyền, responsiveness và admin usability.",
      ],
    },
  },
  {
    period: "2015 - 2019",
    company: "Gameloft / Citynow / KoLab",
    role: {
      en: "Software Engineer",
      vi: "Software Engineer",
    },
    summary: {
      en: "Game development, full-stack web products, and React/Redux scheduling systems across early-career teams.",
      vi: "Game development, sản phẩm web full-stack và hệ thống lịch React/Redux trong giai đoạn đầu sự nghiệp.",
    },
    highlights: {
      en: [
        "Built full-stack web applications with React, ScalaJS, PostgreSQL, and REST APIs.",
        "Developed scheduling and event-management interfaces in a 20-person React/Redux team.",
      ],
      vi: [
        "Xây dựng ứng dụng web full-stack với React, ScalaJS, PostgreSQL và REST API.",
        "Phát triển giao diện quản lý lịch và sự kiện trong team React/Redux 20 người.",
      ],
    },
  },
] satisfies Array<{
  period: string;
  company: string;
  role: LocalizedText;
  summary: LocalizedText;
  highlights: Record<Language, string[]>;
}>;

export const capabilityGroups = [
  {
    label: { en: "Product UI", vi: "Product UI" },
    items: ["Admin dashboards", "Complex forms", "Data tables", "Reports & states"],
  },
  {
    label: { en: "Architecture", vi: "Kiến trúc" },
    items: ["Domain modules", "Reusable components", "Service layers", "Shared types"],
  },
  {
    label: { en: "Data & security", vi: "Dữ liệu & bảo mật" },
    items: ["REST / OpenAPI", "JWT flows", "RBAC", "Branch data boundaries"],
  },
  {
    label: { en: "Delivery", vi: "Delivery" },
    items: ["Team leadership", "Code review", "FE/BE alignment", "Technical handover"],
  },
] satisfies Array<{ label: LocalizedText; items: string[] }>;
