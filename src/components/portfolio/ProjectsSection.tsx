import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Smartphone, Globe } from "lucide-react";

type ProjectStatus = "Đang Phát Triển" | "Hoàn Thành" | "Tạm Dừng" | "Thực Hành";
type ProjectCategory = "web" | "mobile" | "blockchain" | "ai" | "all";

interface Project {
  name: string;
  status: ProjectStatus;
  description: string;
  tech: string[];
  role: string;
  year: string;
  url?: string;
  mobileUrl?: string;
  categories: ProjectCategory[];
  highlights?: string[];
  teamSize?: string;
}

const projects: Project[] = [
  {
    name: "Xeleb Landing",
    status: "Hoàn Thành",
    description: "Landing page cho nền tảng biến Social Profiles thành AI Influencers. Thiết kế hiện đại với hiệu ứng parallax, floating elements.",
    tech: ["Next.js", "Tailwind", "Framer Motion", "Responsive"],
    role: "Frontend Lead",
    year: "2025",
    url: "https://xeleb-landing.vercel.app/",
    categories: ["web", "ai"],
    highlights: ["Parallax effects", "Complex animations", "High-converting CTA"],
  },
  {
    name: "Kata Makeup",
    status: "Đang Phát Triển",
    description: "Trang landing và booking cho studio Kata Makeup. UI hiện đại, SEO tối ưu và tích hợp booking.",
    tech: ["Next.js", "Tailwind", "Animation", "SEO"],
    role: "Frontend Lead",
    year: "2024 - nay",
    url: "https://kata.makeup/",
    categories: ["web"],
    highlights: ["UI hiện đại", "SEO tối ưu", "Tích hợp booking"],
  },
  {
    name: "Auvenir",
    status: "Hoàn Thành",
    description: "Hệ thống hỗ trợ kế toán viên thực hiện quy trình kiểm toán. Quản lý rủi ro và quy trình kiểm toán với team 400+ người.",
    tech: ["ReactJS", "Redux", ".Net Core", "Docker", "MS SQL"],
    role: "Full-stack Developer",
    year: "2019 - 2023",
    categories: ["web"],
    highlights: ["Team 400+ developers", "35 tháng phát triển", "Microservices architecture"],
    teamSize: "400+",
  },
  {
    name: "Flymore",
    status: "Hoàn Thành",
    description: "Nền tảng e-commerce chuyên bán linh kiện máy bay lớn. Hệ thống đấu giá tự động và tính toán giá tối ưu.",
    tech: ["ReactJS", "Mantine UI", "NestJS", "PostgreSQL"],
    role: "Full-stack Developer",
    year: "2023 - 2024",
    categories: ["web"],
    highlights: ["Automated auction system", "Optimal pricing algorithm"],
    teamSize: "15-20",
  },
  {
    name: "0xtool",
    status: "Hoàn Thành",
    description: "Công cụ phân tích on-chain với Safety Checklist, Smart Money và Trading Strategy. Nhận $200K tài trợ từ Google Cloud.",
    tech: ["ReactJS", "MUI", "Mobx", "Web3"],
    role: "Frontend Developer",
    year: "2022 - 2024",
    categories: ["web", "blockchain"],
    highlights: ["$200K Google Cloud funding", "On-chain analytics"],
    teamSize: "2",
  },
  {
    name: "Goat Games",
    status: "Hoàn Thành",
    description: "Trung tâm mini-game trên Telegram: Wheel of Lottery, Up & Down, Trust Battle, Goat Tap. Tích hợp blockchain token.",
    tech: ["ReactJS", "NestJS", "Telegram Bot", "Mobx"],
    role: "Full-stack Developer",
    year: "2024",
    categories: ["web", "blockchain", "mobile"],
    highlights: ["Telegram mini-app", "Multiple games", "Token airdrop"],
    teamSize: "2",
  },
  {
    name: "Command Center (ISOFH)",
    status: "Hoàn Thành",
    description: "Dashboard Command Center cho quản lý bệnh viện. Quản lý thông tin bệnh nhân nội/ngoại trú.",
    tech: ["ReactJS", "Ant Design", "Redux"],
    role: "Frontend Developer",
    year: "2021 - 2022",
    categories: ["web"],
    highlights: ["Hospital management", "Solo developer cho module"],
    teamSize: "30",
  },
  {
    name: "Titan Core",
    status: "Hoàn Thành",
    description: "Dự án xây dựng core codebase làm backbone cho tất cả sản phẩm tương lai. Modular, monorepo, private registry.",
    tech: ["ReactJS", "Mantine", "NestJS", "Monorepo"],
    role: "Frontend Developer",
    year: "2024",
    categories: ["web"],
    highlights: ["Modular architecture", "Private registry"],
    teamSize: "6",
  },
  {
    name: "Quản Lý Tài Chính",
    status: "Đang Phát Triển",
    description: "Ứng dụng quản lý tài chính cá nhân với bản web và mobile (Google Play).",
    tech: ["React Native", "Next.js", "PostgreSQL"],
    role: "Full-stack Developer",
    year: "2024",
    url: "https://kata-smart-spend.vercel.app/",
    mobileUrl: "https://play.google.com/store/apps/details?id=com.vouucac.quanlytaichinh",
    categories: ["web", "mobile"],
  },
  {
    name: "CMS/UMS TTT Galaxy",
    status: "Hoàn Thành",
    description: "Hệ thống CMS/UMS quản lý ứng dụng TTT Galaxy với RBAC và dashboard số liệu.",
    tech: ["Next.js", "Ant Design", "RBAC"],
    role: "Full-stack Developer",
    year: "2024",
    url: "https://tttgalaxy-admin.vercel.app/",
    categories: ["web"],
  },
  {
    name: "SEOLEO",
    status: "Hoàn Thành",
    description: "Landing page giới thiệu giải pháp blockchain SEOLEO với branding và animate on scroll.",
    tech: ["Next.js", "Tailwind", "AOS"],
    role: "Frontend Developer",
    year: "2022",
    url: "https://seoleo.vercel.app/",
    categories: ["web", "blockchain"],
  },
  {
    name: "4Ward AI",
    status: "Hoàn Thành",
    description: "Trang giới thiệu nền tảng AI 4Ward với AI theme và gradient động.",
    tech: ["Next.js", "Tailwind", "Motion"],
    role: "Frontend Developer",
    year: "2022",
    url: "https://4wardai.vercel.app/",
    categories: ["web", "ai"],
  },
  {
    name: "Nixus AI",
    status: "Hoàn Thành",
    description: "Landing page Nixus AI với giao diện sci-fi, hiệu ứng Lottie và CTA rõ ràng.",
    tech: ["Next.js", "Tailwind", "Lottie"],
    role: "Frontend Developer",
    year: "2022",
    url: "https://nixus.vercel.app/",
    categories: ["web", "ai"],
  },
  {
    name: "VN Historical Map",
    status: "Hoàn Thành",
    description: "Bản đồ lịch sử Việt Nam tương tác với dữ liệu lịch sử chi tiết.",
    tech: ["React", "Mapbox/Leaflet"],
    role: "Cá nhân",
    year: "2023",
    url: "https://vn-historical-map.vercel.app/",
    categories: ["web"],
  },
  {
    name: "Maestro",
    status: "Hoàn Thành",
    description: "Hệ thống quản lý lịch trình và sự kiện cho người nổi tiếng. Team 20 người.",
    tech: ["ReactJS", "Redux", "Mocha"],
    role: "Frontend Developer",
    year: "2017 - 2018",
    categories: ["web"],
    teamSize: "20",
  },
];

