import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { TechStrip } from "@/components/TechStrip";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { CliSection } from "@/components/CliSection";
import { Playground } from "@/components/Playground";
import { UseCases } from "@/components/UseCases";
import { Pricing } from "@/components/pricing/Pricing";
import { FAQ } from "@/components/FAQ";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { SkipLink } from "@/components/landing/SkipLink";

const Index = () => (
  <div className="min-h-screen bg-background text-foreground">
    <SkipLink />
    <Navigation />
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <Hero />
      <TechStrip />
      <Features />
      <HowItWorks />
      <CliSection />
      <Playground />
      <UseCases />
      <Pricing />
      <FAQ />
      <FinalCta />
    </main>
    <Footer />
  </div>
);

export default Index;
