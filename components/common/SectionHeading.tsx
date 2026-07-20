"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  highlight?: string;
  description?: string;
  center?: boolean;
}

export default function SectionHeading({
  badge,
  title,
  highlight,
  description,
  center = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.7,
        ease: "easeOut",
      }}
      className={clsx(
        "mb-14 flex flex-col",
        center
          ? "items-center text-center mx-auto"
          : "items-start text-left"
      )}
    >
      {badge && (
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="inline-flex rounded-full bg-blue-100 px-6 py-3 text-sm font-semibold uppercase tracking-[4px] text-blue-700"
        >
          {badge}
        </motion.span>
      )}

      <h2
        className={clsx(
          "mt-5 font-bold leading-tight text-[#0B74D8]",
          "text-2xl sm:text-3xl lg:text-4xl",
          center && "max-w-4xl"
        )}
      >
        {title}{" "}
        {highlight && (
          <span className="bg-gradient-to-r from-[#0B74D8] to-[#22B8FF] bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>

      {description && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className={clsx(
            "mt-6 text-base leading-8 text-slate-600 lg:text-lg",
            center
              ? "max-w-3xl mx-auto"
              : "max-w-2xl"
          )}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}