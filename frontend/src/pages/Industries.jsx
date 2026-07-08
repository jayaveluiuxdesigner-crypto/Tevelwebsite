import { AlertTriangle, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { CTASection } from "@/components/shared/CTASection";
import { INDUSTRIES } from "@/data/content";

export default function Industries() {
  return (
    <>
      <PageHero kicker="Industries We Serve" title={INDUSTRIES.intro.title} subtitle={INDUSTRIES.intro.subtitle} testid="industries-hero" />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-5 md:grid-cols-2">
            {INDUSTRIES.items.map((ind, i) => (
              <Reveal key={ind.name} delay={(i % 2) * 0.05}>
                <div
                  data-testid={`industry-card-${i}`}
                  className="hover-lift h-full rounded-xl border border-white/10 bg-charcoal/60 p-7 backdrop-blur-xl"
                >
                  <h3 className="font-heading text-xl font-semibold text-white">{ind.name}</h3>
                  <div className="mt-5 space-y-4">
                    <div>
                      <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-red-400">
                        <AlertTriangle className="h-3.5 w-3.5" /> Key Risks
                      </div>
                      <p className="text-sm leading-relaxed text-gray-400">{ind.risks}</p>
                    </div>
                    <div>
                      <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-cyan">
                        <ShieldCheck className="h-3.5 w-3.5" /> How Tevel Helps
                      </div>
                      <p className="text-sm leading-relaxed text-gray-300">{ind.help}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Every sector has unique cyber risks. We know yours."
        subtitle="Talk to a practitioner who understands your regulatory obligations and threat landscape."
        primaryLabel="Discuss Your Sector"
        testid="industries-cta"
      />
    </>
  );
}
