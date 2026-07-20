"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  FlaskConical,
  BadgeCheck,
  Pill,
  CheckCircle2,
  PackageCheck,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

const features = [
  {
    icon: ShieldCheck,
    title: "WHO-GMP Certified",
    description:
      "Manufactured in WHO-GMP certified facilities following strict pharmaceutical guidelines.",
  },
  {
    icon: FlaskConical,
    title: "Quality Tested",
    description:
      "Every production batch undergoes comprehensive laboratory testing and quality inspection.",
  },
  {
    icon: BadgeCheck,
    title: "Premium Ingredients",
    description:
      "Made using high-grade active pharmaceutical ingredients sourced from trusted suppliers.",
  },
  {
    icon: Pill,
    title: "Accurate Dosage",
    description:
      "Produced with advanced technology to ensure dosage accuracy and consistency.",
  },
  {
    icon: PackageCheck,
    title: "Safe Packaging",
    description:
      "Tamper-proof packaging protects product quality during storage and transportation.",
  },
  {
    icon: CheckCircle2,
    title: "Long Shelf Life",
    description:
      "Stable formulation designed for extended shelf life under recommended storage conditions.",
  },
];

export default function ProductFeatures() {
  return (
    <section className="bg-[#F8FBFF] py-24">
      <Container>
        <SectionHeading
          badge="Product Benefits"
          title="Why Choose Our Pharmaceutical Products?"
          description="Our products are manufactured using modern technology, internationally approved processes and strict quality standards."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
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
                  y: -8,
                }}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-[#0B74D8] hover:shadow-2xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF6FF] text-[#0B74D8] transition duration-300 group-hover:bg-[#0B74D8] group-hover:text-white">
                  <Icon size={32} />
                </div>

                <h3 className="text-2xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Information */}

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
          transition={{
            duration: 0.5,
          }}
          className="mt-20 rounded-[32px] bg-gradient-to-r from-[#0B74D8] to-[#1DA8FF] p-10 text-white shadow-2xl"
        >
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="text-3xl font-bold">
                Manufactured With International Standards
              </h3>

              <p className="mt-5 leading-8 text-blue-100">
                Every pharmaceutical formulation is developed under strict
                quality control procedures to ensure safety, effectiveness and
                compliance with global healthcare regulations.
              </p>
            </div>

            <div className="space-y-4">
              {[
                "WHO-GMP Compliant Manufacturing",
                "ISO Certified Quality Management",
                "Validated Production Process",
                "Export Quality Packaging",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl bg-white/10 p-4 backdrop-blur-sm"
                >
                  <CheckCircle2
                    size={22}
                    className="text-cyan-300"
                  />

                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}