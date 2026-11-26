"use client";

import React, { useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";

export interface PixelCanvasProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Size of each pixel cell in pixels */
  gap?: number;
  /** Speed of the trailing decay (lower = longer-lasting trail, slower drift) */
  speed?: number;
  /** Array of colors for pixels - will interpolate through them as trail fades */
  colors?: string[];
  /** Disable mouse tracking */
  noFocus?: boolean;
  /** Enable mouse/touch tracking interaction (alias for !noFocus) */
  interactive?: boolean;
  /** Target particle density count across the container */
  particleCount?: number;
  /** Variant style */
  variant?: "default" | "trail" | "glow";
  /** Optional explicit reduced-motion override */
  reducedMotion?: boolean;
}

interface Pixel {
  x: number;
  y: number;
  size: number;
  intensity: number;
  targetIntensity: number;
  colorPhase: number;
  baseIntensity: number;
}

// Helper to interpolate between two hex colors
function lerpColor(color1: string, color2: string, t: number): string {
  const c1 = hexToRgb(color1);
  const c2 = hexToRgb(color2);
  if (!c1 || !c2) return color1;

  const r = Math.round(c1.r + (c2.r - c1.r) * t);
  const g = Math.round(c1.g + (c2.g - c1.g) * t);
  const b = Math.round(c1.b + (c2.b - c1.b) * t);

  return `rgb(${r}, ${g}, ${b})`;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1]!, 16),
        g: parseInt(result[2]!, 16),
        b: parseInt(result[3]!, 16),
      }
    : null;
}

