import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import TestimonialAndContactSection from "@/components/TestimonialAndContactSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Anil Parajuli — Full-Stack Web Developer",
  description:
    "I build high-performance web applications that solve real-world problems and deliver great user experiences.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#111827]">
      <Navbar />
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <TestimonialAndContactSection />
      <Footer />
    </main>
  );
}
