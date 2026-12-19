"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";
import { PROFILE } from "@/data/portfolio";

interface CopyEmailPillProps {
  widthClass?: string;
}

export function CopyEmailPill({
  widthClass = "w-full max-w-[328px] tablet:w-[360px] tablet:max-w-[360px]",
}: CopyEmailPillProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <Magnetic maxOffset={8} className={widthClass}>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy email address ${PROFILE.email}`}
        className="liquid-glass-pill group relative overflow-hidden w-full h-[64px] tablet:h-[80px] px-6 tablet:px-8 rounded-pill flex items-center justify-center text-ink-primary cursor-pointer"
      >
        <span className="sr-only" aria-live="polite">
          {copied ? `Copied ${PROFILE.email} to clipboard` : ""}
        </span>
        {copied ? (
          <span className="inline-flex items-center gap-2 text-[16px] leading-[28px] text-white font-medium">
            <Check size={18} className="text-emerald-400" aria-hidden="true" />
            <span>Copied to clipboard</span>
          </span>
        ) : (
          <span className="relative h-[30px] w-full overflow-hidden flex items-center justify-center">
            <span className="inline-flex items-center gap-2 text-[18px] leading-[30px] text-ink-primary transition-transform duration-300 ease-out group-hover:-translate-y-[34px] group-focus-visible:-translate-y-[34px]">
              <span>Email me</span>
              <Copy size={15} className="opacity-60" aria-hidden="true" />
            </span>
            <span className="absolute inset-0 inline-flex items-center justify-center text-[15px] leading-[30px] text-ink-primary translate-y-[34px] transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 truncate">
              {PROFILE.email}
            </span>
          </span>
        )}
      </button>
    </Magnetic>
  );
}
