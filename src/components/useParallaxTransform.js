"use client";

import { useEffect, useMemo, useRef } from "react";

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export default function useParallaxTransform({
  speed = 0.08,
  range = 60,
  scale = 1.08,
} = {}) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const baseTransform = useMemo(
    () => `translate3d(0, 0, 0) scale(${scale})`,
    [scale],
  );

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const update = () => {
      rafId = 0;

      if (reducedMotion.matches) {
        inner.style.transform = baseTransform;
        return;
      }

      const rect = outer.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const offset = clamp(
        (window.innerHeight / 2 - center) * speed,
        -range,
        range,
      );

      inner.style.transform = `translate3d(0, ${offset}px, 0) scale(${scale})`;
    };

    const requestUpdate = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    if (reducedMotion.addEventListener) {
      reducedMotion.addEventListener("change", requestUpdate);
    } else {
      reducedMotion.addListener(requestUpdate);
    }

    update();

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);

      if (reducedMotion.removeEventListener) {
        reducedMotion.removeEventListener("change", requestUpdate);
      } else {
        reducedMotion.removeListener(requestUpdate);
      }

      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [baseTransform, range, scale, speed]);

  return { outerRef, innerRef, baseTransform };
}
