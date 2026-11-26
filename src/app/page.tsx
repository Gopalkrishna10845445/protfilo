import React from "react";
import { Navbar } from "@/components/navigation/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { AboutSection } from "@/components/about/AboutSection";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { ResumeSection } from "@/components/resume/ResumeSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { EditorialTicker } from "@/components/ticker/EditorialTicker";
import { Footer } from "@/components/footer/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-apple-black text-apple-primary selection:bg-apple-blue selection:text-white">
      {/* Pinned Minimalist Navigation */}
      <Navbar />

      {/* Main Experience Stream */}
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ResumeSection />
        <ContactSection />
        <EditorialTicker />
      </main>

      {/* 4-Column Structured Footer */}
      <Footer />
    </div>
  );
}