const categories: { label: string; value: ProjectCategory }[] = [
  { label: "Tất Cả", value: "all" },
  { label: "Web", value: "web" },
  { label: "Di Động", value: "mobile" },
  { label: "Blockchain", value: "blockchain" },
  { label: "AI", value: "ai" },
];

const statusColor: Record<ProjectStatus, string> = {
  "Đang Phát Triển": "bg-primary/20 text-primary",
  "Hoàn Thành": "bg-green-500/20 text-green-400",
  "Tạm Dừng": "bg-accent/20 text-accent",
  "Thực Hành": "bg-blue-500/20 text-blue-400",
};

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.categories.includes(activeCategory));

  return (
    <section id="projects" className="section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gradient-primary">
            Dự Án Nổi Bật
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-8" />

          {/* Category filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.name}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass-card-hover p-6 flex flex-col"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-foreground">{project.name}</h3>
                <span className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap ${statusColor[project.status]}`}>
                  {project.status}
                </span>
              </div>

              <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-1">
                {project.description}
              </p>

              {project.highlights && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.highlights.map((h) => (
                    <span key={h} className="text-xs px-2 py-0.5 rounded-md bg-primary/5 text-primary/80 border border-primary/10">
                      {h}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs px-2.5 py-1 rounded-md bg-secondary text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border">
                <div className="text-xs text-muted-foreground">
                  <span className="text-foreground/70">{project.role}</span>
                  {project.teamSize && <span> · Team {project.teamSize}</span>}
                  <span> · {project.year}</span>
                </div>
                <div className="flex gap-2">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      title="Open website"
                    >
                      <Globe size={16} />
                    </a>
                  )}
                  {project.mobileUrl && (
                    <a
                      href={project.mobileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      title="Open mobile app"
                    >
                      <Smartphone size={16} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
