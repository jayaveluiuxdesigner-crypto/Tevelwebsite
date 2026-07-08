import { useEffect, useState } from "react";
import { FileText, FlaskConical, Download } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CTASection } from "@/components/shared/CTASection";
import { RESEARCH_AREAS } from "@/data/content";
import api from "@/lib/api";

export default function Research() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/research").then((res) => setItems(res.data)).catch(() => setItems([]));
  }, []);

  return (
    <>
      <PageHero
        kicker="Research"
        title="Security Intelligence, Published. Research That Practitioners Can Use."
        subtitle="Findings from live engagements (anonymised), threat intelligence, and analysis of the Indian and global cybersecurity landscape — written by practitioners, not marketing."
        testid="research-hero"
      />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading kicker="Published Research & Reports" title="Reports From the Field" />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.05}>
                <div
                  data-testid={`research-card-${i}`}
                  className="hover-lift flex h-full flex-col rounded-xl border border-white/10 bg-charcoal/60 p-6 backdrop-blur-xl"
                >
                  <FileText className="h-6 w-6 text-cyan" />
                  <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.15em] text-cyan">{r.type}</div>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-white">{r.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400">{r.summary}</p>
                  <span className="mt-5 inline-flex items-center text-sm font-medium text-electric">
                    <Download className="mr-1.5 h-4 w-4" /> Request Report
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading kicker="Research Areas" title="Where Our Practitioners Focus" />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {RESEARCH_AREAS.map((area, i) => (
              <Reveal key={i} delay={(i % 2) * 0.05}>
                <div className="flex gap-4 rounded-xl border border-white/10 bg-charcoal/50 p-5">
                  <FlaskConical className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
                  <span className="text-sm leading-relaxed text-gray-300">{area}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want early access to our threat reports?"
        subtitle="Subscribe to the Tevel intelligence briefing and get research the moment it publishes."
        primaryLabel="Get in Touch"
        testid="research-cta"
      />
    </>
  );
}
