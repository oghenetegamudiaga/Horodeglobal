"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface WordProps {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function ScrollWord({ children, progress, range }: WordProps) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {children}
    </motion.span>
  );
}

interface ScrollFillStatementProps {
  text: string;
  className?: string;
}

export function ScrollFillStatement({
  text,
  className = "",
}: ScrollFillStatementProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  });

  const words = text.split(/\s+/).filter(Boolean);

  return (
    <p
      ref={containerRef}
      className={`m-0 text-[clamp(24px,2.9vw,40px)] font-medium leading-[1.22] tracking-[-0.025em] text-[#0b0c0c] ${className}`}
    >
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1 / Math.max(words.length, 6));
        return (
          <ScrollWord key={`${word}-${idx}`} progress={scrollYProgress} range={[start, end]}>
            {word}
          </ScrollWord>
        );
      })}
    </p>
  );
}
