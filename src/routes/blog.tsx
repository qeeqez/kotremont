import {Layout} from "@/components/Layout";
import {GlassCard} from "@/components/ui/GlassCard";
import {SectionWrapper} from "@/components/ui/SectionWrapper";
import {createFileRoute} from "@tanstack/react-router";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [{name: "robots", content: "noindex, follow"}],
  }),
  component: Blog,
});

function Blog() {
  return (
    <Layout>
      <SectionWrapper>
        <GlassCard>
          <div className="p-12 text-center">
            <h1 className="text-4xl font-bold text-brand-navy">Блог</h1>
            <p className="mt-4 text-border-dark">Страница в разработке...</p>
          </div>
        </GlassCard>
      </SectionWrapper>
    </Layout>
  );
}
