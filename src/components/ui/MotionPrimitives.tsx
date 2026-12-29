"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { ARCHITECTURAL_EASE, VIEWPORT_ONCE } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.85, delay, ease: ARCHITECTURAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function HairlineDraw({
  className = "",
  tone = "light",
  delay = 0,
}: {
  className?: string;
  tone?: "light" | "dark";
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();
  const borderClass = tone === "dark" ? "bg-[var(--color-rule-dark)]" : "bg-[var(--color-rule-light)]";

  if (prefersReduced) {
    return <div className={`h-px w-full ${borderClass} ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.div
      className={`h-px w-full origin-left ${borderClass} ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.9, delay, ease: ARCHITECTURAL_EASE }}
      aria-hidden="true"
    />
  );
}

export function ImageCurtain({
  children,
  className = "",
  delay = 0,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={`overflow-hidden ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: "inset(8% 0% 0% 0%)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 1.05, delay, ease: ARCHITECTURAL_EASE }}
    >
      {children}
    </motion.div>
  );
}
