import { Layout } from "@/components/Layout";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  component: Contact,
});

function Contact() {
  return (
    <Layout>
      <SectionWrapper>
        <GlassCard className="p-12 text-center">
            <h1 className="text-4xl font-bold text-kot-navy">Контакты</h1>
            <p className="mt-4 text-slate-600">Страница в разработке...</p>
        </GlassCard>
      </SectionWrapper>
    </Layout>
  );
}
