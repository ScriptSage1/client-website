"use client";

import { MotionConfig } from "motion/react";

/**
 * One place for Motion defaults: a soft, slightly damped spring, and
 * `reducedMotion="user"` so transforms are dropped when the OS asks for less motion.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 260, damping: 30, mass: 0.9 }}>
      {children}
    </MotionConfig>
  );
}
