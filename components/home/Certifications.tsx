"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  BadgeCheck,
  Award,
  Globe2,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

const certifications = [
  {
    icon: ShieldCheck,
    title: "WHO-GMP Certified",
    subtitle: "World-Class Manufacturing",
    description:
      "Our manufacturing facility follows WHO-GMP guidelines to ensure pharmaceutical products meet international quality and safety standards.",
  },
  {
    icon: BadgeCheck,
    title: "ISO 9001:2015",
    subtitle: "Quality Management",
    description:
      "Certified quality management system focused on continuous improvement and customer satisfaction.",
  },
  {
    icon: Award,
    title: "GMP Compliance",
    subtitle: "Good Manufacturing Practice",
    description:
      "Strict production processes, documentation, hygiene and validation procedures are maintained for every batch.",
  },
  {
    icon: Globe2,
    title: "Global Export",
    subtitle: "International Standards",
    description:
      "Products are manufactured according to export requirements for regulated and semi-regulated markets.",
  },
];

export default function Certifications() {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      {/* Background */}

      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-100/60 blur-3xl" />

      <Container>
        <SectionHeading
          badge="Certifications"
          title="International Quality Certifications"
          description="Every product is manufactured following globally accepted pharmaceutical standards to ensure safety, quality and reliability."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {certifications.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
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
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-lg transition-all duration-300 hover:border-[#0B74D8] hover:shadow-2xl"
              >
                {/* Gradient */}

                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0B74D8] to-[#33B5FF]" />

                {/* Icon */}

                <div className="mb-6 flex h-18 w-18 items-center justify-center rounded-2xl bg-[#EAF6FF] transition duration-300 group-hover:bg-[#0B74D8]">
                  <Icon
                    size={34}
                    className="text-[#0B74D8] transition duration-300 group-hover:text-white"
                  />
                </div>

                <span className="text-sm font-semibold uppercase tracking-widest text-[#0B74D8]">
                  {item.subtitle}
                </span>

                <h3 className="mt-3 text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-5 leading-8 text-slate-600">
                  {item.description}
                </p>

                <div className="mt-8 flex items-center gap-2 text-[#0B74D8]">
                  <span className="text-sm font-semibold">
                    Certified Quality
                  </span>

                  <div className="h-2 w-2 rounded-full bg-[#0B74D8]" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          className="mt-20 rounded-[32px] bg-gradient-to-r from-[#0B74D8] via-[#1695F5] to-[#33B5FF] p-10 text-center text-white shadow-2xl"
        >
          <h3 className="text-3xl font-bold md:text-4xl">
            Committed to Quality & Patient Safety
          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-blue-100">
            Every stage of manufacturing is monitored by experienced quality
            professionals to ensure every pharmaceutical product meets global
            healthcare standards before reaching customers.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}