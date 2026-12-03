"use client";

import { motion, type HTMLMotionProps } from "motion/react";

export const ease = [0.22, 0.8, 0.24, 1] as const;

/** Fades content up a short distance the first time it scrolls into view. */
export function Reveal({
  delay = 0,
  y = 14,
  className,
  children,
  ...rest
}: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, ease, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
