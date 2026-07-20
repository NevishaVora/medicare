"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductGallery({
  images,
  productName,
}: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(
    images[0] || ""
  );

  return (
    <div className="space-y-6">
      {/* Main Image */}

      <motion.div
        key={selectedImage}
        initial={{
          opacity: 0,
          scale: 0.96,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 0.3,
        }}
        className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg"
      >
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={selectedImage}
            alt={productName}
            fill
            priority
            className="object-contain p-8 transition duration-700 group-hover:scale-110"
          />
        </div>
      </motion.div>

      {/* Thumbnails */}

      <div className="grid grid-cols-4 gap-4">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(image)}
            className={`relative overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
              selectedImage === image
                ? "border-[#0B74D8] shadow-lg"
                : "border-slate-200 hover:border-[#0B74D8]"
            }`}
          >
            <div className="relative aspect-square bg-white">
              <Image
                src={image}
                alt={`${productName} ${index + 1}`}
                fill
                className="object-contain p-3"
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}