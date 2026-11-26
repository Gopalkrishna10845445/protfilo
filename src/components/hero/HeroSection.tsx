"use client";

import React from "react";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import { PixelCanvas } from "@/components/ui/pixel-canvas";

const GlobeStudy = dynamic(
  () => import("@/components/originkit/ui/globe-study"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full min-h-[420px] sm:min-h-[500px] lg:min-h-[600px] flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-apple-blue border-t-transparent animate-spin" />
      </div>
    ),
  }
);

export function HeroSection() {
  const [mounted, setMounted] = React.useState(false);
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const showReducedMotion = mounted && Boolean(reduceMotion);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: showReducedMotion ? 0 : 0.12,
        delayChildren: showReducedMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants: Variants = showReducedMotion
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 },
      }
    : {
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.75,
            ease: [0.16, 1, 0.3, 1],
          },
        },
      };

  return (
    <section
      id="home"
      className="relative isolate min-h-[94vh] flex items-center justify-center pt-28 pb-14 overflow-hidden bg-apple-black select-none"
    >
      {/* Background Layer 1: Unified Atmospheric Nebula (z-index: -20) — seamlessly bridges the entire hero with zero vertical boundary */}
      <div
        className="absolute inset-0 -z-20 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        {/* Soft celestial core glow positioned behind the right-center celestial focal point */}
        <div
          className="absolute right-[2%] sm:right-[6%] lg:right-[10%] top-1/2 -translate-y-1/2 w-[520px] h-[520px] sm:w-[640px] sm:h-[640px] lg:w-[760px] lg:h-[760px] rounded-full opacity-35 blur-[100px] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(41, 151, 255, 0.18) 0%, rgba(0, 102, 204, 0.05) 50%, transparent 75%)",
          }}
        />
        {/* Subtle continuous atmospheric bridge diffused across the center into the text area */}
        <div
          className="absolute left-[20%] sm:left-[25%] top-1/2 -translate-y-1/2 w-[650px] h-[400px] rounded-full opacity-15 blur-[120px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(0, 113, 227, 0.14) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Background Layer 2: Unified PixelCanvas Field (z-index: -10) — symmetric vignette, no horizontal drop-off */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none select-none overflow-hidden"
        style={{
          maskImage:
            "radial-gradient(ellipse 92% 88% at 50% 50%, rgba(0,0,0,1) 45%, rgba(0,0,0,0.75) 80%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 92% 88% at 50% 50%, rgba(0,0,0,1) 45%, rgba(0,0,0,0.75) 80%, rgba(0,0,0,0) 100%)",
        }}
        aria-hidden="true"
      >
        <PixelCanvas
          className="absolute inset-0 h-full w-full"
          colors={["#2997FF", "#0066CC", "#70B4FF", "#FFFFFF"]}
          speed={0.012}
          interactive={true}
          particleCount={850}
          reducedMotion={showReducedMotion}
        />
      </div>

      {/* Main Foreground Container (z-index: 10) */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Column: Editorial Typography & Intentional CTAs */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={mounted ? "visible" : "hidden"}
          className="lg:col-span-7 flex flex-col justify-center space-y-7 z-10"
        >
          {/* Professional Status Label */}
          <motion.div variants={itemVariants} className="flex items-center">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-apple-pill bg-white/[0.03] border border-white/10 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-apple-blue-dark opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-apple-blue-dark" />
              </span>
              <span className="text-[11px] font-medium tracking-wider uppercase text-apple-blue-dark font-mono">
                Full-Stack Developer
              </span>
            </div>
          </motion.div>

          {/* Master Headline: Large, bold, modern typography with subtle blue gradient on "Better Digital" */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl lg:text-[62px] xl:text-[68px] font-semibold tracking-[-0.035em] text-white leading-[1.06] max-w-2xl"
          >
            Building{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#72B6FF] to-apple-blue-dark">
              Better Digital
            </span>
            <br className="hidden sm:inline" />
            {" "}Experiences
          </motion.h1>

          {/* Concise, Honest Introduction */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg lg:text-[18px] leading-relaxed text-[#A1A1A6] max-w-xl font-normal"
          >
            A Computer Science student focused on building practical full-stack applications and developing strong software engineering fundamentals.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-apple-pill bg-gradient-to-r from-[#0066CC] to-[#0077ED] hover:from-[#0071E3] hover:to-[#2997FF] text-white text-sm font-medium transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_8px_20px_-4px_rgba(0,102,204,0.45)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_12px_28px_-4px_rgba(41,151,255,0.55)] apple-btn-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apple-blue"
            >
              <span>Explore My Work</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>

            <a
              href="#about"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-apple-pill bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 text-sm font-medium text-white/90 hover:text-white transition-all backdrop-blur-md apple-btn-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            >
              <span>Learn More</span>
              <ArrowRight
                size={15}
                className="text-apple-secondary group-hover:text-white transition-all duration-200 group-hover:translate-x-0.5"
              />
            </a>
          </motion.div>

          {/* Subtle Key Metrics / Focus Areas */}
          <motion.div
            variants={itemVariants}
            className="pt-6 grid grid-cols-3 gap-6 sm:gap-8 border-t border-white/10 max-w-lg"
          >
            <div>
              <div className="text-[11px] uppercase tracking-wider text-apple-muted font-medium font-mono">
                Domain
              </div>
              <div className="text-sm sm:text-[15px] font-medium text-white mt-1 tracking-tight">
                Full-Stack Dev
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-apple-muted font-medium font-mono">
                Core Stack
              </div>
              <div className="text-sm sm:text-[15px] font-medium text-white mt-1 tracking-tight">
                Python &amp; React
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-apple-muted font-medium font-mono">
                Graduation
              </div>
              <div className="text-sm sm:text-[15px] font-medium text-white mt-1 tracking-tight">
                Class of 2027
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Originkit Globe Study Centerpiece with Seamless Integration */}
        <div className="lg:col-span-5 relative z-10 w-full h-[420px] sm:h-[500px] lg:h-[600px] flex items-center justify-center select-none overflow-visible">
          <GlobeStudy
            background="transparent"
            baseColor="#F0F4F8"
            accentColor="#2997FF"
            rings={true}
            speed={85}
            density={55}
            glyphSize={95}
            globe={{
              radius: 104,
              drift: 190,
              letters: 100,
            }}
            pointer={{
              pins: 8,
              zoom: 100,
              light: 120,
            }}
            style={{
              minWidth: 0,
              minHeight: 0,
              width: "100%",
              height: "100%",
            }}
          />
        </div>
      </div>
    </section>
  );
}
