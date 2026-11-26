/* eslint-disable */
"use client";

import React, { useState, useEffect, useRef } from "react";

interface ScrambleTextProps {
  text: string;
  characters?: string;
  speed?: number; // ms per frame
  triggerOnView?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

const DEFAULT_CHARS = "!<>-_\\/[]{}—=+*^?#_0123456789";

/**
 * Scramble Text — Originkit inspired component
 * Animates text with a cinematic glyph decipher reveal when scrolled into view.
 * Respects prefers-reduced-motion.
 */
export default function ScrambleText({
  text,
  characters = DEFAULT_CHARS,
  speed = 35,
  triggerOnView = true,
  className = "",
  style,
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState<string>(text);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef<boolean>(false);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    // Respect user's motion preference
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setDisplayText(text);
      return;
    }

    const startScramble = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const targetText = text;
      const length = targetText.length;
      let iteration = 0;
      const maxIterations = length * 3;

      const run = () => {
        iteration++;
        const resolvedChars = Math.floor((iteration / maxIterations) * length);

        const nextStr = targetText
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < resolvedChars) {
              return targetText[index];
            }
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join("");

        setDisplayText(nextStr);

        if (iteration < maxIterations) {
          setTimeout(() => {
            animationFrameRef.current = requestAnimationFrame(run);
          }, speed);
        } else {
          setDisplayText(targetText);
        }
      };

      run();
    };

    if (!triggerOnView) {
      startScramble();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          startScramble();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [text, characters, speed, triggerOnView]);

  return (
    <span ref={elementRef} className={className} style={style}>
      {displayText}
    </span>
  );
}

ScrambleText.displayName = "Scramble Text";
