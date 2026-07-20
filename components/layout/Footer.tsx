"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

import Container from "@/components/common/Container";

const quickLinks = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Products", href: "/products" },
  { title: "Categories", href: "/categories" },
  { title: "Contact", href: "/contact" },
];

const categories = [
  "Tablets",
  "Capsules",
  "Syrups",
  "Injections",
  "Medical Devices",
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#031B36] via-[#0B74D8] to-[#06264A] text-white">
      <Container>
        <div className="grid grid-cols-1 gap-12 py-14 sm:py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:py-20">
          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-left"
          >
            <Link href="/">
              <h1 className="text-2xl font-bold tracking-wide">
                <span>MEDI</span>
                <span>CARE</span>
              </h1>
            </Link>

            <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
              Trusted manufacturer and supplier of premium pharmaceutical and
              healthcare products with international quality standards.
            </p>

            <div className="mt-8 flex justify-start gap-3 md:justify-start">
              {[
                {
                  icon: <FaFacebookF />,
                  href: "#",
                },
                {
                  icon: <FaInstagram />,
                  href: "#",
                },
                {
                  icon: <FaLinkedinIn />,
                  href: "#",
                },
                {
                  icon: <FaTwitter />,
                  href: "#",
                },
              ].map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0B74D8] transition-all duration-300 hover:-translate-y-1 hover:scale-105"
                >
                  {item.icon}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-left"
          >
            <h3 className="mb-6 text-xl font-bold">Quick Links</h3>

            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition-all duration-300 hover:pl-2 hover:text-[#3FA9F5]"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-left"
          >
            <h3 className="mb-6 text-xl font-bold">Categories</h3>

            <ul className="space-y-3">
              {categories.map((item) => (
                <li key={item}>
                  <Link
                    href="/categories"
                    className="text-slate-300 transition-all duration-300 hover:pl-2 hover:text-[#3FA9F5]"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="text-left"
          >
            <h3 className="mb-6 text-xl font-bold">Contact</h3>

            <div className="space-y-5">
              <div className="flex items-start justify-start gap-3 md:justify-start">
                <MapPin
                  size={22}
                  className="mt-1 flex-shrink-0 text-white"
                />

                <p className="text-sm leading-6 text-slate-300 sm:text-base">
                  Plot No. 25, GIDC Industrial Estate, Sachin, Surat, Gujarat
                  394230, India
                </p>
              </div>

              <div className="flex items-center justify-start gap-3 md:justify-start">
                <Phone
                  size={20}
                  className="flex-shrink-0 text-white"
                />

                <a
                  href="tel:+919999999999"
                  className="text-slate-300 transition hover:text-white"
                >
                  +91 99999 99999
                </a>
              </div>

              <div className="flex items-center justify-start gap-3 md:justify-start">
                <Mail
                  size={20}
                  className="flex-shrink-0 text-white"
                />

                <a
                  href="mailto:info@example.com"
                  className="break-all text-slate-300 transition hover:text-white sm:break-normal"
                >
                  info@example.com
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>

      <div className="border-t border-slate-700">
        <Container>
          <div className="flex flex-col items-center justify-between gap-3 py-5 text-center text-sm text-slate-400 md:flex-row md:text-left">
            <p>
              © {new Date().getFullYear()} Medical Products Showcase. All Rights
              Reserved.
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}