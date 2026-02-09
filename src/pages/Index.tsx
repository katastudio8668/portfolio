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

/** Content revealed behind the hero as it flips (Page 2) */
const BehindHeroContent = () => (
  <div className="h-full flex flex-col">
    <TechMarquee />
    <div className="flex-1 overflow-hidden">
      <AboutSection />
    </div>
  </div>
);

const Index = () => {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <GlobalBackground />
      <div className="relative z-10">
        <FallingStickers />
        <Navbar />
        {/* Page flip: Hero (page 1) flips up revealing TechMarquee + About (page 2) */}
        <HeroFlipWrapper behindContent={<BehindHeroContent />}>
          <HeroSection />
        </HeroFlipWrapper>
        {/* Normal flow continues after flip area */}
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
    </main>
  );
};

export default Index;
