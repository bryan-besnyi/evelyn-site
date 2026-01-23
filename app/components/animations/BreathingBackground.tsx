"use client";

import { motion } from "motion/react";
import { ReactNode } from "react";
import { BREATHING } from "@/app/lib/animation-config";
import { useReducedMotionSafe } from "@/app/hooks/useReducedMotionSafe";

interface BreathingBackgroundProps {
  children: ReactNode;
  className?: string;
  backgroundImage?: string;
}

export default function BreathingBackground({
  children,
  className = "",
  backgroundImage,
}: BreathingBackgroundProps) {
  const prefersReducedMotion = useReducedMotionSafe();

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Animated background layer */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-sage-50 to-stone-50"
        animate={
          prefersReducedMotion
            ? {}
            : {
                scale: BREATHING.scale,
              }
        }
        transition={{
          duration: BREATHING.duration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ originX: 0.5, originY: 0.5 }}
      />
      {/* Background image layer */}
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}
      {/* Content layer */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
