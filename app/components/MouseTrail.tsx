"use client";

import { useEffect, useRef } from "react";

const TRAIL_COUNT = 9;

export default function MouseTrail() {
  const ringRef  = useRef<HTMLDivElement | null>(null);
  const dotsRef  = useRef<(HTMLDivElement | null)[]>([]);
  const mouse    = useRef({ x: -400, y: -400 });
  const pos      = useRef(
    Array.from({ length: TRAIL_COUNT }, () => ({ x: -400, y: -400 }))
  );
  const isHover  = useRef(false);

  useEffect(() => {
    // No-op on touch devices
    if (window.matchMedia("(hover: none)").matches) return;

    /* ── Hide native cursor globally ── */
    const style = document.createElement("style");
    style.id = "trail-cursor-style";
    style.textContent = `
      *, *::before, *::after { cursor: none !important; }
    `;
    document.head.appendChild(style);

    /* ── Track mouse position ── */
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    /* ── Detect hover over interactive elements ── */
    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      isHover.current = !!(
        el.closest("a, button, [role='button'], input, select, textarea, label")
      );
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });

    /* ── Animation loop ── */
    let raf: number;

    const tick = () => {
      // Lead dot — fast
      pos.current[0].x += (mouse.current.x - pos.current[0].x) * 0.22;
      pos.current[0].y += (mouse.current.y - pos.current[0].y) * 0.22;

      // Trailing dots — each follows previous with drag
      for (let i = 1; i < TRAIL_COUNT; i++) {
        pos.current[i].x += (pos.current[i - 1].x - pos.current[i].x) * 0.42;
        pos.current[i].y += (pos.current[i - 1].y - pos.current[i].y) * 0.42;
      }

      /* Ring — lags behind lead by 2 frames */
      if (ringRef.current) {
        const scale = isHover.current ? 1.8 : 1;
        ringRef.current.style.transform = `translate3d(${pos.current[1].x - 18}px, ${pos.current[1].y - 18}px, 0) scale(${scale})`;
        ringRef.current.style.opacity = isHover.current ? "0.6" : "0.75";
      }

      /* Trail dots */
      dotsRef.current.forEach((dot, i) => {
        if (!dot) return;
        const progress = 1 - i / TRAIL_COUNT;
        const size     = Math.max(1.5, 5.5 - i * 0.55);
        const opacity  = progress * 0.55;

        dot.style.transform = `translate3d(${pos.current[i].x - size / 2}px, ${pos.current[i].y - size / 2}px, 0)`;
        dot.style.opacity   = String(opacity);
        dot.style.width     = `${size}px`;
        dot.style.height    = `${size}px`;
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      document.head.querySelector("#trail-cursor-style")?.remove();
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* ── Outer ring ── */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position:      "fixed",
          top:           0,
          left:          0,
          width:         "36px",
          height:        "36px",
          border:        "1.5px solid rgba(196,164,90,0.7)",
          borderRadius:  "50%",
          pointerEvents: "none",
          zIndex:        99999,
          willChange:    "transform",
          transition:    "transform 0.15s ease, opacity 0.2s ease",
        }}
      />

      {/* ── Gold trail dots ── */}
      {Array.from({ length: TRAIL_COUNT }, (_, i) => (
        <div
          key={i}
          ref={(el) => { dotsRef.current[i] = el; }}
          aria-hidden="true"
          style={{
            position:      "fixed",
            top:           0,
            left:          0,
            borderRadius:  "50%",
            background:    "rgb(196,164,90)",
            pointerEvents: "none",
            zIndex:        99998,
            willChange:    "transform",
          }}
        />
      ))}
    </>
  );
}
