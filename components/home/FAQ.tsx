"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

const faqs = [
  {
    question: "Which pharmaceutical products do you manufacture?",
    answer:
      "We manufacture a wide range of pharmaceutical products including tablets, capsules, syrups, injections, ointments, powders and healthcare formulations.",
  },
  {
    question: "Are your products WHO-GMP certified?",
    answer:
      "Yes. Our manufacturing facility follows WHO-GMP guidelines and international quality standards to ensure safe and reliable pharmaceutical products.",
  },
  {
    question: "Do you provide third-party manufacturing?",
    answer:
      "Yes. We offer contract manufacturing and third-party manufacturing services for pharmaceutical companies, distributors and healthcare brands.",
  },
  {
    question: "Can you export products internationally?",
    answer:
      "Absolutely. We supply pharmaceutical products to domestic and international markets while complying with export documentation and quality regulations.",
  },
  {
    question: "How can I request a product quotation?",
    answer:
      "You can submit an inquiry through our Contact or Inquiry page. Our team will review your requirements and respond with pricing and product details.",
  },
  {
    question: "Do you support custom packaging and private labeling?",
    answer:
      "Yes. We provide customized packaging, branding and private label manufacturing according to client requirements.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section className="bg-[#F8FBFF] py-24">
      <Container>
        <SectionHeading
          badge="Frequently Asked Questions"
          title="Everything You Need To Know"
          description="Find answers to the most common questions about our pharmaceutical products and manufacturing services."
        />

        <div className="mx-auto mt-16 max-w-4xl space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = active === index;

            return (
              <motion.div
                key={faq.question}
                layout
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.08,
                }}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
              >
                <button
                  onClick={() =>
                    setActive(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between px-7 py-6 text-left transition hover:bg-blue-50"
                >
                  <h3 className="pr-5 text-lg font-semibold text-slate-900">
                    {faq.question}
                  </h3>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B74D8] text-white">
                    {isOpen ? (
                      <Minus size={18} />
                    ) : (
                      <Plus size={18} />
                    )}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.3,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-slate-100 px-7 py-6">
                        <p className="leading-8 text-slate-600">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}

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
          className="mt-20 rounded-[32px] bg-gradient-to-r from-[#0B74D8] to-[#33B5FF] p-10 text-center text-white shadow-2xl"
        >
          <h3 className="text-3xl font-bold">
            Still Have Questions?
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-blue-100">
            Our pharmaceutical experts are ready to help you with product information,
            manufacturing services and business inquiries.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-flex rounded-xl bg-white px-8 py-4 font-semibold text-[#0B74D8] transition duration-300 hover:scale-105"
          >
            Contact Our Team
          </a>
        </motion.div>
      </Container>
    </section>
  );
}