export function PixelCanvas({
  className,
  gap,
  speed = 0.01,
  colors = ["#2997FF", "#0066CC", "#70B4FF", "#FFFFFF"],
  noFocus = false,
  interactive = true,
  particleCount = 800,
  variant = "default",
  reducedMotion,
  style,
  ...props
}: PixelCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pixelsRef = useRef<Pixel[][]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const animationRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  const isInteractive = interactive && !noFocus;

  const getColorFromIntensity = useCallback(
    (intensity: number, phase: number) => {
      if (colors.length === 0) return "#ffffff";
      if (colors.length === 1) return colors[0]!;

      // Use phase + intensity to create a shifting color shimmer
      const t = (phase + intensity) % 1;
      const index = Math.floor(t * (colors.length - 1));
      const nextIndex = Math.min(index + 1, colors.length - 1);
      const localT = (t * (colors.length - 1)) % 1;

      const color1 = colors[index];
      const color2 = colors[nextIndex];

      if (!color1) return "#ffffff";
      if (!color2) return color1;

      return lerpColor(color1, color2, localT);
    },
    [colors]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const isReducedMotion =
      Boolean(reducedMotion) ||
      (typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    let cols = 0;
    let rows = 0;
    let pixelSize = 6;

    const initPixels = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      // Determine pixelSize from gap or particleCount
      if (gap) {
        pixelSize = Math.max(gap, 6);
      } else if (particleCount && rect.width > 0 && rect.height > 0) {
        // Target an elegant micro-pixel grid (approx 10-14px spacing)
        const targetDensity = Math.max(600, Math.min(particleCount, 2500));
        pixelSize = Math.max(8, Math.min(16, Math.round(Math.sqrt((rect.width * rect.height) / targetDensity))));
      } else {
        pixelSize = 10;
      }

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.scale(dpr, dpr);

      cols = Math.ceil(rect.width / pixelSize);
      rows = Math.ceil(rect.height / pixelSize);

      const dotSize = Math.max(2, Math.min(4, Math.round(pixelSize * 0.28)));
      const offsetX = Math.floor((pixelSize - dotSize) / 2);
      const offsetY = Math.floor((pixelSize - dotSize) / 2);

      const newPixels: Pixel[][] = [];
      for (let i = 0; i < cols; i++) {
        const row: Pixel[] = [];
        for (let j = 0; j < rows; j++) {
          const existing = pixelsRef.current[i]?.[j];
          // Deterministic organic PRNG distribution: ~8-9% of positions carry a subtle resting micro-particle
          const hash = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
          const rand = hash - Math.floor(hash);
          const isAmbient = rand < 0.085;

          // Continuous organic spatial factor: subtly softer behind text, slightly deeper around globe
          const xRatio = cols > 1 ? i / (cols - 1) : 0.5;
          const spatialFactor = 0.76 + 0.32 * (xRatio * xRatio * (3 - 2 * xRatio));
          const baseIntensity = isAmbient ? (0.13 + (rand / 0.085) * 0.18) * spatialFactor : 0;

          row.push({
            x: i * pixelSize + offsetX,
            y: j * pixelSize + offsetY,
            size: dotSize,
            intensity: existing?.intensity ?? baseIntensity,
            targetIntensity: baseIntensity,
            colorPhase: rand,
            baseIntensity,
          });
        }
        newPixels.push(row);
      }
      pixelsRef.current = newPixels;
    };

    const draw = (timestamp: number) => {
      const deltaTime = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      const rect = container.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      const { x: mouseX, y: mouseY } = mouseRef.current;
      const pixels = pixelsRef.current;

      const radius = variant === "glow" ? 140 : 95;
      const glowPasses = variant === "glow" ? 2 : 1;

      for (let i = 0; i < cols; i++) {
        const col = pixels[i];
        if (!col) continue;

        for (let j = 0; j < rows; j++) {
          const pixel = col[j];
          if (!pixel) continue;

          // Interactive distance from cursor
          let interactiveIntensity = 0;
          if (isInteractive && !isReducedMotion && mouseX > -500 && mouseY > -500) {
            const centerX = pixel.x + pixel.size / 2;
            const centerY = pixel.y + pixel.size / 2;
            const dx = mouseX - centerX;
            const dy = mouseY - centerY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < radius) {
              const falloff = 1 - distance / radius;
              interactiveIntensity = Math.pow(falloff, 1.5) * 0.85;
            }
          }

          // Gentle ambient sparkle for premium subtlety (omitted in reduced motion)
          if (!isReducedMotion && Math.random() < 0.0015) {
            pixel.targetIntensity = Math.min(0.48, pixel.baseIntensity + 0.24);
          } else {
            pixel.targetIntensity = Math.max(pixel.baseIntensity, interactiveIntensity);
          }

          const lerpSpeed = isReducedMotion
            ? 1
            : pixel.targetIntensity > pixel.intensity
            ? 0.25
            : Math.max(speed, 0.008);

          pixel.intensity += (pixel.targetIntensity - pixel.intensity) * lerpSpeed;
          pixel.colorPhase = (pixel.colorPhase + 0.0008 * (deltaTime / 16)) % 1;

          if (pixel.intensity > 0.015) {
            const color = getColorFromIntensity(pixel.intensity, pixel.colorPhase);

            if (variant === "glow" && pixel.intensity > 0.2) {
              for (let g = glowPasses; g > 0; g--) {
                const glowSize = pixel.size + g * 3;
                const glowOffset = (glowSize - pixel.size) / 2;
                ctx.globalAlpha = (pixel.intensity * 0.12) / g;
                ctx.fillStyle = color;
                ctx.fillRect(
                  pixel.x - glowOffset,
                  pixel.y - glowOffset,
                  glowSize,
                  glowSize
                );
              }
            }

            ctx.globalAlpha = Math.min(1, pixel.intensity * 0.88);
            ctx.fillStyle = color;

            const radius = Math.max(1, pixel.size * 0.42);
            ctx.beginPath();
            ctx.arc(pixel.x + pixel.size / 2, pixel.y + pixel.size / 2, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      ctx.globalAlpha = 1;
      if (!isReducedMotion) {
        animationRef.current = requestAnimationFrame(draw);
      }
    };

    const handleWindowMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        mouseRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        };
      } else {
        mouseRef.current = { x: -1000, y: -1000 };
      }
    };

    const handleWindowTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        if (touch) {
          const rect = canvas.getBoundingClientRect();
          if (
            touch.clientX >= rect.left &&
            touch.clientX <= rect.right &&
            touch.clientY >= rect.top &&
            touch.clientY <= rect.bottom
          ) {
            mouseRef.current = {
              x: touch.clientX - rect.left,
              y: touch.clientY - rect.top,
            };
          } else {
            mouseRef.current = { x: -1000, y: -1000 };
          }
        }
      }
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    const handleResize = () => {
      initPixels();
      draw(performance.now());
    };

    initPixels();
    lastTimeRef.current = performance.now();
    draw(performance.now());

    window.addEventListener("resize", handleResize);
    if (isInteractive && !isReducedMotion) {
      window.addEventListener("mousemove", handleWindowMouseMove);
      window.addEventListener("touchmove", handleWindowTouchMove, { passive: true });
      window.addEventListener("touchend", handleMouseLeave);
      document.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", handleResize);
      if (isInteractive && !isReducedMotion) {
        window.removeEventListener("mousemove", handleWindowMouseMove);
        window.removeEventListener("touchmove", handleWindowTouchMove);
        window.removeEventListener("touchend", handleMouseLeave);
        document.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [gap, speed, isInteractive, variant, particleCount, getColorFromIntensity, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={cn("h-full w-full relative overflow-hidden", className)}
      style={style}
      {...props}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
