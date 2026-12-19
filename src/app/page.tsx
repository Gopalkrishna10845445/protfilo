import React from "react";
import { AtmosphereBackdrop } from "@/components/background/AtmosphereBackdrop";
import { Navbar } from "@/components/navigation/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { WorkSection } from "@/components/work/WorkSection";
import { AboutSection } from "@/components/about/AboutSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-canvas text-ink-primary overflow-x-hidden">
      <AtmosphereBackdrop />
      <Navbar />

      <main
        id="main-content"
        className="relative z-10 flex flex-col gap-[160px] tablet:gap-[240px]"
      >
        <HeroSection />
        <ScrollReveal>
          <WorkSection />
        </ScrollReveal>
        <ScrollReveal>
          <AboutSection />
        </ScrollReveal>
        <ScrollReveal>
          <ContactSection />
        </ScrollReveal>
      </main>
    </div>
  );
}
