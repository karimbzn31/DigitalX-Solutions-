import { Hero } from "@/components/landing/Hero";
import { Stats } from "@/components/landing/Stats";
import { Features } from "@/components/landing/Features";
import { ModuleZero } from "@/components/landing/ModuleZero";
import { Modules } from "@/components/landing/Modules";
import { Testimonials } from "@/components/landing/Testimonials";
import { Founder } from "@/components/landing/Founder";
import { Pricing } from "@/components/landing/Pricing";
import { FAQ } from "@/components/landing/FAQ";
import { WhyUs } from "@/components/landing/WhyUs";
import { CTASection } from "@/components/landing/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Features />
      <ModuleZero />
      <Modules />
      <Testimonials />
      <Founder />
      <Pricing />
      <FAQ />
      <WhyUs />
      <CTASection />
    </>
  );
}
