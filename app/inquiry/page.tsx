import { Upload, Send } from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";

export const metadata = {
  title: "Send Inquiry | Medical Products Showcase",
  description:
    "Submit your pharmaceutical product inquiry, request quotations, contract manufacturing, or private labeling services.",
};

const products = [
  "Paracetamol Tablets",
  "Vitamin C Tablets",
  "Amoxicillin Capsules",
  "Cough Syrup",
  "Protein Powder",
  "Eye Drops",
  "Hand Sanitizer",
  "Custom Manufacturing",
];

export default function InquiryPage() {
  return (
    <main className="pt-18 lg:pt-18">
      {/* Hero */}

      <section className="bg-gradient-to-r from-[#031B36] via-[#0B74D8] to-[#22A8FF] py-16 sm:py-20 lg:py-28 text-white">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur sm:px-5 sm:text-sm">
              Product Inquiry
            </span>

            <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:mt-8 lg:text-4xl">
              Request a Quote
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg sm:leading-8 lg:mt-8">
              Tell us about your product requirements and our team will
              provide pricing, technical details and manufacturing support.
            </p>
          </div>
        </Container>
      </section>

      {/* Form */}

      <section className="bg-white py-12">
        <Container>
          <div className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8 lg:p-10">
            <SectionHeading
              badge="Inquiry Form"
              title="Share Your Requirements"
              description="Complete the form below and we'll contact you shortly."
            />

            <form className="mt-8 space-y-6 sm:mt-10 sm:space-y-8 lg:mt-12">
              {/* Personal Details */}

              <div className="grid gap-5 md:grid-cols-2 md:gap-6">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="h-14 w-full rounded-xl border border-slate-300 px-5 outline-none transition placeholder:text-slate-400 focus:border-[#0B74D8]"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="h-14 w-full rounded-xl border border-slate-300 px-5 outline-none transition placeholder:text-slate-400 focus:border-[#0B74D8]"
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2 md:gap-6">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="h-14 w-full rounded-xl border border-slate-300 px-5 outline-none transition placeholder:text-slate-400 focus:border-[#0B74D8]"
                />

                <input
                  type="text"
                  placeholder="Company Name"
                  className="h-14 w-full rounded-xl border border-slate-300 px-5 outline-none transition placeholder:text-slate-400 focus:border-[#0B74D8]"
                />
              </div>

              {/* Product */}

              <div className="grid gap-5 md:grid-cols-2 md:gap-6">
                <select className="h-14 w-full rounded-xl border border-slate-300 px-5 text-slate-400 outline-none transition focus:border-[#0B74D8]">
                  <option>Select Product</option>

                  {products.map((product) => (
                    <option key={product}>{product}</option>
                  ))}
                </select>

                <input
                  type="text"
                  placeholder="Required Quantity"
                  className="h-14 w-full rounded-xl border border-slate-300 px-5 outline-none transition placeholder:text-slate-400 focus:border-[#0B74D8]"
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2 md:gap-6">
                <input
                  type="text"
                  placeholder="Country"
                  className="h-14 w-full rounded-xl border border-slate-300 px-5 outline-none transition placeholder:text-slate-400 focus:border-[#0B74D8]"
                />

                <input
                  type="text"
                  placeholder="Preferred Delivery Time"
                  className="h-14 w-full rounded-xl border border-slate-300 px-5 outline-none transition placeholder:text-slate-400 focus:border-[#0B74D8]"
                />
              </div>

              {/* File Upload */}

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center transition hover:border-[#0B74D8] hover:bg-[#F5FAFF] sm:p-8 lg:p-10">
                <Upload
                  size={42}
                  className="text-[#0B74D8]"
                />

                <h3 className="mt-4 text-lg font-semibold text-slate-900 sm:text-xl">
                  Upload Product Specification
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  PDF, DOC, DOCX, XLS, PNG or JPG
                  <br className="sm:hidden" />
                  <span className="hidden sm:inline"> </span>
                  (Max 10MB)
                </p>

                <input
                  type="file"
                  className="hidden"
                />
              </label>

              {/* Message */}

              <textarea
                rows={6}
                placeholder="Additional Requirements..."
                className="min-h-[160px] w-full rounded-xl border border-slate-300 p-5 outline-none transition placeholder:text-slate-400 focus:border-[#0B74D8]"
              />

              {/* Submit */}

              <div className="text-center">
                <Button className="flex w-full items-center justify-center gap-2 px-8 sm:inline-flex sm:w-auto sm:px-10">
                  <Send size={18} />
                  Submit Inquiry
                </Button>
              </div>
            </form>
          </div>
        </Container>
      </section>

      {/* Bottom CTA */}
    </main>
  );
}