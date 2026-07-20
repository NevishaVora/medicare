"use client";

import { Download, Share2, CheckCircle2 } from "lucide-react";

import Badge from "@/components/common/Badge";
import Button from "@/components/common/Button";

interface ProductInfoProps {
  name: string;
  category: string;
  description: string;
  features: string[];
  specifications: {
    label: string;
    value: string;
  }[];
  brochure?: string;
}

export default function ProductInfo({
  name,
  category,
  description,
  features,
  specifications,
  brochure,
}: ProductInfoProps) {
  return (
    <div className="space-y-8">
      {/* Header */}

      <div>
        <Badge>{category}</Badge>

        <h1 className="mt-4 text-4xl font-bold text-slate-900">
          {name}
        </h1>

        <p className="mt-6 text-lg leading-8 text-slate-600">
          {description}
        </p>
      </div>

      {/* Features */}

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="mb-6 text-2xl font-bold text-slate-900">
          Key Features
        </h2>

        <div className="space-y-4">
          {features.map((feature) => (
            <div
              key={feature}
              className="flex items-start gap-3"
            >
              <CheckCircle2
                className="mt-1 text-[#0B74D8]"
                size={20}
              />

              <p className="leading-7 text-slate-600">
                {feature}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Specifications */}

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-8 py-6">
          <h2 className="text-2xl font-bold text-slate-900">
            Specifications
          </h2>
        </div>

        <div>
          {specifications.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-between gap-3 border-b border-slate-100 px-8 py-5 last:border-0 md:flex-row"
            >
              <span className="font-semibold text-slate-900">
                {item.label}
              </span>

              <span className="text-slate-600">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}

      <div className="rounded-3xl bg-[#F8FBFF] p-8">
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button href="/inquiry" className="flex-1">
            Send Inquiry
          </Button>

          {brochure && (
            <a
              href={brochure}
              download
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-[#0B74D8] px-6 py-4 font-semibold text-[#0B74D8] transition hover:bg-[#0B74D8] hover:text-white"
            >
              <Download size={18} />
              Download Brochure
            </a>
          )}
        </div>

        {/* Share */}

        <div className="mt-8 flex items-center gap-3 text-slate-600">
          <Share2 size={18} />

          <span className="font-medium">
            Share this product
          </span>
        </div>
      </div>
    </div>
  );
}