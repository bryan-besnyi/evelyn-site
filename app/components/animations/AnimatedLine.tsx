"use client";

import { motion } from "motion/react";
import { DURATION, EASE, VIEWPORT } from "@/app/lib/animation-config";
import { useReducedMotionSafe } from "@/app/hooks/useReducedMotionSafe";

interface AnimatedLineProps {
  className?: string;
  delay?: number;
}

export default function AnimatedLine({
  className = "",
  delay = 0,
}: AnimatedLineProps) {
  const prefersReducedMotion = useReducedMotionSafe();

  return (
    <motion.div
      className={`h-px bg-sage-500 ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT}
      transition={{
        duration: prefersReducedMotion ? 0 : DURATION.slower,
        delay: prefersReducedMotion ? 0 : delay,
        ease: EASE,
      }}
      style={{ originX: 0.5 }}
    />
  );
}
