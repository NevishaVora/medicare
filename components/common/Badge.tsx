"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

interface BadgeProps {
  children: React.ReactNode;
  variant?:
    | "primary"
    | "secondary"
    | "success"
    | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function Badge({
  children,
  variant = "primary",
  size = "md",
  className,
}: BadgeProps) {
  return (
    <motion.span
      initial={{
        opacity: 0,
        scale: 0.8,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
      }}
      whileHover={{
        scale: 1.08,
      }}
      transition={{
        duration: 0.35,
      }}
      viewport={{ once: true }}
      className={clsx(
        "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-300",

        {
          "bg-blue-100 text-[#0B74D8]":
            variant === "primary",

          "bg-cyan-100 text-cyan-700":
            variant === "secondary",

          "bg-green-100 text-green-700":
            variant === "success",

          "border border-[#0B74D8] bg-white text-[#0B74D8]":
            variant === "outline",
        },

        {
          "px-3 py-1 text-xs":
            size === "sm",

          "px-4 py-2 text-sm":
            size === "md",

          "px-5 py-2.5 text-base":
            size === "lg",
        },

        className
      )}
    >
      {children}
    </motion.span>
  );
}