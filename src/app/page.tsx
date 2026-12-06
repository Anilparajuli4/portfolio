import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import TestimonialAndContactSection from "@/components/TestimonialAndContactSection";
import Footer from "@/components/Footer";
import ScrollObserver from "@/components/ScrollObserver";

export default function Home() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen bg-[#FAF8F5] dark:bg-[#0B1914] text-[#111827] dark:text-[#F0FDF4] transition-colors duration-200 outline-none"
    >
      <Navbar />
      <ScrollObserver />
      <HeroSection />
      <div className="reveal">
        <SkillsSection />
      </div>
      <div className="reveal">
        <ProjectsSection />
      </div>
      <div className="reveal">
        <ExperienceSection />
      </div>
      <div className="reveal">
        <TestimonialAndContactSection />
      </div>
      <Footer />
    </main>
  );
}
