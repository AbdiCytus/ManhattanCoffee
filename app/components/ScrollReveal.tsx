"use client";

import { CSSProperties, JSX, ReactNode } from "react";
import { useInView } from "../hooks/useInView";

type AnimType = "fadeUp" | "fadeIn" | "slideLeft" | "slideRight" | "scaleUp";

interface Props {
  children: ReactNode;
  anim?: AnimType;
  delay?: number;        // ms
  duration?: number;     // ms
  threshold?: number;
  style?: CSSProperties;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

const keyframes: Record<AnimType, string> = {
  fadeUp:    "fadeUp",
  fadeIn:    "fadeIn",
  slideLeft: "slideRight",   // slides in from left  → uses slideRight keyframe
  slideRight:"slideLeft",    // slides in from right → uses slideLeft keyframe
  scaleUp:   "scaleUp",
};

export default function ScrollReveal({
  children,
  anim = "fadeUp",
  delay = 0,
  duration = 700,
  threshold = 0.12,
  style,
  className,
}: Props) {
  const { ref, inView } = useInView({ threshold });

  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        animation: inView
          ? `${keyframes[anim]} ${duration}ms ease ${delay}ms both`
          : "none",
        willChange: "opacity, transform",
        ...style,
      }}
      className={className}
    >
      {children}
    </div>
  );
}
