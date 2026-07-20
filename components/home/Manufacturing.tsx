"use client";

import Image from "next/image";
import {
  Factory,
  FlaskConical,
  ShieldCheck,
  Truck,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

const process = [
  {
    icon: Factory,
    title: "Modern Manufacturing",
    description:
      "Fully automated production facilities with advanced pharmaceutical equipment.",
  },
  {
    icon: FlaskConical,
    title: "Laboratory Testing",
    description:
      "Every batch undergoes strict microbiological and chemical quality testing.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "WHO-GMP & ISO compliant manufacturing processes ensure consistent quality.",
  },
  {
    icon: Truck,
    title: "Global Distribution",
    description:
      "Secure packaging and worldwide logistics for timely delivery.",
  },
];

export default function Manufacturing() {
  return (
    <section className="bg-[#F8FBFF] py-10 sm:py-12 lg:py-12">
      <Container>
        <SectionHeading
          badge="Manufacturing"
          title="Advanced Pharmaceutical Manufacturing Facility"
          description="Equipped with cutting-edge technology, certified laboratories and international quality systems."
          center
        />

        <div className="mt-10 grid items-center gap-10 sm:mt-12 sm:gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-16">
          {/* Images */}

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
            <div className="col-span-2 overflow-hidden rounded-2xl shadow-xl lg:rounded-3xl">
              <Image
                src="/Images/m-1.jpg"
                alt="Manufacturing Facility"
                width={900}
                height={550}
                priority
                className="h-56 w-full object-cover transition duration-700 hover:scale-105 sm:h-72 lg:h-[320px]"
              />
            </div>

            <div className="overflow-hidden rounded-2xl shadow-xl lg:rounded-3xl">
              <Image
                src="/Images/m-2.jpg"
                alt="Production"
                width={400}
                height={350}
                className="h-40 w-full object-cover transition duration-700 hover:scale-105 sm:h-52 lg:h-[230px]"
              />
            </div>

            <div className="overflow-hidden rounded-2xl shadow-xl lg:rounded-3xl">
              <Image
                src="/Images/m-3.jpg"
                alt="Laboratory"
                width={400}
                height={350}
                className="h-40 w-full object-cover transition duration-700 hover:scale-105 sm:h-52 lg:h-[230px]"
              />
            </div>
          </div>

          {/* Content */}

          <div>
            <div className="space-y-4 sm:space-y-5 lg:space-y-6">
              {process.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex gap-4 rounded-2xl bg-white p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:gap-5 sm:p-6 lg:rounded-3xl"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0B74D8] text-white sm:h-16 sm:w-16">
                      <Icon className="h-7 w-7 sm:h-[30px] sm:w-[30px]" />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Card */}
            {/* Add your bottom card here if needed */}
          </div>
        </div>
      </Container>
    </section>
  );
}