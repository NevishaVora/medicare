"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;

      const docHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const percent =
        docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      setProgress(percent);
      setVisible(scrollTop > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const radius = 26;
  const circumference = 2 * Math.PI * radius;

  const offset =
    circumference -
    (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{
            opacity: 0,
            scale: 0.7,
            y: 20,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.7,
            y: 20,
          }}
          transition={{
            duration: 0.3,
          }}
          onClick={scrollTop}
          className="group fixed bottom-28 right-6 z-[999] flex h-16 w-16 items-center justify-center"
        >
          {/* Progress Ring */}

          <svg
            className="absolute h-16 w-16 -rotate-90"
            viewBox="0 0 60 60"
          >
            <circle
              cx="30"
              cy="30"
              r={radius}
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="4"
            />

            <circle
              cx="30"
              cy="30"
              r={radius}
              fill="none"
              stroke="#0B74D8"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{
                transition: "stroke-dashoffset .2s linear",
              }}
            />
          </svg>

          {/* Button */}

          <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#0B74D8] text-white shadow-xl transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#0859A8]">
            <ChevronUp size={24} />
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}