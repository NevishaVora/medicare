import Link from "next/link";
import {
  Pill,
  FlaskConical,
  Syringe,
  Droplets,
  HeartPulse,
  ShieldPlus,
  Package,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";
import { FaCapsules } from "react-icons/fa6";

export const metadata = {
  title: "Product Categories | Medical Products Showcase",
  description:
    "Browse pharmaceutical product categories including tablets, capsules, syrups, injections and more.",
};

const categories = [
  {
    title: "Tablets",
    icon: Pill,
    count: "120+ Products",
    description:
      "Premium quality pharmaceutical tablets manufactured under WHO-GMP standards.",
  },
  {
    title: "Capsules",
    icon: FaCapsules,
    count: "95+ Products",
    description:
      "Hard gelatin and soft gelatin capsules for multiple therapeutic segments.",
  },
  {
    title: "Syrups",
    icon: FlaskConical,
    count: "45+ Products",
    description:
      "High-quality oral liquid formulations for adults and children.",
  },
  {
    title: "Injectables",
    icon: Syringe,
    count: "60+ Products",
    description:
      "Sterile injectable medicines manufactured with advanced technology.",
  },
  {
    title: "Eye & Ear Drops",
    icon: Droplets,
    count: "30+ Products",
    description:
      "Sterile ophthalmic and otic formulations for safe and effective treatment.",
  },
  {
    title: "Healthcare",
    icon: HeartPulse,
    count: "80+ Products",
    description:
      "Daily healthcare essentials and wellness products.",
  },
  {
    title: "Nutraceuticals",
    icon: ShieldPlus,
    count: "70+ Products",
    description:
      "Nutritional supplements supporting immunity and overall health.",
  },
  {
    title: "Powders",
    icon: Package,
    count: "40+ Products",
    description:
      "Oral powders and sachets formulated for rapid absorption and convenience.",
  },
];

export default function CategoriesPage() {
  return (
    <main className="pt-18 lg:pt-18">
      {/* Hero */}

      <section className="bg-gradient-to-r from-[#031B36] via-[#0B74D8] to-[#22A8FF] py-16 sm:py-20 lg:py-28 text-white">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur sm:px-5 sm:text-sm">
              Product Categories
            </span>

            <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:mt-8 lg:text-4xl">
              Explore Our Product Categories
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg sm:leading-8 lg:mt-8">
              Discover our extensive pharmaceutical portfolio designed to
              meet healthcare needs across multiple therapeutic segments.
            </p>
          </div>
        </Container>
      </section>

      {/* Categories */}

      <section className="bg-white py-12">
        <Container>
          <SectionHeading
            badge="Categories"
            title="Find Products by Category"
            description="Browse our complete range of pharmaceutical products manufactured with international quality standards."
            center={true}
          />

          <div className="mt-10 grid gap-6 sm:mt-12 md:grid-cols-2 md:gap-8 xl:mt-16 xl:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <div
                  key={category.title}
                  className="group rounded-3xl border border-[#0B74D8] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl sm:p-8"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B74D8] text-white sm:mb-6 sm:h-16 sm:w-16">
                    <Icon size={30} className="sm:h-8 sm:w-8" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                    {category.title}
                  </h3>

                  <p className="mt-4 text-[15px] leading-7 text-slate-600 sm:mt-5 sm:text-base sm:leading-7">
                    {category.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CTA */}
    </main>
  );
}