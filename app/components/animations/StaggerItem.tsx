"use client";

import { motion } from "motion/react";
import { ReactNode } from "react";
import { DURATION, EASE, DISTANCE } from "@/app/lib/animation-config";
import { useReducedMotionSafe } from "@/app/hooks/useReducedMotionSafe";

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  distance?: number;
}

export default function StaggerItem({
  children,
  className,
  duration = DURATION.normal,
  distance = DISTANCE.normal,
}: StaggerItemProps) {
  const prefersReducedMotion = useReducedMotionSafe();

  return (
    <motion.div
      className={className}
      variants={{
        hidden: {
          opacity: 0,
          y: prefersReducedMotion ? 0 : distance,
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: prefersReducedMotion ? 0 : duration,
            ease: EASE,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
