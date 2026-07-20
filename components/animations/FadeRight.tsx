"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface FadeRightProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  once?: boolean;
  distance?: number;
}

export default function FadeRight({
  children,
  className,
  delay = 0,
  duration = 0.8,
  once = true,
  distance = 70,
}: FadeRightProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: distance,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once,
        amount: 0.25,
      }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}