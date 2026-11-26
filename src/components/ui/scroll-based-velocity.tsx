"use client";

import React, { useRef, useEffect, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";

export interface ScrollBasedVelocityProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Text to repeat across the velocity rows */
  text?: string;
  /** Base scrolling velocity (default: 5) */
  default_velocity?: number;
  /** Number of marquee rows (default: 2) */
  numRows?: number;
  /** Optional custom CSS classes for row typography */
  className?: string;
  /** Optional custom children to render instead of plain text */
  children?: React.ReactNode;
}

interface VelocityRowProps {
  children: React.ReactNode;
  baseVelocity: number;
  className?: string;
  reduceMotion: boolean;
}

/**
 * Mathematical wrap function to seamlessly loop infinite content
 */
function wrap(min: number, max: number, v: number): number {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

function VelocityRow({
  children,
  baseVelocity = 5,
  className,
  reduceMotion,
}: VelocityRowProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  // Seamless percentage wrap for 4 repeated clones: -25% to 0%
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);

  const directionFactor = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    // When reduced motion is enabled, coast at a very slow constant drift with zero velocity spikes
    if (reduceMotion) {
      const moveBy = baseVelocity * 0.15 * (delta / 1000);
      baseX.set(baseX.get() + moveBy);
      return;
    }

    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    // Flip direction based on scroll direction
    const currentVelocity = velocityFactor.get();
    if (currentVelocity < 0) {
      directionFactor.current = -1;
    } else if (currentVelocity > 0) {
      directionFactor.current = 1;
    }

    // Accelerate with scroll velocity
    moveBy += directionFactor.current * moveBy * Math.abs(currentVelocity);

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="w-full overflow-hidden whitespace-nowrap flex flex-nowrap select-none">
      <motion.div
        className={cn("inline-flex flex-nowrap items-center will-change-transform", className)}
        style={{ x }}
      >
        <div className="inline-flex items-center shrink-0">{children}</div>
        <div className="inline-flex items-center shrink-0">{children}</div>
        <div className="inline-flex items-center shrink-0">{children}</div>
        <div className="inline-flex items-center shrink-0">{children}</div>
      </motion.div>
    </div>
  );
}

export function ScrollBasedVelocity({
  text,
  default_velocity = 5,
  numRows = 2,
  className,
  children,
  ...props
}: ScrollBasedVelocityProps) {
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  const content = children || (
    <span className="mx-4 sm:mx-6 inline-block font-sans font-bold tracking-tight">
      {text}
    </span>
  );

  return (
    <div
      className="relative w-full overflow-hidden select-none py-2"
      {...props}
    >
      {Array.from({ length: numRows }).map((_, i) => {
        const rowContent =
          Array.isArray(children) && children[i] !== undefined
            ? children[i]
            : content;

        return (
          <VelocityRow
            key={i}
            baseVelocity={i % 2 === 0 ? default_velocity : -default_velocity}
            className={className}
            reduceMotion={mounted && Boolean(prefersReducedMotion)}
          >
            {rowContent}
          </VelocityRow>
        );
      })}
    </div>
  );
}

export const VelocityScroll = ScrollBasedVelocity;

export default ScrollBasedVelocity;
