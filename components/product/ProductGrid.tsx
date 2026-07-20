"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import ProductCard from "./ProductCard";

export interface Product {
  id: number | string;
  name: string;
  image: string;
  category: string;
  shortDescription: string;
  slug?: string;
}

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({
  products,
}: ProductGridProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(products.map((item) => item.category)),
    ];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "All" ||
        product.category === category;

      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [products, search, category]);

  return (
    <div>
      {/* Filters */}

      

      {/* Products */}

      {filteredProducts.length > 0 ? (
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              image={product.image}
              category={product.category}
              shortDescription={product.shortDescription}
              slug={product.slug}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-300 py-20 text-center">
          <h3 className="text-2xl font-bold text-slate-700">
            No Products Found
          </h3>

          <p className="mt-3 text-slate-500">
            Try another search keyword or category.
          </p>
        </div>
      )}
    </div>
  );
}