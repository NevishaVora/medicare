import Hero from "@/components/home/Hero";
import TrustedBrands from "@/components/home/TrustedBrands";
import About from "@/components/home/About";
import Categories from "@/components/home/Categories";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import WhyChoose from "@/components/home/WhyChoose";
import Manufacturing from "@/components/home/Manufacturing";
import Certifications from "@/components/home/Certifications";
import CTA from "@/components/home/CTA";
import FAQ from "@/components/home/FAQ";

export default function HomePage() {
  return (
    <>
      <Hero />

      <TrustedBrands />

      <About />

      <Categories />

      <FeaturedProducts />

      <WhyChoose />

      <Manufacturing />

      {/* <Certifications />

      <CTA />

      <FAQ /> */}
    </>
  );
}