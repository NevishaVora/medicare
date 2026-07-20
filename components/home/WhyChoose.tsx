"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Microscope,
  Truck,
  Globe2,
  BadgeCheck,
  Headset,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

const features = [
  {
    icon: ShieldCheck,
    title: "WHO-GMP Certified",
    description:
      "Manufactured under strict WHO-GMP certified facilities ensuring superior quality.",
  },
  {
    icon: Microscope,
    title: "Advanced Research",
    description:
      "Modern laboratories equipped with advanced technology and experienced scientists.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Assurance",
    description:
      "Every product undergoes rigorous quality testing before reaching customers.",
  },
  {
    icon: Truck,
    title: "Fast Distribution",
    description:
      "Reliable nationwide and international delivery through trusted logistics partners.",
  },
  {
    icon: Globe2,
    title: "Global Presence",
    description:
      "Serving healthcare professionals and distributors across multiple countries.",
  },
  {
    icon: Headset,
    title: "24/7 Support",
    description:
      "Dedicated support team available to assist distributors and healthcare partners.",
  },
];

const stats = [
  {
    value: "500+",
    label: "Products",
  },
  {
    value: "35+",
    label: "Countries",
  },
  {
    value: "25+",
    label: "Years Experience",
  },
  {
    value: "1000+",
    label: "Happy Clients",
  },
];

export default function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-white py-10 sm:py-12 lg:py-12">
      {/* Background Blur */}

      <div className="absolute -left-24 top-0 h-56 w-56 rounded-full bg-blue-400/20 blur-3xl sm:h-72 sm:w-72 lg:h-80 lg:w-80" />

      <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl sm:h-80 sm:w-80 lg:h-96 lg:w-96" />

      <Container>
        <SectionHeading
          badge="Why Choose Us"
          title="Trusted Partner For Pharmaceutical Excellence"
          description="We combine innovation, quality manufacturing and global healthcare standards to deliver reliable pharmaceutical solutions."
          center
        />

        <div className="mt-10 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:gap-7 xl:mt-16 xl:grid-cols-3 xl:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -10,
                }}
                className="rounded-2xl border border-blue-300 bg-white/10 p-5 backdrop-blur-xl transition-all duration-300 hover:bg-white/15 sm:p-6 lg:p-7 xl:rounded-3xl xl:p-8"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B74D8] text-white shadow-xl sm:h-16 sm:w-16">
                  <Icon
                    className="h-7 w-7 sm:h-8 sm:w-8 lg:h-[34px] lg:w-[34px]"
                  />
                </div>

                <h3 className="mb-3 text-lg font-bold text-slate-900 sm:text-xl">
                  {feature.title}
                </h3>

                <p className="text-sm leading-6 text-slate-600 sm:text-base">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Stats */}

        {/* Keep your existing Stats section here if needed */}
      </Container>
    </section>
  );
}