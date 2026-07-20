import Link from "next/link";
import { ArrowLeft, Home, SearchX } from "lucide-react";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center bg-gradient-to-b from-[#F8FBFF] to-white py-20">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          {/* 404 Badge */}

          <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF6FF] px-6 py-3 text-[#0B74D8]">
            <SearchX size={20} />
            <span className="font-semibold">
              Page Not Found
            </span>
          </div>

          {/* 404 Number */}

          <h1 className="mt-10 bg-gradient-to-r from-[#0B74D8] to-[#22A8FF] bg-clip-text text-8xl font-extrabold text-transparent md:text-9xl">
            404
          </h1>

          {/* Heading */}

          <h2 className="mt-8 text-4xl font-bold text-slate-900">
            Oops! This page doesn't exist.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            The page you're looking for may have been moved, deleted,
            or the URL may be incorrect. Explore our pharmaceutical
            products or return to the homepage.
          </p>

          {/* Buttons */}

          <div className="mt-12 flex flex-wrap justify-center gap-5">
            <Button href="/">
              <Home className="mr-2 h-5 w-5" />
              Back to Home
            </Button>

            <Link
              href="/products"
              className="inline-flex items-center rounded-xl border-2 border-[#0B74D8] px-7 py-4 font-semibold text-[#0B74D8] transition-all duration-300 hover:bg-[#0B74D8] hover:text-white"
            >
              Browse Products
            </Link>
          </div>

          {/* Quick Links */}

          <div className="mt-20 grid gap-6 sm:grid-cols-3">
            {[
              {
                title: "About Us",
                href: "/about",
              },
              {
                title: "Products",
                href: "/products",
              },
              {
                title: "Contact",
                href: "/contact",
              },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0B74D8] hover:shadow-xl"
              >
                <h3 className="text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <div className="mt-4 inline-flex items-center gap-2 text-[#0B74D8]">
                  <span>Explore</span>
                  <ArrowLeft className="h-4 w-4 rotate-180" />
                </div>
              </Link>
            ))}
          </div>

          {/* Footer Note */}

          <div className="mt-20 border-t border-slate-200 pt-8">
            <p className="text-slate-500">
              Need assistance? Contact our support team for product
              information or business inquiries.
            </p>
          </div>
        </div>
      </Container>
    </main>
  );
}