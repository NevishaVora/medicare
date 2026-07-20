"use client";

import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

const PHONE_NUMBER = "919999999999"; // Replace with your WhatsApp number

export default function WhatsAppButton() {
  const whatsappLink = `https://wa.me/${PHONE_NUMBER}`;

  return (
    <motion.a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      initial={{
        opacity: 0,
        scale: 0,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      transition={{
        duration: 0.5,
      }}
      whileHover={{
        scale: 1.12,
        rotate: 5,
      }}
      whileTap={{
        scale: 0.95,
      }}
      className="group fixed bottom-6 right-6 z-[999] flex items-center justify-center"
    >
      {/* Ripple */}

      <span className="absolute h-16 w-16 animate-ping rounded-full bg-[#25D366]/30"></span>

      <span className="absolute h-14 w-14 rounded-full bg-[#25D366]/20"></span>

      {/* Button */}

      <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_20px_40px_rgba(37,211,102,0.35)] transition-all duration-300 group-hover:shadow-[0_25px_50px_rgba(37,211,102,0.45)]">
        <FaWhatsapp size={34} />
      </div>

      {/* Tooltip */}

      <div className="absolute right-20 hidden whitespace-nowrap rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-xl transition-all duration-300 group-hover:block">
        Chat on WhatsApp

        <div className="absolute -right-1 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 bg-slate-900"></div>
      </div>
    </motion.a>
  );
}