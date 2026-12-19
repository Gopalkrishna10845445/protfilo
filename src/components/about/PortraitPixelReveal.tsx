"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface PortraitPixelRevealProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}

function hash2D(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

/**
 * Recreates the reference portfolio's two-layer portrait interaction:
 * - At rest: displays a crisp nearest-neighbor pixel-mosaic rendering of the portrait.
 * - On hover / pointer move / touch drag: blooms the full-resolution photograph around
 *   the pointer through a discrete square-tile dissolve boundary.
 * - On pointer leave / release: leaves a short trail that progressively breaks back into
 *   square mosaic cells over ~1.5s, then halts the animation loop completely at rest.
 * - Under `prefers-reduced-motion: reduce`: disables rAF animations, shimmer, and trails,
 *   performing single-frame static updates on pointer/focus events instead.
 */
export function PortraitPixelReveal({
  src,
  alt,
  sizes,
  className = "",
}: PortraitPixelRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasReady, setCanvasReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [reducedActive, setReducedActive] = useState(false);

  const stateRef = useRef<{
    width: number;
    height: number;
    dpr: number;
    cols: number;
    rows: number;
    tileCss: number;
    life: Float32Array;
    threshold: Float32Array;
    jitter: Float32Array;
    pointerX: number;
    pointerY: number;
    pointerActive: boolean;
    rafId: number | null;
    lastTime: number;
    sharpCanvas: HTMLCanvasElement | null;
    pixelCanvas: HTMLCanvasElement | null;
    img: HTMLImageElement | null;
    reducedMotion: boolean;
    scheduleFrame: () => void;
    drawStatic: () => void;
  }>({
    width: 0,
    height: 0,
    dpr: 1,
    cols: 0,
    rows: 0,
    tileCss: 6,
    life: new Float32Array(0),
    threshold: new Float32Array(0),
    jitter: new Float32Array(0),
    pointerX: 0,
    pointerY: 0,
    pointerActive: false,
    rafId: null,
    lastTime: 0,
    sharpCanvas: null,
    pixelCanvas: null,
    img: null,
    reducedMotion: false,
    scheduleFrame: () => {},
    drawStatic: () => {},
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      stateRef.current.reducedMotion = mq.matches;
      setReducedMotion(mq.matches);
    };
    syncMotion();
    mq.addEventListener("change", syncMotion);
    return () => mq.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const st = stateRef.current;
    let disposed = false;

    const getBrushRadius = (w: number) => Math.max(96, Math.min(165, w * 0.42));

    const buildOffscreenBuffers = () => {
      const img = st.img;
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const pixelWidth = Math.max(1, Math.round(width * dpr));
      const pixelHeight = Math.max(1, Math.round(height * dpr));

      canvas.width = pixelWidth;
      canvas.height = pixelHeight;

      st.width = width;
      st.height = height;
      st.dpr = dpr;

      // Match next/image `object-cover object-[50%_38%]` crop identically
      const scale = Math.max(
        pixelWidth / img.naturalWidth,
        pixelHeight / img.naturalHeight
      );
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const dx = (pixelWidth - drawW) * 0.5;
      const dy = (pixelHeight - drawH) * 0.38;

      const sharpCanvas = document.createElement("canvas");
      sharpCanvas.width = pixelWidth;
      sharpCanvas.height = pixelHeight;
      const sharpCtx = sharpCanvas.getContext("2d");
      if (!sharpCtx) return;
      sharpCtx.imageSmoothingEnabled = true;
      sharpCtx.imageSmoothingQuality = "high";
      sharpCtx.drawImage(img, dx, dy, drawW, drawH);

      // Build crisp pixel-art mosaic base (~5.2px CSS block size matching reference pixel grid)
      const mosaicStepCss = 5.2;
      const tinyW = Math.max(24, Math.round(width / mosaicStepCss));
      const tinyH = Math.max(24, Math.round(height / mosaicStepCss));
      const tinyCanvas = document.createElement("canvas");
      tinyCanvas.width = tinyW;
      tinyCanvas.height = tinyH;
      const tinyCtx = tinyCanvas.getContext("2d");
      if (!tinyCtx) return;
      tinyCtx.imageSmoothingEnabled = true;
      tinyCtx.imageSmoothingQuality = "medium";
      tinyCtx.drawImage(sharpCanvas, 0, 0, tinyW, tinyH);

      // Subtle quantization & contrast on the tiny mosaic grid for crisp pixel-art definition
      const imgData = tinyCtx.getImageData(0, 0, tinyW, tinyH);
      const data = imgData.data;
      const contrast = 1.07;
      const quantStep = 8;
      for (let i = 0; i < data.length; i += 4) {
        for (let c = 0; c < 3; c++) {
          const val = (data[i + c]! - 128) * contrast + 128;
          const clamped = Math.max(0, Math.min(255, val));
          data[i + c] = Math.min(255, Math.round(clamped / quantStep) * quantStep);
        }
      }
      tinyCtx.putImageData(imgData, 0, 0);

      const pixelCanvas = document.createElement("canvas");
      pixelCanvas.width = pixelWidth;
      pixelCanvas.height = pixelHeight;
      const pixelCtx = pixelCanvas.getContext("2d");
      if (!pixelCtx) return;
      pixelCtx.imageSmoothingEnabled = false;
      pixelCtx.drawImage(tinyCanvas, 0, 0, pixelWidth, pixelHeight);

      st.sharpCanvas = sharpCanvas;
      st.pixelCanvas = pixelCanvas;

      // Setup discrete square dissolve grid (~8px CSS cells calibrated to reference raggedness)
      const tileCss = 8;
      const cols = Math.ceil(width / tileCss);
      const rows = Math.ceil(height / tileCss);
      const count = cols * rows;

      if (st.cols !== cols || st.rows !== rows) {
        st.tileCss = tileCss;
        st.cols = cols;
        st.rows = rows;
        st.life = new Float32Array(count);
        st.threshold = new Float32Array(count);
        st.jitter = new Float32Array(count);
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const idx = r * cols + c;
            st.threshold[idx] = 0.08 + 0.80 * hash2D(c, r);
            st.jitter[idx] = hash2D(c + 97, r + 53);
          }
        }
      }

      drawCurrentFrame(0);
      setCanvasReady(true);
    };

    const drawCurrentFrame = (nowMs: number) => {
      const { sharpCanvas, pixelCanvas, cols, rows, tileCss, dpr } = st;
      if (!sharpCanvas || !pixelCanvas) return;

      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(pixelCanvas, 0, 0);

      const shimmerPhase = nowMs * 0.004;
      const brushRadius = getBrushRadius(st.width);

      for (let r = 0; r < rows; r++) {
        const cy = (r + 0.5) * tileCss;
        const dyPx = Math.round(r * tileCss * dpr);
        const nextDyPx = Math.min(canvas.height, Math.round((r + 1) * tileCss * dpr));
        const tileHPx = nextDyPx - dyPx;
        if (tileHPx <= 0) continue;

        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const life = st.life[idx]!;
          if (life <= 0.001) continue;

          // Subtle perimeter tile shimmer while hovered (disabled in reduced-motion)
          let threshold = st.threshold[idx]!;
          if (st.pointerActive && !st.reducedMotion) {
            const cx = (c + 0.5) * tileCss;
            const dist = Math.hypot(cx - st.pointerX, cy - st.pointerY);
            if (dist > brushRadius * 0.45 && dist < brushRadius * 1.18) {
              const wave = Math.sin(shimmerPhase + st.jitter[idx]! * Math.PI * 2);
              threshold += wave * 0.07;
            }
          }

          if (life > threshold) {
            const dxPx = Math.round(c * tileCss * dpr);
            const nextDxPx = Math.min(canvas.width, Math.round((c + 1) * tileCss * dpr));
            const tileWPx = nextDxPx - dxPx;
            if (tileWPx <= 0) continue;

            ctx.drawImage(
              sharpCanvas,
              dxPx,
              dyPx,
              tileWPx,
              tileHPx,
              dxPx,
              dyPx,
              tileWPx,
              tileHPx
            );
          }
        }
      }
    };

    const drawStatic = () => {
      if (st.rafId !== null) {
        cancelAnimationFrame(st.rafId);
        st.rafId = null;
      }
      const { cols, rows, tileCss, pointerX, pointerY, pointerActive } = st;
      const brushRadius = getBrushRadius(st.width);
      for (let r = 0; r < rows; r++) {
        const cy = (r + 0.5) * tileCss;
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          if (!pointerActive) {
            st.life[idx] = 0;
          } else {
            const cx = (c + 0.5) * tileCss;
            const dist = Math.hypot(cx - pointerX, cy - pointerY);
            const organicRadius = brushRadius * (0.76 + 0.36 * st.jitter[idx]!);
            st.life[idx] =
              dist < organicRadius ? Math.min(1, (1 - dist / organicRadius) * 1.65) : 0;
          }
        }
      }
      drawCurrentFrame(0);
    };
    st.drawStatic = drawStatic;

    const tick = (nowMs: number) => {
      st.rafId = null;
      if (disposed) return;
      if (st.reducedMotion) {
        drawStatic();
        return;
      }

      const dt =
        st.lastTime > 0
          ? Math.min(0.05, Math.max(0.001, (nowMs - st.lastTime) / 1000))
          : 0.016;
      st.lastTime = nowMs;

      const { cols, rows, tileCss, pointerX, pointerY, pointerActive } = st;
      const brushRadius = getBrushRadius(st.width);
      const bloomRate = dt / 0.22; // ~220ms rise matching reference bloom
      const decayRate = dt / 1.45; // ~1.45s square-tile decay on exit/trail

      let anyAlive = false;

      for (let r = 0; r < rows; r++) {
        const cy = (r + 0.5) * tileCss;
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          let life = st.life[idx]!;

          if (pointerActive) {
            const cx = (c + 0.5) * tileCss;
            const dist = Math.hypot(cx - pointerX, cy - pointerY);
            const organicRadius = brushRadius * (0.76 + 0.38 * st.jitter[idx]!);

            if (dist < organicRadius) {
              const falloff = 1 - dist / organicRadius;
              const target = Math.min(1, falloff * 1.65);
              if (life < target) {
                life = Math.min(target, life + bloomRate * (0.7 + falloff));
              } else {
                life = Math.max(target, life - decayRate);
              }
            } else {
              life = Math.max(0, life - decayRate);
            }
          } else {
            life = Math.max(0, life - decayRate);
          }

          st.life[idx] = life;
          if (life > 0.001) anyAlive = true;
        }
      }

      drawCurrentFrame(nowMs);

      if (pointerActive || anyAlive) {
        st.rafId = requestAnimationFrame(tick);
      } else {
        st.lastTime = 0;
      }
    };

    const scheduleFrame = () => {
      if (disposed) return;
      if (st.reducedMotion) {
        drawStatic();
        return;
      }
      if (st.rafId === null) {
        st.lastTime = performance.now();
        st.rafId = requestAnimationFrame(tick);
      }
    };
    st.scheduleFrame = scheduleFrame;

    const img = new window.Image();
    img.decoding = "async";
    img.src = src;
    st.img = img;

    if (img.complete && img.naturalWidth > 0) {
      buildOffscreenBuffers();
    } else {
      img.onload = () => {
        if (!disposed) buildOffscreenBuffers();
      };
    }

    const ro = new ResizeObserver(() => {
      if (!disposed) buildOffscreenBuffers();
    });
    ro.observe(container);

    return () => {
      disposed = true;
      ro.disconnect();
      if (st.rafId !== null) {
        cancelAnimationFrame(st.rafId);
        st.rafId = null;
      }
      img.onload = null;
      st.sharpCanvas = null;
      st.pixelCanvas = null;
      st.img = null;
    };
  }, [src]);

  useEffect(() => {
    if (reducedMotion) {
      stateRef.current.pointerActive = false;
      stateRef.current.drawStatic();
    } else {
      setReducedActive(false);
    }
  }, [reducedMotion]);

  const updatePointer = (clientX: number, clientY: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const st = stateRef.current;
    if (st.reducedMotion) return;
    st.pointerX = Math.max(0, Math.min(rect.width, clientX - rect.left));
    st.pointerY = Math.max(0, Math.min(rect.height, clientY - rect.top));
    st.pointerActive = true;
    st.scheduleFrame();
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    if (stateRef.current.reducedMotion) {
      setReducedActive(true);
      return;
    }
    updatePointer(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    updatePointer(e.clientX, e.clientY);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (stateRef.current.reducedMotion) {
      setReducedActive((prev) => (e.pointerType === "touch" ? !prev : true));
      return;
    }
    updatePointer(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (stateRef.current.reducedMotion) return;
    if (e.pointerType === "touch") {
      stateRef.current.pointerActive = false;
      stateRef.current.scheduleFrame();
    }
  };

  const handlePointerLeave = () => {
    if (stateRef.current.reducedMotion) {
      setReducedActive(false);
      return;
    }
    stateRef.current.pointerActive = false;
    stateRef.current.scheduleFrame();
  };

  const handleFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.matches(":focus-visible")) return;
    if (stateRef.current.reducedMotion) {
      setReducedActive(true);
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const st = stateRef.current;
    st.pointerX = rect.width * 0.44;
    st.pointerY = rect.height * 0.38;
    st.pointerActive = true;
    st.scheduleFrame();
  };

  const handleBlur = () => {
    if (stateRef.current.reducedMotion) {
      setReducedActive(false);
      return;
    }
    stateRef.current.pointerActive = false;
    stateRef.current.scheduleFrame();
  };

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      aria-label="Portrait of Gopal Krishna sitting outdoors"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className={`relative rounded-bento-sm tablet:rounded-bento bg-card border border-white/[0.06] hover:border-white/[0.14] transition-colors duration-300 overflow-hidden min-h-[260px] tablet:min-h-[292px] select-none touch-pan-y ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        loading="eager"
        className="object-cover object-[50%_38%]"
        draggable={false}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 block w-full h-full ${
          reducedMotion && canvasReady
            ? "portrait-gentle-fade transition-opacity duration-300 ease-out"
            : ""
        } ${
          !canvasReady
            ? "opacity-0"
            : reducedMotion && reducedActive
              ? "opacity-0"
              : "opacity-100"
        }`}
      />
    </div>
  );
}
