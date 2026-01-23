"use client";

import { motion } from "motion/react";
import { ReactNode } from "react";
import { STAGGER, VIEWPORT } from "@/app/lib/animation-config";
import { useReducedMotionSafe } from "@/app/hooks/useReducedMotionSafe";

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}

export default function StaggerContainer({
  children,
  className,
  staggerDelay = STAGGER,
  delayChildren = 0,
}: StaggerContainerProps) {
  const prefersReducedMotion = useReducedMotionSafe();

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: prefersReducedMotion ? 0 : staggerDelay,
            delayChildren: prefersReducedMotion ? 0 : delayChildren,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
