"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface ScaleProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  once?: boolean;
  hover?: boolean;
  scale?: number;
}

export default function Scale({
  children,
  className,
  delay = 0,
  duration = 0.6,
  once = true,
  hover = true,
  scale = 0.85,
}: ScaleProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
      }}
      whileHover={
        hover
          ? {
              scale: 1.03,
              y: -6,
            }
          : undefined
      }
      viewport={{
        once,
        amount: 0.2,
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