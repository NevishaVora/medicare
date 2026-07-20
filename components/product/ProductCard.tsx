"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import Badge from "@/components/common/Badge";
import Button from "@/components/common/Button";

interface ProductCardProps {
  id: string | number;
  name: string;
  image: string;
  category: string;
  shortDescription: string;
  slug?: string;
}

export default function ProductCard({
  id,
  name,
  image,
  category,
  shortDescription,
  slug,
}: ProductCardProps) {
  const productUrl = slug
    ? `/products/${slug}`
    : `/products/${id}`;

  return (
    <motion.article
      whileHover={{
        y: -10,
      }}
      transition={{
        duration: 0.3,
      }}
      className="group overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-2xl"
    >
      {/* Image */}

      <div className="relative h-56 sm:h-64 lg:h-72 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute left-3 top-3 sm:left-5 sm:top-5">
          <Badge>{category}</Badge>
        </div>
      </div>

      {/* Content */}

      <div className="p-4 sm:p-5 lg:p-6">
        <h3 className="line-clamp-2 text-xl sm:text-2xl font-bold leading-snug text-slate-900">
          {name}
        </h3>

        <p className="mt-3 sm:mt-4 line-clamp-3 text-sm sm:text-base leading-6 sm:leading-7 text-slate-600">
          {shortDescription}
        </p>

        <div className="mt-6 sm:mt-7 lg:mt-8 flex items-center justify-between">
          <Button href="/inquiry" size="sm">
            Inquiry
          </Button>
        </div>
      </div>
    </motion.article>
  );
}