"use client";

import { motion } from "motion/react";
import { ReactNode } from "react";
import { DURATION, EASE, DISTANCE, VIEWPORT } from "@/app/lib/animation-config";
import { useReducedMotionSafe } from "@/app/hooks/useReducedMotionSafe";

interface FadeInViewProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

export default function FadeInView({
  children,
  className,
  delay = 0,
  duration = DURATION.normal,
  distance = DISTANCE.normal,
  direction = "up",
}: FadeInViewProps) {
  const prefersReducedMotion = useReducedMotionSafe();

  const getInitialPosition = () => {
    if (prefersReducedMotion || direction === "none") {
      return { opacity: 0 };
    }
    switch (direction) {
      case "up":
        return { opacity: 0, y: distance };
      case "down":
        return { opacity: 0, y: -distance };
      case "left":
        return { opacity: 0, x: distance };
      case "right":
        return { opacity: 0, x: -distance };
      default:
        return { opacity: 0, y: distance };
    }
  };

  const getFinalPosition = () => {
    if (direction === "none" || direction === "up" || direction === "down") {
      return { opacity: 1, y: 0 };
    }
    return { opacity: 1, x: 0 };
  };

  return (
    <motion.div
      className={className}
      initial={getInitialPosition()}
      whileInView={getFinalPosition()}
      viewport={VIEWPORT}
      transition={{
        duration: prefersReducedMotion ? 0 : duration,
        delay: prefersReducedMotion ? 0 : delay,
        ease: EASE,
      }}
    >
      {children}
    </motion.div>
  );
}
