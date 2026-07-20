"use client";

import { motion } from "framer-motion";
import {
    PhoneCall,
    Mail,
    ShieldCheck,
    Truck,
    Award,
} from "lucide-react";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";

const features = [
    {
        icon: ShieldCheck,
        title: "WHO-GMP Certified",
    },
    {
        icon: Award,
        title: "ISO Certified",
    },
    {
        icon: Truck,
        title: "Worldwide Delivery",
    },
];

export default function CTA() {
    return (
        <section className="relative overflow-hidden py-24">
            {/* Background */}

            <div className="absolute inset-0 bg-gradient-to-r from-[#031B36] via-[#0B74D8] to-[#1695F5]" />

            {/* Blur Effects */}

            <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />

            <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-blue-200/20 blur-3xl" />

            {/* Floating Shapes */}

            <motion.div
                animate={{
                    y: [0, -20, 0],
                    rotate: [0, 15, 0],
                }}
                transition={{
                    repeat: Infinity,
                    duration: 6,
                }}
                className="absolute left-20 top-16 h-20 w-20 rounded-full border border-white/20 bg-white/10"
            />

            <motion.div
                animate={{
                    y: [0, 20, 0],
                    rotate: [0, -15, 0],
                }}
                transition={{
                    repeat: Infinity,
                    duration: 8,
                }}
                className="absolute right-20 bottom-20 h-28 w-28 rounded-3xl border border-white/20 bg-white/10"
            />

            <Container>
                <div className="relative z-10 text-center text-white">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold backdrop-blur-md"
                    >
                        Let's Build Better Healthcare Together
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mx-auto mt-8 max-w-4xl text-4xl font-extrabold leading-tight md:text-5xl"
                    >
                        Looking For A Trusted
                        <span className="block text-cyan-300">
                            Pharmaceutical Manufacturing Partner?
                        </span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-blue-100"
                    >
                        Partner with us for premium quality pharmaceutical products,
                        international manufacturing standards and reliable global
                        distribution services.
                    </motion.p>

                    {/* Buttons */}

                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="mt-12 flex flex-wrap justify-center gap-5"
                    >
                        <Button href="/contact">
                            <PhoneCall size={18} />
                            <span>Contact Us</span>
                        </Button>

                        <Button href="/inquiry" variant="outline">
                            <Mail size={18} />
                            <span>Send Inquiry</span>
                        </Button>
                    </motion.div>

                    {/* Features */}

                    <div className="mt-16 grid gap-6 md:grid-cols-3">
                        {features.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.div
                                    key={item.title}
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
                                        delay: index * 0.1,
                                    }}
                                    className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg"
                                >
                                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#0B74D8]">
                                        <Icon size={32} />
                                    </div>

                                    <h3 className="text-xl font-semibold">
                                        {item.title}
                                    </h3>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </Container>
        </section>
    );
}