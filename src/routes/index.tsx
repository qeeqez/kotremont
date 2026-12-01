import {Layout} from "@/components/Layout";
import {ContactCTASection} from "@/components/sections/ContactCTASection";
import {FeaturesSection} from "@/components/sections/FeaturesSection";
import {HeroSection} from "@/components/sections/HeroSection";
import {PortfolioSection} from "@/components/sections/PortfolioSection";
import {ReviewsSection} from "@/components/sections/ReviewsSection";
import {ServicesSection} from "@/components/sections/ServicesSection";
import {businessStructuredData, homeSeo} from "@/lib/seo";
import {createFileRoute} from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    ...homeSeo,
    scripts: [{type: "application/ld+json", children: JSON.stringify(businessStructuredData)}],
  }),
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
