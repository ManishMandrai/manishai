"use client";

import { MotionConfig } from "framer-motion";

// Honours the visitor's reduced-motion setting for all Framer animations.
export default function Motion({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
