import {Layout} from "@/components/Layout";
import {GlassCard} from "@/components/ui/GlassCard";
import {SectionWrapper} from "@/components/ui/SectionWrapper";
import {createFileRoute} from "@tanstack/react-router";

export const Route = createFileRoute("/services")({
  component: Services,
});

function Services() {
  return (
    <Layout>
      <SectionWrapper>
        <GlassCard>
          <div className="p-12 text-center">
            <h1 className="text-4xl font-bold text-brand-navy">Услуги</h1>
            <p className="mt-4 text-border-dark">Страница в разработке...</p>
          </div>
        </GlassCard>
      </SectionWrapper>
    </Layout>
  );
}
