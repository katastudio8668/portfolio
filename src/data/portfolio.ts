import type { Language } from "@/contexts/LanguageContext";
import financeImage from "@/assets/projects/finance.webp";
import kataImage from "@/assets/projects/kata.webp";
import xelebImage from "@/assets/projects/xeleb.webp";
import seoleoImage from "@/assets/projects/seoleo.webp";
import forwardImage from "@/assets/projects/4ward.webp";
import nixusImage from "@/assets/projects/nixus.webp";
import tinhVanCacImage from "@/assets/projects/vouucac.png";

export type LocalizedText = Record<Language, string>;

export const copy = (value: LocalizedText, language: Language) => value[language];

export const candidateProfile = {
  brand: "Lập Trình Thiên Đạo",
  name: {
    en: "Tài Trần",
    vi: "Tài Trần",
  },
  role: {
    en: "AI-native Software Engineer / Product Builder",
    vi: "AI-native Software Engineer / Product Builder",
  },
  focus: {
    en: "AI-native products, SaaS platforms, and data-intensive systems",
    vi: "Sản phẩm AI-native, nền tảng SaaS và hệ thống xử lý nhiều dữ liệu",
  },
  summary: {
    en: "I build AI-native products and operational software from product thesis to production architecture—combining 10+ years of engineering depth with human-in-the-loop AI workflows, reliable data systems, and hands-on delivery.",
    vi: "Tôi xây dựng sản phẩm AI-native và phần mềm vận hành từ product thesis đến kiến trúc production—kết hợp hơn 10 năm kinh nghiệm kỹ thuật với AI workflow có human-in-the-loop, hệ thống dữ liệu tin cậy và delivery trực tiếp.",
  },
  location: {
    en: "Vietnam",
    vi: "Việt Nam",
  },
  experienceYears: "10+",
  teamLed: "7",
  careerStart: "2015",
  email: "thanhtai.itwork@gmail.com",
  phone: "+84 97 282 8264",
  portfolioUrl: "https://laptrinhthiendao.vercel.app/",
  primaryStack: ["AI product engineering", "React", "Next.js", "TypeScript"],
} as const;

