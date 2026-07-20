import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";

import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import ScrollToTop from "@/components/layout/ScrollToTop";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: [
    "300",
    "400",
    "500",
    "600",
    "700",
    "800",
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Medical Products Showcase",
    template: "%s | Medical Products Showcase",
  },

  description:
    "Premium Medical Products Showcase Website with product catalogue, categories and inquiry system.",

  keywords: [
    "Medical",
    "Medicine",
    "Healthcare",
    "Pharmaceutical",
    "Medical Products",
    "Medicine Showcase",
    "Healthcare Products",
    "Medical Equipment",
  ],

  authors: [
    {
      name: "Medical Products Showcase",
    },
  ],

  creator: "Medical Products Showcase",

  applicationName: "Medical Products Showcase",

  icons: {
    icon: "/logo/favicon.ico",
    shortcut: "/logo/favicon.ico",
    apple: "/logo/apple-touch-icon.png",
  },

  openGraph: {
    title: "Medical Products Showcase",

    description:
      "Premium Medical Products Showcase Website.",

    url: "https://example.com",

    siteName: "Medical Products Showcase",

    images: [
      {
        url: "/Images/hero/hero-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Medical Products",
      },
    ],

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Medical Products Showcase",

    description:
      "Premium Medical Products Showcase Website.",

    images: ["/Images/hero/hero-banner.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`
          ${inter.variable}
          ${poppins.variable}
          bg-[#F7FBFF]
          text-slate-900
          antialiased
          overflow-x-hidden
        `}
      >
        <Navbar />

        <main className="min-h-screen">
          {children}
        </main>

        <Footer />

        <ScrollToTop />

        <WhatsAppButton />
      </body>
    </html>
  );
}