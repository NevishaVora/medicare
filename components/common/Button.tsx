"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Loader2 } from "lucide-react";
import clsx from "clsx";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  className,
}: ButtonProps) {
  const buttonClasses = clsx(
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full font-semibold transition-all duration-300",
    "focus:outline-none focus:ring-4 focus:ring-blue-200",

    {
      "bg-[#0B74D8] text-white hover:bg-[#0859A8] shadow-lg hover:shadow-blue-300":
        variant === "primary",

      "border-2 border-[#0B74D8] bg-white text-[#0B74D8] hover:bg-[#0B74D8] hover:text-white":
        variant === "outline",

      "px-4 py-2 text-sm": size === "sm",
  "px-5 py-2.5 text-base": size === "md",
  "px-6 py-3 text-lg": size === "lg",
      "w-full": fullWidth,
    },

    className
  );

  const content = (
    <motion.span
      whileHover={{ x: 2 }}
      className="relative z-10 flex items-center gap-2"
    >
      {loading ? (
        <>
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading...
        </>
      ) : (
        <>
          {children}

          <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
        </>
      )}
    </motion.span>
  );

  const shine = (
    <span className="absolute inset-0 overflow-hidden rounded-full">
      <span className="absolute left-[-120%] top-0 h-full w-1/2 -skew-x-12 bg-white/30 transition-all duration-700 group-hover:left-[140%]" />
    </span>
  );

  if (href) {
    return (
      <Link href={href}>
        <motion.span
          whileHover={{ y: -3, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={buttonClasses}
        >
          {shine}
          {content}
        </motion.span>
      </Link>
    );
  }

  return (
    <motion.button
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      disabled={loading}
      onClick={onClick}
      className={buttonClasses}
    >
      {shine}
      {content}
    </motion.button>
  );
}