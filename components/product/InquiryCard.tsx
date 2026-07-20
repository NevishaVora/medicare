"use client";

import {
  Phone,
  Mail,
  Download,
  MessageCircle,
  ShieldCheck,
  Truck,
  BadgeCheck,
} from "lucide-react";

import Button from "@/components/common/Button";

interface InquiryCardProps {
  phone?: string;
  email?: string;
  whatsapp?: string;
  catalogue?: string;
}

export default function InquiryCard({
  phone = "+91 9876543210",
  email = "info@medicalcompany.com",
  whatsapp = "919876543210",
  catalogue = "/catalogue.pdf",
}: InquiryCardProps) {
  return (
    <aside className="sticky top-28 space-y-6">
      {/* Main Card */}

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
        {/* Header */}

        <div className="bg-gradient-to-r from-[#0B74D8] to-[#22A8FF] p-8 text-white">
          <h3 className="text-2xl font-bold">
            Need More Information?
          </h3>

          <p className="mt-3 text-blue-100 leading-7">
            Contact our pharmaceutical experts for pricing,
            technical specifications and product availability.
          </p>
        </div>

        {/* Body */}

        <div className="space-y-4 p-8">
          <Button href="/inquiry" className="w-full">
            Send Inquiry
          </Button>

          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-14 items-center justify-center gap-3 rounded-xl bg-[#25D366] font-semibold text-white transition hover:opacity-90"
          >
            <MessageCircle size={20} />
            WhatsApp
          </a>

          <a
            href={`tel:${phone}`}
            className="flex h-14 items-center justify-center gap-3 rounded-xl border-2 border-[#0B74D8] font-semibold text-[#0B74D8] transition hover:bg-[#0B74D8] hover:text-white"
          >
            <Phone size={20} />
            Call Now
          </a>

          <a
            href={`mailto:${email}`}
            className="flex h-14 items-center justify-center gap-3 rounded-xl border-2 border-slate-300 font-semibold text-slate-700 transition hover:border-[#0B74D8] hover:text-[#0B74D8]"
          >
            <Mail size={20} />
            Email Us
          </a>

          <a
            href={catalogue}
            download
            className="flex h-14 items-center justify-center gap-3 rounded-xl bg-slate-900 font-semibold text-white transition hover:bg-slate-800"
          >
            <Download size={20} />
            Download Catalogue
          </a>
        </div>
      </div>

      {/* Trust Card */}

      <div className="rounded-3xl border border-slate-200 bg-[#F8FBFF] p-8">
        <h4 className="mb-6 text-xl font-bold text-slate-900">
          Why Choose Us
        </h4>

        <div className="space-y-5">
          {[
            {
              icon: ShieldCheck,
              title: "WHO-GMP Certified",
            },
            {
              icon: BadgeCheck,
              title: "ISO Certified",
            },
            {
              icon: Truck,
              title: "Worldwide Supply",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-4"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF6FF] text-[#0B74D8]">
                  <Icon size={22} />
                </div>

                <span className="font-medium text-slate-700">
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Help Card */}

      <div className="rounded-3xl bg-gradient-to-r from-[#0B74D8] to-[#1CA8FF] p-8 text-white shadow-xl">
        <h4 className="text-2xl font-bold">
          Need Custom Manufacturing?
        </h4>

        <p className="mt-4 leading-7 text-blue-100">
          We provide third-party manufacturing, private labeling,
          contract manufacturing and customized packaging solutions.
        </p>

        <Button
          href="/contact"
          className="mt-6 w-full"
        >
          Contact Experts
        </Button>
      </div>
    </aside>
  );
}