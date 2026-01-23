"use client";

import { useReducedMotion } from "motion/react";

/**
 * Hook to safely detect reduced motion preference.
 * Returns true if the user prefers reduced motion.
 * When reduced motion is preferred, animations should be disabled or minimized.
 */
export function useReducedMotionSafe(): boolean {
  const prefersReducedMotion = useReducedMotion();
  return prefersReducedMotion ?? false;
}
