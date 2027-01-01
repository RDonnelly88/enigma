"use client";

import { MotionConfig } from "motion/react";

/** What every page sits inside. Everything that moves asks here whether it should. */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
