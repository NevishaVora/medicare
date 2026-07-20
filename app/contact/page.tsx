import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";

export const metadata = {
  title: "Contact Us | Medical Products Showcase",
  description:
    "Contact our pharmaceutical experts for product inquiries, manufacturing services and business partnerships.",
};

const contactInfo = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 99999 99999",
    link: "tel:+91 99999 99999",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "iinfo@example.com",
    link: "mailto:info@example.com",
  },
  {
    icon: MapPin,
    title: "Visit Office",
    value: "Plot No. 25, GIDC Industrial Estate, Sachin, Surat, Gujarat 394230, India",
    link: "#",
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: "Mon - Sat : 9:00 AM - 6:00 PM",
    link: "#",
  },
];

export default function ContactPage() {
  return (
    <main className="pt-18 lg:pt-18">
      {/* Hero */}

      <section className="bg-gradient-to-r from-[#031B36] via-[#0B74D8] to-[#22A8FF] py-16 sm:py-20 lg:py-28 text-white">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur sm:px-5 sm:text-sm">
              Contact Us
            </span>

            <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:mt-8 lg:text-4xl">
              We'd Love To Hear From You
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg sm:leading-8 lg:mt-8">
              Get in touch with our pharmaceutical experts for product
              information, third-party manufacturing, export inquiries,
              or business partnerships.
            </p>
          </div>
        </Container>
      </section>

      {/* Contact */}

      <section className="bg-white py-12">
        <Container>
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-14">
            {/* Contact Cards */}

            <div className="space-y-5 sm:space-y-6">
              {contactInfo.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.title}
                    href={item.link}
                    className="flex items-start gap-4 rounded-3xl border border-[#0B74D8] bg-white p-5 shadow-sm transition hover:shadow-xl sm:gap-5 sm:p-6"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF6FF] text-[#0B74D8] sm:h-14 sm:w-14">
                      <Icon size={24} className="sm:h-[26px] sm:w-[26px]" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-slate-900">
                        {item.title}
                      </h3>

                      <p className="mt-2 break-words text-sm leading-6 text-slate-600 sm:text-base">
                        {item.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Contact Form */}

            <div className="rounded-3xl border border-[#0B74D8] bg-white p-6 shadow-sm sm:p-8 lg:col-span-2 lg:p-10">
              <SectionHeading
                badge="Send Message"
                title="Request a Quote"
                description="Fill out the form below and our team will contact you shortly."
              />

              <form className="mt-8 space-y-5 sm:space-y-6">
                <div className="grid gap-5 md:grid-cols-2 md:gap-6">
                  <input
                    type="text"
                    placeholder="Your Name"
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

                <input
                  type="text"
                  placeholder="Subject"
                  className="h-14 w-full rounded-xl border border-slate-300 px-5 outline-none transition placeholder:text-slate-400 focus:border-[#0B74D8]"
                />

                <textarea
                  rows={6}
                  placeholder="Write your message..."
                  className="min-h-[160px] w-full rounded-xl border border-slate-300 p-5 outline-none transition placeholder:text-slate-400 focus:border-[#0B74D8]"
                />

                <Button className="flex w-full items-center justify-center gap-2 sm:w-auto">
                  <Send size={18} />
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </Container>
      </section>

      {/* Map */}

      {/* CTA */}
    </main>
  );
}