"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Categories", href: "/categories" },
  { title: "Products", href: "/products" },
  { title: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-[999] w-full transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-lg py-3"
            : "bg-white/95 backdrop-blur-md py-4"
        }`}
      >
        <Container className="flex items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0"
          >
            <h1 className="text-xl sm:text-2xl lg:text-[23px] font-bold tracking-wide leading-none">
              <span className="text-[#0A66C2]">MEDI</span>
              <span className="text-[#0A66C2]">CARE</span>
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative font-semibold transition duration-300 ${
                  pathname === item.href
                    ? "text-[#0A66C2]"
                    : "text-gray-700 hover:text-[#0A66C2]"
                }`}
              >
                {item.title}

                {pathname === item.href && (
                  <motion.span
                    layoutId="nav"
                    className="absolute -bottom-2 left-0 h-[3px] w-full rounded-full bg-[#0A66C2]"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop Button */}
          <div className="hidden lg:block">
            <Button href="/inquiry">
              Send Inquiry
            </Button>
          </div>

          {/* Mobile / Tablet Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
            className="
              lg:hidden
              flex items-center justify-center
              h-11 w-11
              sm:h-12 sm:w-12
              rounded-full
              bg-white
              border border-blue-100
              shadow-md
              active:scale-95
              transition
            "
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.div
                  key="close"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-5 h-5 sm:w-6 sm:h-6 text-[#0A66C2]" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-[#0A66C2]" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </Container>
      </header>

      <MobileMenu
        isOpen={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}