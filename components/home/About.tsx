"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  Building2,
  Globe2,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

export default function About() {
  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-18 lg:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:gap-20 lg:grid-cols-2">
          {/* Images */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-xl"
          >
            {/* Main Image */}

            <div className="overflow-hidden rounded-2xl shadow-2xl lg:rounded-3xl">
              <Image
                src="/Images/a-1.jpg"
                alt="About Company"
                width={700}
                height={750}
                className="h-[320px] w-full object-cover sm:h-[500px] lg:h-full"
              />
            </div>

            {/* Floating Image */}

            <div
              className="
                absolute
                -bottom-6
                right-4
                overflow-hidden
                rounded-2xl
                border-4
                border-white
                shadow-2xl

                sm:-bottom-8
                sm:right-6

                lg:-bottom-8
                lg:-right-8
                lg:border-8
                lg:rounded-3xl
              "
            >
              <Image
                src="/Images/a-2.jpg"
                alt="Laboratory"
                width={260}
                height={260}
                className="
                  h-28
                  w-28
                  object-cover

                  sm:h-40
                  sm:w-40

                  lg:h-[260px]
                  lg:w-[260px]
                "
              />
            </div>
          </motion.div>

          {/* Content */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionHeading
              badge="About Us"
              title="Delivering Trusted Pharmaceutical Excellence Worldwide"
              description="We manufacture and supply premium pharmaceutical formulations with advanced production facilities, strict quality standards and international certifications."
            />

            {/* Certifications */}

            <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5">
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:gap-4 sm:rounded-2xl sm:p-5">
                <Award
                  className="shrink-0 text-[#0B74D8]"
                  size={30}
                />

                <div>
                  <h4 className="font-semibold text-blue-700">
                    WHO-GMP
                  </h4>

                  <p className="text-sm text-slate-500">
                    Certified Manufacturing
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:gap-4 sm:rounded-2xl sm:p-5">
                <BadgeCheck
                  className="shrink-0 text-[#0B74D8]"
                  size={30}
                />

                <div>
                  <h4 className="font-semibold text-blue-700">
                    ISO Certified
                  </h4>

                  <p className="text-sm text-slate-500">
                    International Standards
                  </p>
                </div>
              </div>
            </div>

            {/* Statistics */}

            <div className="mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:gap-5 lg:mt-12">
              <div className="rounded-xl bg-[#EAF6FF] p-5 sm:rounded-2xl sm:p-6">
                <Building2
                  className="mb-3 text-[#0B74D8] sm:mb-4"
                  size={30}
                />

                <h3 className="text-2xl font-bold text-blue-700 sm:text-3xl">
                  500+
                </h3>

                <p className="mt-2 text-sm text-slate-600 sm:text-base">
                  Products
                </p>
              </div>

              <div className="rounded-xl bg-[#EAF6FF] p-5 sm:rounded-2xl sm:p-6">
                <Globe2
                  className="mb-3 text-[#0B74D8] sm:mb-4"
                  size={30}
                />

                <h3 className="text-2xl font-bold text-blue-700 sm:text-3xl">
                  35+
                </h3>

                <p className="mt-2 text-sm text-slate-600 sm:text-base">
                  Countries
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}