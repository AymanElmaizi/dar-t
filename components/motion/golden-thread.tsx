"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function GoldenThread() {
  const { scrollYProgress } = useScroll();
  const pathLength = useTransform(scrollYProgress, [0, 0.9], [0.08, 1]);

  return (
    <div className="pointer-events-none fixed inset-y-0 left-1/2 z-10 hidden w-px -translate-x-1/2 lg:block">
      <svg
        className="gold-thread h-full w-[180px] -translate-x-1/2 overflow-visible"
        viewBox="0 0 180 1200"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          d="M92 0 C35 150 147 260 86 390 C24 520 147 610 98 760 C62 870 128 1010 82 1200"
          stroke="url(#threadGradient)"
          strokeWidth="1.4"
          strokeLinecap="round"
          style={{ pathLength }}
        />
        <defs>
          <linearGradient id="threadGradient" x1="0" x2="0" y1="0" y2="1200" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--gold-soft)" />
            <stop offset="0.45" stopColor="var(--gold)" />
            <stop offset="1" stopColor="var(--gold-soft)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
