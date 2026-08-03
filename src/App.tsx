import { MotionConfig } from "framer-motion";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Hero } from "@/components/sections/Hero";
import { LogoBar } from "@/components/sections/LogoBar";
import { Features } from "@/components/sections/Features";
import { Showcase } from "@/components/sections/Showcase";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

/**
 * KEYSTONE — premium landing page.
 * Section order is the full default skeleton from the brief:
 * Nav → Hero → Social proof → Features → Showcase → How it works →
 * Stats → Testimonials → Pricing → FAQ → Final CTA → Footer.
 */
export default function App() {
  useSmoothScroll();

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <LogoBar />
        <Features />
        <Showcase />
        <HowItWorks />
        <Stats />
        <Testimonials />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </MotionConfig>
  );
}
