"use client";

import React, { useState, useEffect } from "react";
import { ArrowDownToLine, Menu, X } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section spy
      const sections = ["home", "about", "skills", "projects", "resume", "contact"];
      const scrollPos = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-apple-black/80 backdrop-blur-xl border-b border-apple-hairline"
          : "bg-apple-black/40 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Left: Brand Monogram & Name */}
        <a
          href="#home"
          className="flex items-center gap-3 text-apple-primary hover:text-white transition-opacity group"
          aria-label="Gopal Krishna - Home"
        >
          <span className="font-sans font-bold text-lg tracking-tight text-white group-hover:text-apple-blue-dark transition-colors">
            GK
          </span>
          <span className="h-4 w-[1px] bg-white/20" aria-hidden="true" />
          <span className="font-sans font-medium text-sm text-apple-secondary group-hover:text-white transition-colors">
            Gopal Krishna
          </span>
        </a>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const sectionId = item.href.replace("#", "");
            const isActive = activeSection === sectionId;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 text-[13px] font-normal transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-apple-secondary hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-apple-blue-dark rounded-full transition-all"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: View Resume Pill CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="#resume"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-apple-pill border border-white/20 hover:border-white/40 text-xs font-normal text-white hover:bg-white/5 transition-all apple-btn-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apple-blue"
          >
            <span>View Resume</span>
            <ArrowDownToLine size={13} className="text-apple-secondary" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-apple-secondary hover:text-white rounded-lg focus:outline-none"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-apple-tile-1/95 backdrop-blur-2xl border-b border-apple-hairline px-6 py-6 transition-all animate-fadeIn">
          <nav className="flex flex-col space-y-4" aria-label="Mobile Navigation">
            {navItems.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-normal py-2 border-b border-white/5 flex items-center justify-between ${
                    isActive ? "text-apple-blue-dark font-medium" : "text-apple-secondary"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-apple-blue-dark" />}
                </a>
              );
            })}
            <div className="pt-4">
              <a
                href="#resume"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-apple-pill bg-white/10 border border-white/20 text-sm font-medium text-white hover:bg-white/15 transition-all"
              >
                <span>View Resume</span>
                <ArrowDownToLine size={15} />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
