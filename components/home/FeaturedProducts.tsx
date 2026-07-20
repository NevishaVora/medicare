"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Badge from "@/components/common/Badge";
import Button from "@/components/common/Button";

const products = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    category: "Tablets",
    image: "/Images/f-1.jpg",
  },
  {
    id: 2,
    name: "Amoxicillin Capsules",
    category: "Capsules",
    image: "/Images/f-2.jpg",
  },
  {
    id: 3,
    name: "Cough Relief Syrup",
    category: "Syrups",
    image: "/Images/f-3.jpg",
  },
  {
    id: 4,
    name: "Vitamin B12 Injection",
    category: "Injection",
    image: "/Images/f-4.png",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="bg-white py-10 sm:py-12 lg:py-12">
      <Container>
        <SectionHeading
          badge="Featured Products"
          title="Our Best Selling Pharmaceutical Products"
          description="Explore our premium range of pharmaceutical formulations manufactured with advanced technology and global quality standards."
          center={true}
        />

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7 xl:mt-16 xl:grid-cols-4 xl:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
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
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-2xl xl:rounded-3xl"
            >
              <div className="relative h-56 overflow-hidden sm:h-64 lg:h-60 xl:h-72">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute left-4 top-4 sm:left-5 sm:top-5">
                  <Badge>{product.category}</Badge>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="line-clamp-2 text-lg font-bold text-slate-900 sm:text-xl">
                  {product.name}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600 sm:leading-7">
                  High-quality pharmaceutical product manufactured
                  under WHO-GMP and ISO certified facilities.
                </p>

                <div className="mt-6 sm:mt-8">
                  <Button href="/inquiry" size="sm">
                    Inquiry
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center sm:mt-12 xl:mt-16">
          <Button href="/products">
            View All Products
          </Button>
        </div>
      </Container>
    </section>
  );
}