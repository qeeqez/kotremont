import { Layout } from "@/components/Layout";
import { ContactCTASection } from "@/components/sections/ContactCTASection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { createFileRoute } from "@tanstack/react-router";


export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <Layout>
      <HeroSection />
      <FeaturesSection />
      <ServicesSection />
      <PortfolioSection />
      <ReviewsSection />
      <ContactCTASection />
    </Layout>
  );
}
