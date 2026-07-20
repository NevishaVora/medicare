"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

const categories = [
  {
    title: "Tablets",
    image: "/Images/c-1.jpg",
    products: "120+ Products",
  },
  {
    title: "Capsules",
    image: "/Images/c-2.jpg",
    products: "95+ Products",
  },
  {
    title: "Syrups",
    image: "/Images/c-3.jpg",
    products: "70+ Products",
  },
  {
    title: "Injections",
    image: "/Images/c-4.jpg",
    products: "55+ Products",
  },
  {
    title: "Ointments",
    image: "/Images/c-5.jpg",
    products: "40+ Products",
  },
  {
    title: "Powders",
    image: "/Images/c-6.jpg",
    products: "35+ Products",
  },
];

export default function Categories() {
  return (
    <section className="bg-[#F8FBFF] py-10 sm:py-12 lg:py-12">
      <Container>
        <SectionHeading
          badge="Categories"
          title="Explore Our Product Categories"
          description="Browse our wide range of pharmaceutical formulations manufactured with international quality standards."
          center={true}
        />

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              whileHover={{ y: -10 }}
              className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl lg:rounded-3xl"
            >
              <div className="relative h-56 overflow-hidden sm:h-64 lg:h-72">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#031B36]/90 via-[#031B36]/30 to-transparent" />

                <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 lg:bottom-6 lg:left-6">
                  <p className="mb-1 text-xs text-blue-200 sm:text-sm">
                    {category.products}
                  </p>

                  <h3 className="text-xl font-bold text-white sm:text-2xl lg:text-3xl">
                    {category.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}