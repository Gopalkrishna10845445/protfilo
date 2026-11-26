"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const VelourBolster = dynamic(
  () => import("@/components/originkit/ui/velour-bolster"),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 rounded-full border-2 border-[#0066CC] border-t-transparent animate-spin" />
        <span className="text-sm font-mono text-white/50">Loading Velour Bolster...</span>
      </div>
    ),
  }
);

export default function ResumePage() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center bg-[#050309] overflow-hidden select-none">
      {/* Back navigation pill */}
      <div className="absolute top-6 left-6 z-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/70 hover:text-white transition-all backdrop-blur-md"
        >
          <ArrowLeft size={14} />
          <span>Back to Portfolio</span>
        </Link>
      </div>

      {/* Centred full-screen Velour Bolster frame */}
      <div className="w-full max-w-[1200px] aspect-[1200/800] p-4 flex items-center justify-center">
        <VelourBolster
          text="VIEW RESUME"
          link="/Dasari_Gopal_Krishna_Resume_Revised.pdf"
          fabric="#0066CC"
          textColor="#FFFFFF"
          background="transparent"
          buttonWidth={500}
          buttonHeight={172}
          radius={86}
          advanced={{
            hem: 5,
            nap: 100,
            fuzz: 0.45,
            glow: 0,
            pile: 100,
            sheen: 100,
            shadow: 28,
            wrinkles: 100,
            lightAngle: 35,
            lightHeight: 41,
          }}
        />
      </div>
    </main>
  );
}
