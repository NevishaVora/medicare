"use client";

import { useMemo, useState } from "react";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import ProductGrid from "@/components/product/ProductGrid";

const products = [
  {
    id: 1,
    name: "Paracetamol 500mg Tablets",
    category: "Tablets",
    image: "/Images/f-1.jpg",
    slug: "paracetamol-500mg-tablets",
    shortDescription:
      "Effective pain relief and fever reduction tablets manufactured under WHO-GMP standards.",
  },
  {
    id: 2,
    name: "Vitamin C Tablets",
    category: "Nutraceutical",
    image: "/Images/p-2.jpg",
    slug: "vitamin-c-tablets",
    shortDescription:
      "Vitamin C supplement to support immunity and overall health.",
  },
  {
    id: 3,
    name: "Amoxicillin Capsules",
    category: "Capsules",
    image: "/Images/f-2.jpg",
    slug: "amoxicillin-capsules",
    shortDescription:
      "Broad-spectrum antibiotic capsules manufactured with premium quality ingredients.",
  },
  {
    id: 4,
    name: "Cough Syrup",
    category: "Syrup",
    image: "/Images/p-4.png",
    slug: "cough-syrup",
    shortDescription:
      "Fast-acting cough syrup for effective relief from cough and throat irritation.",
  },
  {
    id: 5,
    name: "Calcium Tablets",
    category: "Tablets",
    image: "/Images/p-5.jpg",
    slug: "calcium-tablets",
    shortDescription:
      "Calcium supplement for healthy bones, joints and overall wellness.",
  },
  {
    id: 6,
    name: "Multivitamin Capsules",
    category: "Capsules",
    image: "/Images/p-6.jpg",
    slug: "multivitamin-capsules",
    shortDescription:
      "Daily multivitamin capsules with essential nutrients for better health.",
  },
  {
    id: 7,
    name: "Protein Powder",
    category: "Nutrition",
    image: "/Images/p-7.jpg",
    slug: "protein-powder",
    shortDescription:
      "Premium nutritional protein powder suitable for daily health and fitness.",
  },
  {
    id: 8,
    name: "Antacid Suspension",
    category: "Suspension",
    image: "/Images/p-8.jpg",
    slug: "antacid-suspension",
    shortDescription:
      "Provides quick relief from acidity, indigestion and heartburn.",
  },
  {
    id: 9,
    name: "Pain Relief Gel",
    category: "Topical",
    image: "/Images/p-9.webp",
    slug: "pain-relief-gel",
    shortDescription:
      "Topical pain relief gel for muscles, joints and sprain recovery.",
  },
  {
    id: 10,
    name: "Hand Sanitizer",
    category: "Healthcare",
    image: "/Images/p-10.jpg",
    slug: "hand-sanitizer",
    shortDescription:
      "Alcohol-based sanitizer that helps eliminate germs and bacteria effectively.",
  },
  {
    id: 11,
    name: "ORS Powder",
    category: "Powder",
    image: "/Images/p-11.jpg",
    slug: "ors-powder",
    shortDescription:
      "Oral rehydration powder for restoring fluids and electrolytes quickly.",
  },
  {
    id: 12,
    name: "Eye Drops",
    category: "Ophthalmic",
    image: "/Images/p-12.jpg",
    slug: "eye-drops",
    shortDescription:
      "Sterile eye drops formulated to provide lubrication and irritation relief.",
  },
];

const categories = [
  "All",
  "Tablets",
  "Capsules",
  "Syrup",
  "Nutrition",
  "Healthcare",
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") return products;

    return products.filter(
      (product) => product.category === selectedCategory
    );
  }, [selectedCategory]);

  return (
    <main className="pt-18">
      {/* Hero */}

      <section className="bg-gradient-to-r from-[#031B36] via-[#0B74D8] to-[#22A8FF] py-16 sm:py-20 md:py-24 lg:py-28 text-white">
        <Container>
          <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
            <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur sm:px-5 sm:text-sm">
              Our Product Range
            </span>

            <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl lg:mt-8 lg:text-4xl">
              Premium Pharmaceutical Products
            </h1>

            <p className="mt-5 text-base leading-7 text-blue-100 sm:mt-6 sm:text-lg sm:leading-8 lg:mt-8">
              Browse our comprehensive range of tablets, capsules, syrups,
              injections, nutraceuticals and healthcare products manufactured
              with international quality standards.
            </p>
          </div>
        </Container>
      </section>

      {/* Products */}

      <section className="bg-white py-10 sm:py-12 lg:py-12">
        <Container>
          <SectionHeading
            badge="Products"
            title="Explore Our Product Portfolio"
            description="Our pharmaceutical portfolio covers multiple therapeutic segments with high-quality manufacturing and reliable formulations."
            center
          />

          {/* Category Filter */}

          <div className="mt-8 sm:mt-10 lg:mt-12">
            <div className="flex gap-3 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible scrollbar-hide">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-all duration-300 sm:px-5 lg:px-6 ${selectedCategory === category
                      ? "border-[#0B74D8] bg-[#0B74D8] text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:border-[#0B74D8] hover:bg-[#0B74D8] hover:text-white"
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}

          <div className="mt-10 sm:mt-12 lg:mt-16">
            <ProductGrid products={filteredProducts} />
          </div>

          {/* No Products */}

          {filteredProducts.length === 0 && (
            <div className="mt-12 text-center sm:mt-16">
              <h3 className="text-lg font-semibold text-slate-700 sm:text-xl">
                No Products Found
              </h3>

              <p className="mt-2 text-sm text-slate-500 sm:text-base">
                No products are available in this category.
              </p>
            </div>
          )}
        </Container>
      </section>
    </main>
  );
}