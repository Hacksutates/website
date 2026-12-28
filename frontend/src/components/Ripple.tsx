"use client";

import { useEffect, useRef } from "react";

/**
 * Drop inside any element with `position: relative; overflow: hidden`.
 * Spawns a soft ripple from the point where the parent is pressed.
 */
export function Ripple() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const host = layer?.parentElement;
    if (!layer || !host) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onDown = (e: PointerEvent) => {
      if (reduceMotion.matches || e.button > 0) return;
      const rect = host.getBoundingClientRect();
      const size = Math.hypot(rect.width, rect.height) * 2;
      const dot = document.createElement("span");
      dot.className = "ripple-dot";
      dot.style.width = dot.style.height = `${size}px`;
      dot.style.left = `${e.clientX - rect.left - size / 2}px`;
      dot.style.top = `${e.clientY - rect.top - size / 2}px`;
      dot.addEventListener("animationend", () => dot.remove());
      layer.appendChild(dot);
    };
    // An empty touchstart listener lets iOS Safari apply :active styles.
    const noop = () => {};

    host.addEventListener("pointerdown", onDown);
    host.addEventListener("touchstart", noop, { passive: true });
    return () => {
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("touchstart", noop);
    };
  }, []);

  return <span ref={ref} className="ripple" aria-hidden="true" />;
}
