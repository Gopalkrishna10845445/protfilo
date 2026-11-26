/* eslint-disable */
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TextMorphProps {
  words: string[];
  interval?: number; // ms between word transitions
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Text Morph — Originkit inspired component
 * Cycles through a list of words with a fluid blur-and-scale morph that melts each phrase into the next.
 * Respects prefers-reduced-motion.
 */
export default function TextMorph({
  words,
  interval = 3200,
  className = "",
  style,
}: TextMorphProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const isReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(isReduced);

    if (!words || words.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % words.length);
    }, interval);

    return () => clearInterval(timer);
  }, [words, interval]);

  if (!words || words.length === 0) return null;

  const currentWord = words[currentIndex];

  return (
    <span
      className={`inline-flex items-center justify-center relative overflow-visible ${className}`}
      style={{
        verticalAlign: "baseline",
        ...style,
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={currentWord}
          initial={
            reducedMotion
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  y: 10,
                  filter: "blur(6px)",
                  scale: 0.97,
                }
          }
          animate={
            reducedMotion
              ? { opacity: 1 }
              : {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  scale: 1,
                }
          }
          exit={
            reducedMotion
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  y: -10,
                  filter: "blur(6px)",
                  scale: 1.03,
                }
          }
          transition={{
            duration: reducedMotion ? 0.2 : 0.45,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block whitespace-nowrap text-apple-blue-dark"
        >
          {currentWord}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

TextMorph.displayName = "Text Morph";
