"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import FadeLeft from "@/components/animations/FadeLeft";
import FadeRight from "@/components/animations/FadeRight";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#EAF6FF] via-white to-[#F7FBFF] pt-28 pb-14 md:pt-32 md:pb-16 lg:pt-36 lg:pb-20">
      {/* Background Blur */}
      <div className="absolute -left-24 top-20 h-56 w-56 rounded-full bg-blue-200/30 blur-3xl md:h-72 md:w-72" />

      <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl md:h-96 md:w-96" />

      <div className="absolute bottom-0 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-sky-100 blur-3xl md:h-80 md:w-80" />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* LEFT */}
          <FadeLeft>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-xs font-semibold text-[#0B74D8] sm:px-5 sm:text-sm"
            >
              Trusted Pharmaceutical Manufacturer
            </motion.span>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight text-[#0B74D8] sm:text-4xl lg:mt-6 lg:text-4xl">
              Quality Medicines

              <span className="block bg-gradient-to-r from-[#0B74D8] to-[#22B8FF] bg-clip-text text-transparent">
                For Better Healthcare
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 lg:mt-7">
              We manufacture and supply premium quality
              pharmaceutical products with international quality
              standards, advanced technology and trusted healthcare
              solutions.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <div className="w-full sm:w-auto">
                <Button href="/products">
                  Explore Products
                </Button>
              </div>

              <div className="w-full sm:w-auto">
                <Button
                  href="/contact"
                  variant="outline"
                >
                  Contact Us
                </Button>
              </div>
            </div>

            {/* Features */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                "WHO-GMP Certified",
                "ISO Certified",
                "Premium Quality",
                "Worldwide Supply",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2
                    className="flex-shrink-0 text-[#0B74D8]"
                    size={22}
                  />

                  <span className="text-sm font-medium text-slate-700 sm:text-base">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </FadeLeft>

          {/* RIGHT */}
          <FadeRight>
            <div className="relative flex justify-center">
              {/* Glow */}
              <div className="absolute top-1/2 left-1/2 -z-10 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 blur-3xl sm:h-[420px] sm:w-[420px] lg:h-[520px] lg:w-[520px]" />

              {/* Top Card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute left-0 top-2 z-30 rounded-xl bg-white px-4 py-3 shadow-2xl sm:-top-2 sm:left-2 sm:px-5 sm:py-4 lg:-top-6 lg:px-6 lg:py-5"
              >
                <h4 className="text-xl font-bold text-[#0B74D8] sm:text-2xl lg:text-3xl">
                  250+
                </h4>

                <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                  Medical Products
                </p>
              </motion.div>

              {/* Image */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="relative z-20 w-full max-w-[650px]"
              >
                <Image
                  src="/Images/hero-1.avif"
                  alt="Doctor"
                  width={650}
                  height={600}
                  priority
                  className="h-[320px] w-full rounded-3xl object-cover shadow-2xl sm:h-[420px] lg:h-[500px] lg:w-[650px]"
                />
              </motion.div>

              {/* Bottom Card */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute bottom-2 right-0 z-30 rounded-xl bg-white px-4 py-3 shadow-2xl sm:-bottom-2 sm:right-2 sm:px-5 sm:py-4 lg:-bottom-6 lg:px-6 lg:py-5"
              >
                <h4 className="text-xl font-bold text-[#0B74D8] sm:text-2xl lg:text-3xl">
                  20+
                </h4>

                <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                  Countries Served
                </p>
              </motion.div>
            </div>
          </FadeRight>
        </div>
      </Container>
    </section>
  );
}