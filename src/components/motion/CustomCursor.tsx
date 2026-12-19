"use client";

import React, { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [data-cursor="interactive"], .bento-card';
const TEXT_INPUT_SELECTOR =
  'input, textarea, select, [contenteditable="true"]';

/**
 * Desktop-only dot cursor (requires fine pointer + hover capability).
 * - Stays visible under prefers-reduced-motion: reduce, switching to instant
 *   1:1 tracking with no easing or hover scaling.
 * - Hides when pointer leaves the window, over native text inputs, or on touch.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    const updateEnabled = () => {
      setEnabled(pointerQuery.matches);
    };

    updateEnabled();
    pointerQuery.addEventListener("change", updateEnabled);

    return () => {
      pointerQuery.removeEventListener("change", updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("has-custom-cursor");
      return;
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;

    const rootEl = document.documentElement;
    rootEl.classList.add("has-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let currentScale = 1;
    let targetScale = 1;
    let visible = false;
    let rafId: number | null = null;

    const applyTransform = (x: number, y: number, scale: number, show: boolean) => {
      const dot = dotRef.current;
      if (!dot) return;
      dot.style.opacity = show ? "1" : "0";
      dot.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
    };

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      const ds = targetScale - currentScale;

      if (
        Math.abs(dx) < 0.15 &&
        Math.abs(dy) < 0.15 &&
        Math.abs(ds) < 0.01
      ) {
        currentX = targetX;
        currentY = targetY;
        currentScale = targetScale;
        applyTransform(currentX, currentY, currentScale, visible);
        rafId = null;
        return;
      }

      currentX += dx * 0.24;
      currentY += dy * 0.24;
      currentScale += ds * 0.2;
      applyTransform(currentX, currentY, currentScale, visible);
      rafId = requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      if (reduceMotion) {
        currentX = targetX;
        currentY = targetY;
        currentScale = 1;
        applyTransform(currentX, currentY, 1, visible);
        return;
      }
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const resolveTargetState = (eventTarget: EventTarget | null) => {
      if (!(eventTarget instanceof Element)) {
        return { isTextInput: false, isInteractive: false };
      }
      if (eventTarget.closest(TEXT_INPUT_SELECTOR)) {
        return { isTextInput: true, isInteractive: false };
      }
      return {
        isTextInput: false,
        isInteractive: Boolean(eventTarget.closest(INTERACTIVE_SELECTOR)),
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        visible = false;
        applyTransform(currentX, currentY, currentScale, false);
        return;
      }

      const { isTextInput, isInteractive } = resolveTargetState(e.target);

      if (!visible && !reduceMotion) {
        currentX = e.clientX;
        currentY = e.clientY;
      }

      targetX = e.clientX;
      targetY = e.clientY;
      visible = !isTextInput;
      targetScale = !reduceMotion && isInteractive ? 2.25 : 1;

      scheduleTick();
    };

    const onMouseOver = (e: MouseEvent) => {
      if (!visible) return;
      const { isTextInput, isInteractive } = resolveTargetState(e.target);
      visible = !isTextInput;
      targetScale = !reduceMotion && isInteractive ? 2.25 : 1;
      scheduleTick();
    };

    const hideCursor = () => {
      visible = false;
      targetScale = 1;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      applyTransform(currentX, currentY, 1, false);
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      if (reduceMotion) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        currentX = targetX;
        currentY = targetY;
        targetScale = 1;
        currentScale = 1;
        applyTransform(currentX, currentY, 1, visible);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", hideCursor);
    window.addEventListener("blur", hideCursor);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      rootEl.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.documentElement.removeEventListener("mouseleave", hideCursor);
      window.removeEventListener("blur", hideCursor);
      motionQuery.removeEventListener("change", onMotionChange);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      data-custom-cursor="true"
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] w-3 h-3 rounded-full bg-white mix-blend-difference opacity-0 will-change-transform"
      style={{
        transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%) scale(1)",
      }}
    />
  );
}
