import Navbar from "@/components/portfolio/Navbar";
import HeroSection from "@/components/portfolio/HeroSection";
import HeroFlipWrapper from "@/components/portfolio/HeroFlipWrapper";
import AboutSection from "@/components/portfolio/AboutSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import ExperienceSection from "@/components/portfolio/ExperienceSection";
import ContactSection from "@/components/portfolio/ContactSection";
import Footer from "@/components/portfolio/Footer";
import FallingStickers from "@/components/portfolio/FallingStickers";
import GlobalBackground from "@/components/portfolio/GlobalBackground";
import SectionDivider from "@/components/portfolio/SectionDivider";

const Index = () => {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#16231A]">
      <GlobalBackground />
      <div className="relative z-10">
        <FallingStickers />
        <Navbar />
        <HeroFlipWrapper>
          <HeroSection />
        </HeroFlipWrapper>
        <SectionDivider variant="fade" />
        <AboutSection />
        <SectionDivider variant="glow" />
        <SkillsSection />
        <SectionDivider variant="wave" />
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
