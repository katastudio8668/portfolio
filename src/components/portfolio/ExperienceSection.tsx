import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap } from "lucide-react";

interface ExperienceItem {
  period: string;
  company: string;
  role: string;
  description: string[];
  type: "work" | "education";
}

const experiences: ExperienceItem[] = [
  {
    period: "2024 - Hiện tại",
    company: "Freelance",
    role: "Senior Frontend / Full-stack Engineer",
    description: [
      "Phát triển giao diện AI assistant & landing page (Xeleb)",
      "Phát triển hệ thống CMS/UMS và quản lý nội dung",
      "Phát triển giao diện ứng dụng blockchain & mini-game Telegram",
      "Phát triển landing page thương hiệu (Kata Makeup)",
    ],
    type: "work",
  },
  {
    period: "2023 - 2024",
    company: "TiTan Technology",
    role: "Full-stack Developer",
    description: [
      "Kỹ sư chính cho Auvenir, Flymore, Titan Core",
      "Phát triển cả frontend (ReactJS, Mantine) & backend (NestJS, .Net)",
      "Dẫn dắt nhóm FE 6 thành viên, code review & provide solutions",
    ],
    type: "work",
  },
  {
    period: "2022 - 2023",
    company: "Freelance",
    role: "Frontend Developer",
    description: [
      "Phát triển 0xtool - on-chain analytics ($200K Google Cloud funding)",
      "Xây dựng landing pages cho các dự án blockchain: SEOLEO, 4Ward AI, Nixus",
    ],
    type: "work",
  },
  {
    period: "2021 - 2022",
    company: "ISOFH",
    role: "Frontend Developer",
    description: [
      "Xây dựng dashboard Command Center cho quản lý bệnh viện",
      "Phát triển UI quản lý nguồn lực y tế",
      "Cải thiện thời gian tải và phản hồi tương tác",
    ],
    type: "work",
  },
  {
    period: "2019 - 2021",
    company: "TiTan Technology",
    role: "Full-stack Developer",
    description: [
      "Phát triển Auvenir - hệ thống kiểm toán với team 400+ người",
      "Xây dựng cả frontend (ReactJS) & backend (.Net Core)",
      "Triển khai microservices, Docker containerization",
    ],
    type: "work",
  },
  {
    period: "2017 - 2018",
    company: "KoLab LLC / Curio",
    role: "Frontend Developer",
    description: [
      "Phát triển Maestro - hệ thống quản lý lịch trình cho người nổi tiếng",
      "Làm việc trong team 20 người với ReactJS & Redux",
    ],
    type: "work",
  },
  {
    period: "2016 - 2017",
    company: "Citynow",
    role: "Full-stack Developer",
    description: [
      "Phát triển Swallow - nền tảng môi giới việc làm & du học Nhật Bản",
      "Full-stack với ReactJS, ScalaJS, PostgreSQL",
    ],
    type: "work",
  },
  {
    period: "2015 - 2016",
    company: "GameLoft",
    role: "Game Developer",
    description: [
      "Phát triển game và bắt đầu sự nghiệp lập trình chuyên nghiệp",
    ],
    type: "work",
  },
  {
    period: "2011 - 2015",
    company: "ĐH Khoa học Tự nhiên TP.HCM",
    role: "Cử nhân Công nghệ Phần mềm",
    description: [
      "Bachelor of Software Technology",
      "Ho Chi Minh City University of Science",
    ],
    type: "education",
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gradient-primary">
            Kinh Nghiệm
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={`${exp.company}-${exp.period}`}
                initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-start mb-8 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full bg-primary border-2 border-background -translate-x-1.5 mt-6 z-10" />

                {/* Content */}
                <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? "md:pr-0 md:mr-auto md:text-right" : "md:pl-0 md:ml-auto"}`}>
                  <div className="glass-card-hover p-5">
                    <div className={`flex items-center gap-2 mb-2 ${isLeft ? "md:justify-end" : ""}`}>
                      {exp.type === "education" ? (
                        <GraduationCap size={16} className="text-accent" />
                      ) : (
                        <Briefcase size={16} className="text-primary" />
                      )}
                      <span className="text-xs font-mono text-primary">{exp.period}</span>
                    </div>
                    <h3 className="text-base font-semibold text-foreground mb-1">{exp.company}</h3>
                    <p className="text-sm text-accent mb-3">{exp.role}</p>
                    <ul className={`space-y-1.5 ${isLeft ? "md:text-right" : ""}`}>
                      {exp.description.map((desc, i) => (
                        <li key={i} className="text-xs text-muted-foreground leading-relaxed">
                          {desc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
