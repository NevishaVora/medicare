import Image from "next/image";
import {
  Target,
  Eye,
  Award,
  Globe2,
  Users,
  Factory,
} from "lucide-react";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";

export const metadata = {
  title: "About Us | Medical Products Showcase",
  description:
    "Learn more about our pharmaceutical manufacturing company.",
};

const stats = [
  {
    icon: Factory,
    value: "25+",
    label: "Years Experience",
  },
  {
    icon: Award,
    value: "500+",
    label: "Products",
  },
  {
    icon: Globe2,
    value: "35+",
    label: "Countries",
  },
  {
    icon: Users,
    value: "1000+",
    label: "Happy Clients",
  },
];

export default function AboutPage() {
  return (
    <main className="pt-18 lg:pt-18">
      {/* Hero */}

      <section className="bg-gradient-to-r from-[#031B36] via-[#0B74D8] to-[#1DA8FF] py-16 sm:py-20 lg:py-28 text-white">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur sm:px-5 sm:text-sm">
              About Our Company
            </span>

            <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:mt-8 lg:text-4xl">
              Delivering Trusted Pharmaceutical Solutions
            </h1>

            <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-blue-100 sm:text-lg sm:leading-8 lg:mt-8">
              We manufacture premium pharmaceutical products using
              advanced technology, certified manufacturing facilities
              and international quality standards.
            </p>
          </div>
        </Container>
      </section>

      {/* Company */}

      <section className="bg-white py-12 lg:py-12">
        <Container>
          <div className="grid items-center gap-10 lg:gap-20 lg:grid-cols-2">
            <div className="relative order-1">
              <Image
                src="/Images/about-1.jpg"
                alt="About"
                width={700}
                height={700}
                className="h-[260px] w-full rounded-3xl object-cover shadow-2xl sm:h-[380px] lg:h-[450px] lg:w-[700px]"
              />
            </div>

            <div className="order-2">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#0B74D8]">
                Who We Are
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:mt-5">
                Committed To Better Healthcare
              </h2>

              <p className="mt-5 text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8 lg:mt-4">
                We are a trusted pharmaceutical manufacturer committed
                to delivering safe, effective and affordable medicines.
                Every product is manufactured using globally accepted
                pharmaceutical practices and advanced production
                technologies.
              </p>

              <p className="mt-5 text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8 lg:mt-4">
                Our dedicated research team, modern laboratories and
                quality assurance systems ensure every product meets
                international standards before reaching healthcare
                professionals and patients.
              </p>

              <div className="mt-8 lg:mt-5">
                <Button href="/contact">
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission Vision */}

      <section className="bg-[#F8FBFF] py-12 lg:py-12">
        <Container>
          <div className="grid gap-6 lg:gap-8 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 shadow-lg sm:p-8 lg:p-10">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF6FF] text-[#0B74D8] sm:h-16 sm:w-16">
                <Target size={30} />
              </div>

              <h3 className="text-2xl font-bold text-blue-700 sm:text-3xl">
                Our Mission
              </h3>

              <p className="mt-4 text-[15px] leading-7 text-slate-600 sm:text-base">
                To provide innovative, affordable and high-quality
                pharmaceutical products that improve lives while
                maintaining the highest manufacturing standards.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-lg sm:p-8 lg:p-10">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF6FF] text-[#0B74D8] sm:h-16 sm:w-16">
                <Eye size={30} />
              </div>

              <h3 className="text-2xl font-bold text-blue-700 sm:text-3xl">
                Our Vision
              </h3>

              <p className="mt-4 text-[15px] leading-7 text-slate-600 sm:text-base">
                To become a globally recognized pharmaceutical company
                known for innovation, quality manufacturing and trusted
                healthcare partnerships.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Stats */}

      <section className="bg-white py-12">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 lg:gap-8">
            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8"
                >
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF6FF] text-[#0B74D8] sm:h-16 sm:w-16">
                    <Icon size={30} />
                  </div>

                  <h3 className="text-3xl font-bold text-[#0B74D8] sm:text-4xl">
                    {item.value}
                  </h3>

                  <p className="mt-3 text-sm text-slate-600 sm:text-base">
                    {item.label}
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