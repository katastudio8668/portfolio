import Navbar from "@/components/portfolio/Navbar";
import HeroSection from "@/components/portfolio/HeroSection";
import CredibilitySection from "@/components/portfolio/CredibilitySection";
import AboutSection from "@/components/portfolio/AboutSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import ExperienceSection from "@/components/portfolio/ExperienceSection";
import ContactSection from "@/components/portfolio/ContactSection";
import Footer from "@/components/portfolio/Footer";
import GlobalBackground from "@/components/portfolio/GlobalBackground";
import SectionDivider from "@/components/portfolio/SectionDivider";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;

    window.requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ block: "start" });
    });
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <GlobalBackground />
      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <CredibilitySection />
        <ProjectsSection />
        <SectionDivider variant="glow" />
        <SkillsSection />
        <SectionDivider variant="glow" />
        <ExperienceSection />
        <SectionDivider variant="fade" />
        <AboutSection />
        <SectionDivider variant="fade" />
        <ContactSection />
        <SectionDivider variant="wave" />
        <Footer />
      </div>
    </main>
  );
};

export default Index;
