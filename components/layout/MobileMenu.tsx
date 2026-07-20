"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

import Button from "@/components/common/Button";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Categories", href: "/categories" },
  { name: "Products", href: "/products" },
  { name: "Contact", href: "/contact" },
];

export default function MobileMenu({
  isOpen,
  onClose,
}: MobileMenuProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 z-[998] bg-black/40 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            className="fixed top-0 left-0 z-[999] h-screen w-[300px] bg-white shadow-2xl lg:hidden flex flex-col"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 28,
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b p-6">
              <h2 className="text-xl font-bold text-[#0A66C2]">
                Menu
              </h2>

              <button
                onClick={onClose}
                className="rounded-full bg-blue-100 p-2 transition hover:bg-blue-200"
              >
                <X className="h-6 w-6 text-[#0A66C2]" />
              </button>
            </div>

            {/* Links */}
            <div className="flex-1 p-6 flex flex-col gap-3 overflow-y-auto">
              {links.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: index * 0.06,
                    duration: 0.25,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`block rounded-xl px-5 py-4 font-semibold transition-all duration-300 ${
                      pathname === item.href
                        ? "bg-[#0A66C2] text-white shadow-md"
                        : "text-gray-700 hover:bg-blue-50 hover:text-[#0A66C2]"
                    }`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Bottom Button */}
            <div className="border-t p-6">
              <Button href="/inquiry" fullWidth onClick={onClose}>
                Send Inquiry
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}