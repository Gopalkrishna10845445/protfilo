"use client";

import React from "react";
import { Mail, ArrowUp, ArrowRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../icons/TechIcons";
import { LiquidGlass } from "@/components/ui/liquid-glass";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative bg-apple-black pt-12 overflow-hidden select-none">
      {/* Subtle organic ambient depth layer behind translucent liquid glass tray (Apple Palette) */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -left-16 w-[32rem] h-[32rem] rounded-full bg-apple-blue-dark/12 blur-[120px] animate-drift-slow" />
        <div className="absolute -bottom-28 right-1/4 w-[36rem] h-[36rem] rounded-full bg-apple-blue/10 blur-[130px] animate-drift-slow-reverse" />
        <div className="absolute top-1/3 -right-20 w-80 h-80 rounded-full bg-white/[0.04] blur-[100px] animate-drift-slow" />
      </div>

      {/* Liquid Glass Floating Tray with WebGL Refraction */}
      <footer className="relative text-white rounded-t-[32px] sm:rounded-t-[44px] border-t border-white/[0.14] border-x border-white/[0.04] shadow-2xl overflow-hidden">
        <LiquidGlass
          borderRadius={44}
          topOnlyRadius={true}
          blurRadius={6.0}
          edgeIntensity={0.03}
          rimIntensity={0.08}
          tintOpacity={0.52}
          className="pt-16 pb-12"
        >
          <div className="relative z-10 max-w-7xl mx-auto px-6">
            {/* Main 4-Column Grid matching visual references */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
              {/* Column 1: Brand & Philosophy */}
              <div className="lg:col-span-4 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-white">Gopal Krishna</h3>
                  <p className="text-xs text-apple-muted font-medium mt-1">
                    Full-Stack Developer | Computer Science Student
                  </p>
                </div>
                <p className="text-sm text-apple-secondary leading-relaxed max-w-sm font-normal">
                  Building practical software experiences through clean interfaces, thoughtful engineering, and continuous learning.
                </p>
                {/* Social Icons cluster */}
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href="https://github.com/Gopalkrishna10845445"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-apple-secondary hover:text-white transition-all shadow-sm"
                    aria-label="GitHub Profile"
                  >
                    <GithubIcon size={16} />
                  </a>
                  <a
                    href="https://linkedin.com/in/gopal-krishna"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-apple-secondary hover:text-white transition-all shadow-sm"
                    aria-label="LinkedIn Profile"
                  >
                    <LinkedinIcon size={16} />
                  </a>
                  <a
                    href="mailto:gopal.krishna10845445@gmail.com"
                    className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-apple-secondary hover:text-white transition-all shadow-sm"
                    aria-label="Send Direct Email"
                  >
                    <Mail size={16} />
                  </a>
                </div>
              </div>

              {/* Column 2: Explore Navigation Links */}
              <div className="lg:col-span-2 space-y-3">
                <h4 className="text-xs font-semibold tracking-wider uppercase text-apple-muted font-mono">
                  EXPLORE
                </h4>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <a href="#home" className="text-apple-secondary hover:text-white transition-colors">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="#about" className="text-apple-secondary hover:text-white transition-colors">
                      About
                    </a>
                  </li>
                  <li>
                    <a href="#skills" className="text-apple-secondary hover:text-white transition-colors">
                      Skills
                    </a>
                  </li>
                  <li>
                    <a href="#projects" className="text-apple-secondary hover:text-white transition-colors">
                      Projects
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="text-apple-secondary hover:text-white transition-colors">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              {/* Column 3: Technologies */}
              <div className="lg:col-span-2 space-y-3">
                <h4 className="text-xs font-semibold tracking-wider uppercase text-apple-muted font-mono">
                  TECHNOLOGIES
                </h4>
                <ul className="space-y-2.5 text-sm text-apple-secondary">
                  <li>Python</li>
                  <li>FastAPI</li>
                  <li>React</li>
                  <li>TypeScript</li>
                  <li>PostgreSQL</li>
                  <li>Git &amp; GitHub</li>
                </ul>
              </div>

              {/* Column 4: Get In Touch & Action CTA */}
              <div className="lg:col-span-4 space-y-4">
                <h4 className="text-xs font-semibold tracking-wider uppercase text-apple-muted font-mono">
                  GET IN TOUCH
                </h4>
                <ul className="space-y-2 text-xs text-apple-secondary">
                  <li className="flex items-center gap-2 text-apple-secondary hover:text-white transition-colors">
                    <Mail size={14} className="text-apple-secondary shrink-0" />
                    <a href="mailto:gopal.krishna10845445@gmail.com" className="truncate">
                      gopal.krishna10845445@gmail.com
                    </a>
                  </li>
                  <li className="flex items-center gap-2 text-apple-secondary hover:text-white transition-colors">
                    <GithubIcon size={14} className="text-apple-secondary shrink-0" />
                    <a
                      href="https://github.com/Gopalkrishna10845445"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="truncate"
                    >
                      github.com/Gopalkrishna10845445
                    </a>
                  </li>
                  <li className="flex items-center gap-2 text-apple-secondary hover:text-white transition-colors">
                    <LinkedinIcon size={14} className="text-apple-secondary shrink-0" />
                    <a
                      href="https://linkedin.com/in/gopal-krishna"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="truncate"
                    >
                      linkedin.com/in/gopal-krishna
                    </a>
                  </li>
                </ul>

                <div className="pt-2">
                  <p className="text-xs text-apple-muted mb-3 font-normal">
                    Have an idea or opportunity? Let&apos;s connect.
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-apple-pill bg-apple-blue hover:bg-apple-blue-focus text-white text-xs font-medium transition-all apple-btn-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apple-blue"
                  >
                    <span>Contact Me</span>
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Legal Row */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-apple-muted">
              <div>
                &copy; 2026{" "}
                <a
                  href="mailto:gopal.krishna10845445@gmail.com"
                  className="text-apple-secondary hover:text-white transition-colors underline decoration-white/20 hover:decoration-apple-blue-dark underline-offset-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-apple-blue rounded"
                >
                  Gopal
                </a>{" "}
                Krishna. All rights reserved.
              </div>
              <button
                type="button"
                onClick={scrollToTop}
                className="flex items-center gap-1.5 text-apple-secondary hover:text-white transition-colors py-1 px-2 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-apple-blue cursor-pointer"
              >
                <span>Back to top</span>
                <ArrowUp size={13} />
              </button>
            </div>
          </div>
        </LiquidGlass>
      </footer>
    </div>
  );
}
