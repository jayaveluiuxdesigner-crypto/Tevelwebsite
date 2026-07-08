import { PageHero } from "@/components/shared/PageHero";
import { SubNav } from "@/components/shared/SubNav";
import { Pipeline } from "@/components/shared/Pipeline";
import { ServiceSections } from "@/components/shared/ServiceSections";
import { CTASection } from "@/components/shared/CTASection";
import { Reveal } from "@/components/shared/Reveal";

// Generic template for Managed Security, Specialised, GRC, Assessment pages.
export function ServicePage({ kicker, data, cta, testid }) {
  const subItems = data.sections.map((s) => ({ id: s.id, label: s.title }));
  return (
    <>
      <PageHero kicker={kicker} title={data.intro.title} subtitle={data.intro.subtitle} testid={`${testid}-hero`} />

      {data.intro.pipeline && (
        <div className="mx-auto max-w-6xl px-6 pb-4">
          <Reveal>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-cyan">Our Methodology</p>
          </Reveal>
          <Pipeline steps={data.intro.pipeline} testid={`${testid}-pipeline`} />
        </div>
      )}

      <div className="mx-auto max-w-6xl px-6">
        <SubNav items={subItems} testid={`${testid}-subnav`} />
      </div>

      <div className="py-14">
        <ServiceSections sections={data.sections} />
      </div>

      <CTASection {...cta} testid={`${testid}-cta`} />
    </>
  );
}
