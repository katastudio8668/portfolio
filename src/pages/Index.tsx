import Navbar from "@/components/portfolio/Navbar";
import HeroSection from "@/components/portfolio/HeroSection";
import HeroFlipWrapper from "@/components/portfolio/HeroFlipWrapper";
import TechMarquee from "@/components/portfolio/TechMarquee";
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
    <main className="relative min-h-screen overflow-x-hidden">
      <GlobalBackground />
      <div className="relative z-10">
        <FallingStickers />
        <Navbar />
        {/* Hero with flip effect - overlaps content below */}
        <HeroFlipWrapper>
          <HeroSection />
        </HeroFlipWrapper>
        {/* Content starts immediately behind hero via negative margin */}
        <div className="relative z-10" style={{ marginTop: "-100vh" }}>
          <div style={{ height: "100vh" }} aria-hidden /> {/* spacer for scroll sync */}
          <TechMarquee />
          <SectionDivider variant="fade" />
          <AboutSection />
          <SectionDivider variant="glow" />
          <SkillsSection />
          <SectionDivider variant="wave" />
          <ProjectsSection />
          <SectionDivider variant="glow" />
          <ExperienceSection />
          <SectionDivider variant="fade" />
          <ContactSection />
          <SectionDivider variant="wave" />
          <Footer />
        </div>
      </div>
    </main>
  );
};

export default Index;
