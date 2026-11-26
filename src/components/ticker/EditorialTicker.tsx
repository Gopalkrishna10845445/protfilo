"use client";

import React from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { ScrollBasedVelocity } from "@/components/ui/scroll-based-velocity";
import { GithubIcon, LinkedinIcon } from "@/components/icons/TechIcons";

export function EditorialTicker() {
  // Reusable 3-item block: LinkedIn, GitHub, and Email
  const renderIdentityItems = (keyPrefix: string) => (
    <React.Fragment key={keyPrefix}>
      {/* 1. LinkedIn */}
      <a
        href="https://linkedin.com/in/gopal-krishna"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors underline decoration-white/20 hover:decoration-apple-blue-dark decoration-2 underline-offset-8 group cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-apple-blue rounded"
        aria-label="LinkedIn Profile: gopal-krishna"
      >
        <LinkedinIcon size={22} className="text-white/60 group-hover:text-white transition-colors" />
        <span>linkedin / gopal-krishna</span>
        <ArrowUpRight size={20} className="text-apple-blue-dark group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </a>

      <span className="w-2 h-2 rounded-full bg-apple-blue-dark shrink-0" aria-hidden="true" />

      {/* 2. GitHub */}
      <a
        href="https://github.com/Gopalkrishna10845445"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors underline decoration-white/20 hover:decoration-apple-blue-dark decoration-2 underline-offset-8 group cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-apple-blue rounded"
        aria-label="GitHub Profile: Gopalkrishna10845445"
      >
        <GithubIcon size={22} className="text-white/60 group-hover:text-white transition-colors" />
        <span>github / gopalkrishna10845445</span>
        <ArrowUpRight size={20} className="text-apple-blue-dark group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </a>

      <span className="w-2 h-2 rounded-full bg-apple-blue-dark shrink-0" aria-hidden="true" />

      {/* 3. Email */}
      <a
        href="mailto:gopal.krishna10845445@gmail.com"
        className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors underline decoration-white/20 hover:decoration-apple-blue-dark decoration-2 underline-offset-8 group cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-apple-blue rounded"
        aria-label="Email: gopal.krishna10845445@gmail.com"
      >
        <Mail size={22} className="text-white/60 group-hover:text-white transition-colors" />
        <span>gopal.krishna10845445@gmail.com</span>
        <ArrowUpRight size={20} className="text-apple-blue-dark group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </a>

      <span className="w-2 h-2 rounded-full bg-apple-blue-dark shrink-0" aria-hidden="true" />
    </React.Fragment>
  );

  const tickerContent = (
    <div className="inline-flex items-center gap-6 sm:gap-10 px-4 sm:px-8 font-sans font-bold uppercase tracking-tight text-2xl sm:text-4xl lg:text-5xl text-white/30">
      {renderIdentityItems("set-1")}
      {renderIdentityItems("set-2")}
    </div>
  );

  return (
    <section
      aria-label="Editorial Links Ticker"
      className="relative w-full bg-apple-black py-10 sm:py-16 overflow-hidden border-t border-apple-hairline/40 select-none"
    >
      {/* Edge gradient fade masks for refined Apple transition */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        <ScrollBasedVelocity
          default_velocity={3.5}
          numRows={1}
          className="py-2.5 sm:py-3.5"
        >
          {tickerContent}
        </ScrollBasedVelocity>
      </div>
    </section>
  );
}

export default EditorialTicker;
