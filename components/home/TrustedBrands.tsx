"use client";

import Image from "next/image";
import Container from "@/components/common/Container";

const brands = [
  "/Images/b-1.png",
  "/Images/b-2.jpg",
  "/Images/b-3.png",
  "/Images/b-4.webp",
  "/Images/b-5.png",
  "/Images/b-6.webp",
  "/Images/b-7.jpg",
  "/Images/b-8.jpg",
];

export default function TrustedBrands() {
  const logos = [...brands, ...brands];

  return (
    <section className="border-y border-slate-200 bg-white py-12">
      <Container>
        <div className="mb-10 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#0B74D8]">
            Trusted By
          </span>

          <h2 className="mt-3 text-3xl font-bold text-[#0B74D8]">
            Our Trusted Partners
          </h2>

          <p className="mt-3 text-slate-600">
            Delivering quality pharmaceutical products with globally trusted
            healthcare partners.
          </p>
        </div>

        <div className="relative overflow-hidden">
          {/* Left Fade */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-28 bg-gradient-to-r from-white to-transparent" />

          {/* Right Fade */}
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-28 bg-gradient-to-l from-white to-transparent" />

          <div className="marquee flex w-max items-center gap-10">
            {logos.map((logo, index) => (
              <div
                key={index}
                className="flex h-28 w-52 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <Image
                  src={logo}
                  alt={`Brand ${index + 1}`}
                  width={150}
                  height={70}
                  className="object-contain transition duration-300 hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>

      <style jsx>{`
        .marquee {
          animation: marquee 28s linear infinite;
        }

        .marquee:hover {
          animation-play-state: paused;
        }

        @keyframes marquee {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}