export const recruiterSignals = [
  {
    value: "10+",
    label: {
      en: "years building and shipping software",
      vi: "năm xây dựng và ship phần mềm",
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
    value: "0→1",
    label: {
      en: "product thinking through production delivery",
      vi: "từ tư duy sản phẩm đến production delivery",
    },
  },
  {
    value: "AI+",
    label: {
      en: "AI-native workflows with full-stack depth",
      vi: "AI-native workflow với năng lực full-stack",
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
  architecture: LocalizedText;
  hardProblems: LocalizedText;
  result: LocalizedText;
  proof: LocalizedText;
  stack: string[];
  visual: "novelos" | "audit" | "healthcare";
}

export const flagshipCaseStudies: FlagshipCaseStudy[] = [
  {
    id: "novelos",
    index: "01",
    eyebrow: {
      en: "AI-native flagship product",
      vi: "Flagship product AI-native",
    },
    title: {
      en: "NovelOS",
      vi: "NovelOS",
    },
    role: {
      en: "Independent Product Builder / Software Engineer",
      vi: "Independent Product Builder / Software Engineer",
    },
    period: "2025 - Present",
    context: {
      en: "Long-form creators lose continuity across scattered notes, drafts, research, and disconnected AI chats. NovelOS explores a single product workspace for turning that fragmented process into a coherent creative system.",
      vi: "Người sáng tác dài kỳ dễ mất tính liên tục giữa ghi chú, bản thảo, nghiên cứu và các cuộc hội thoại AI rời rạc. NovelOS hướng tới một workspace thống nhất để biến quy trình phân mảnh thành hệ thống sáng tác nhất quán.",
    },
    ownership: {
      en: "Own the product thesis, workflow design, system boundaries, interaction model, and end-to-end implementation as an independent AI-native product builder.",
      vi: "Phụ trách product thesis, thiết kế workflow, system boundary, interaction model và triển khai end-to-end với vai trò AI-native product builder độc lập.",
    },
    architecture: {
      en: "Structured story context feeds reusable AI workflows; every generated artifact passes through explicit human review, versioning, and product-owned state before it can affect the working manuscript.",
      vi: "Story context có cấu trúc cung cấp dữ liệu cho AI workflow tái sử dụng; mọi artifact được tạo đều đi qua human review, versioning và product state rõ ràng trước khi ảnh hưởng đến bản thảo.",
    },
    hardProblems: {
      en: "Preserving long-context coherence, making model output reviewable, protecting author intent, and keeping the product adaptable as models and providers change.",
      vi: "Giữ tính nhất quán của long context, làm output của model có thể review, bảo vệ ý đồ tác giả và giữ sản phẩm linh hoạt khi model hoặc provider thay đổi.",
    },
    result: {
      en: "Established the product direction and system blueprint for the 2026 flagship. NovelOS is in active development; a public demo and verified usage metrics have not been published yet.",
      vi: "Đã xác lập product direction và system blueprint cho flagship 2026. NovelOS đang được phát triển; demo public và usage metrics đã kiểm chứng chưa được công bố.",
    },
    proof: {
      en: "Independent product in development — public demo and metrics forthcoming",
      vi: "Sản phẩm độc lập đang phát triển — demo public và metrics sẽ được công bố sau",
    },
    stack: ["TanStack Start", "TypeScript", "LLM workflows", "PostgreSQL"],
    visual: "novelos",
  },
  {
    id: "audit-saas",
    index: "02",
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
    architecture: {
      en: "Reusable React modules and shared UI foundations integrated with .NET Core services through stable REST contracts and explicit service boundaries.",
      vi: "Các module React tái sử dụng và shared UI foundation tích hợp với dịch vụ .NET Core qua REST contract ổn định và service boundary rõ ràng.",
    },
    hardProblems: {
      en: "Long-running stateful workflows, multi-role review chains, document-heavy screens, and maintaining consistency across a large multi-team product surface.",
      vi: "Workflow có state kéo dài, chuỗi review đa vai trò, màn hình nhiều tài liệu và tính nhất quán trên product surface lớn với nhiều team.",
    },
    result: {
      en: "Improved consistency, maintainability, delivery speed, and cross-screen reliability for a large international SaaS environment.",
      vi: "Cải thiện tính nhất quán, khả năng bảo trì, tốc độ delivery và độ ổn định giữa các màn hình trong môi trường SaaS quốc tế quy mô lớn.",
    },
    proof: {
      en: "Large international delivery environment / 2019–2024",
      vi: "Môi trường delivery quốc tế quy mô lớn / 2019–2024",
    },
    stack: ["React", ".NET Core", "REST API", "Docker"],
    visual: "audit",
  },
  {
    id: "hospital-command-center",
    index: "03",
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
    architecture: {
      en: "A permission-aware React dashboard normalized data from multiple operational APIs into predictable Redux state and reusable visualization surfaces.",
      vi: "React dashboard theo phân quyền chuẩn hóa dữ liệu từ nhiều operational API vào Redux state nhất quán và các bề mặt visualization tái sử dụng.",
    },
    hardProblems: {
      en: "Synchronizing fast-changing hospital data, rendering dense operational views, handling partial API states, and protecting role-scoped information.",
      vi: "Đồng bộ dữ liệu bệnh viện thay đổi nhanh, render màn hình vận hành dày đặc, xử lý partial API state và bảo vệ thông tin theo vai trò.",
    },
    result: {
      en: "Reduced cross-screen synchronization issues while improving responsiveness and usability for daily hospital administration workflows.",
      vi: "Giảm lỗi đồng bộ giữa các màn hình, đồng thời cải thiện độ phản hồi và khả năng sử dụng trong workflow quản trị bệnh viện hằng ngày.",
    },
    proof: {
      en: "Real-time, permission-aware operational UI / ISOFH",
      vi: "UI vận hành real-time và theo phân quyền / ISOFH",
    },
    stack: ["React", "Redux", "REST API", "Data visualization"],
    visual: "healthcare",
  },
];

export interface PublicProject {
  title: string;
  role: LocalizedText;
  description: LocalizedText;
  year: string;
  image?: string;
  url?: string;
  mobileUrl?: string;
  stack: string[];
}

export const publicProjectArchive: PublicProject[] = [
  {
    title: "MCP Gateway",
    role: { en: "Independent Product Builder", vi: "Independent Product Builder" },
    description: {
      en: "A secure control plane for connecting Custom GPTs to MCP services with runtime tool discovery, Open ID entitlement, and provider credentials kept outside GPT context.",
      vi: "Control plane bảo mật để kết nối Custom GPT với MCP service, hỗ trợ runtime tool discovery, Open ID entitlement và giữ provider credential ngoài GPT context.",
    },
    year: "2026",
    url: "https://kata-mcp.vercel.app/",
    stack: ["MCP", "Custom GPT", "Open ID"],
  },
  {
    title: "NovelOS Studio",
    role: { en: "Independent Product Builder", vi: "Independent Product Builder" },
    description: {
      en: "An author-first story operating system that unifies outlines, canon, chapters, review, publishing, and explicit Local ↔ Cloud synchronization with optional AI assistance.",
      vi: "Story operating system ưu tiên tác giả, hợp nhất outline, canon, chapter, review, publishing và đồng bộ Local ↔ Cloud có chủ đích với AI là capability tùy chọn.",
    },
    year: "2026",
    url: "https://novelos-studio-beta.vercel.app/",
    stack: ["AI-native", "Author workflow", "Local / Cloud"],
  },
  {
    title: "KATA Rental",
    role: { en: "Independent Product Builder", vi: "Independent Product Builder" },
    description: {
      en: "A production SaaS for dress-rental shops: inventory, rental orders, payments (SePay), revenue reports, multi-branch data separation, and RBAC — running live for a real shop.",
      vi: "SaaS quản lý thuê đồ đang chạy thật cho một cửa hàng: kho hàng, đơn thuê, thanh toán (SePay), báo cáo doanh thu, phân tách dữ liệu đa chi nhánh và RBAC.",
    },
    year: "2026",
    url: "https://tiem-thue-do-vn.vercel.app/",
    stack: ["Next.js", "NestJS", "Supabase", "PostgreSQL"],
  },
  {
    title: "Tinh Văn Các",
    role: { en: "Independent Product Builder", vi: "Independent Product Builder" },
    description: {
      en: "A published Android reading product with a searchable story library, Google sign-in, synchronized reading history, favorites, and adjustable reading modes.",
      vi: "Sản phẩm đọc truyện Android đã phát hành với thư viện có tìm kiếm, Google sign-in, đồng bộ lịch sử đọc, yêu thích và chế độ đọc tùy chỉnh.",
    },
    year: "2025",
    image: tinhVanCacImage,
    url: "https://play.google.com/store/apps/details?id=com.vouucac.tinhvancac",
    stack: ["React Native", "Authentication", "Cloud sync"],
  },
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
    company: "Lập Trình Thiên Đạo / Independent",
    role: {
      en: "AI-native Software Engineer / Product Builder",
      vi: "AI-native Software Engineer / Product Builder",
    },
    summary: {
      en: "Independent product engineering across NovelOS, production web/mobile products, AI-native workflow design, architecture, and end-to-end delivery.",
      vi: "Product engineering độc lập với NovelOS, sản phẩm web/mobile production, thiết kế AI-native workflow, kiến trúc và delivery end-to-end.",
    },
    highlights: {
      en: [
        "Defined NovelOS as an AI-native product system built around structured context, human review, versioned outputs, and author control.",
        "Shipped public web and mobile products including Tinh Văn Các and Finance Manager with independently verifiable store releases.",
        "Designed SaaS/admin foundations across domain modules, RBAC, API integration, responsive workflows, and technical handover.",
      ],
      vi: [
        "Định nghĩa NovelOS như một AI-native product system dựa trên structured context, human review, versioned output và quyền kiểm soát của tác giả.",
        "Ship sản phẩm web/mobile public gồm Tinh Văn Các và Finance Manager với store release có thể kiểm chứng độc lập.",
        "Thiết kế nền tảng SaaS/admin gồm domain module, RBAC, API integration, responsive workflow và technical handover.",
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
    label: { en: "AI-native products", vi: "Sản phẩm AI-native" },
    items: ["Structured context", "Human review loops", "Versioned outputs", "Model-aware UX"],
  },
  {
    label: { en: "Product architecture", vi: "Kiến trúc sản phẩm" },
    items: ["Domain modules", "Workflow boundaries", "Service layers", "Reliable states"],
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
