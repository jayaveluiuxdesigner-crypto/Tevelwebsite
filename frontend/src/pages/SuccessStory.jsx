import { Quote, User } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SubNav } from "@/components/shared/SubNav";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CTASection } from "@/components/shared/CTASection";
import { SUCCESS } from "@/data/content";

export default function SuccessStory() {
  const subItems = [
    { id: "team", label: "Our Team" },
    { id: "timeline", label: "Timeline" },
    { id: "testimonials", label: "Testimonials" },
  ];

  return (
    <>
      <PageHero kicker="Success Story" title={SUCCESS.intro.title} subtitle={SUCCESS.intro.subtitle} testid="success-hero" />

      <div className="mx-auto max-w-6xl px-6">
        <SubNav items={subItems} testid="success-subnav" />
      </div>

      <div className="space-y-24 py-14">
        {/* TEAM */}
        <section id="team" className="scroll-mt-32">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading kicker="Our Team" title="Certified Professionals. Practical Experts. Passionate Defenders." />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {SUCCESS.team.map((m, i) => (
                <Reveal key={m.name} delay={i * 0.06}>
                  <div className="hover-lift h-full rounded-xl border border-white/10 bg-charcoal/60 p-7 backdrop-blur-xl">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-electric/40 bg-electric/10 text-cyan">
                      <User className="h-7 w-7" />
                    </div>
                    <h3 className="mt-5 font-heading text-xl font-semibold text-white">{m.name}</h3>
                    <p className="font-mono text-xs uppercase tracking-wide text-cyan">{m.role}</p>
                    <p className="mt-3 text-sm leading-relaxed text-gray-400">{m.bio}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section id="timeline" className="scroll-mt-32">
          <div className="mx-auto max-w-4xl px-6">
            <SectionHeading kicker="Company Timeline" title="From a Single Insight in 2014 to a Full-Spectrum Company." />
            <div className="mt-12 relative border-l border-white/15 pl-8">
              {SUCCESS.timeline.map((t, i) => (
                <Reveal key={t.year} delay={i * 0.04}>
                  <div className="relative mb-10">
                    <span className="absolute -left-[41px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan bg-navy shadow-[0_0_12px_rgba(0,212,255,0.5)]" />
                    <div className="font-mono text-sm font-semibold text-cyan">{t.year}</div>
                    <p className="mt-2 text-sm leading-relaxed text-gray-300">{t.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="scroll-mt-32">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading kicker="Testimonials" title="We Measure Our Success by Yours." />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {SUCCESS.testimonials.map((t, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <figure className="h-full rounded-xl border border-white/10 bg-charcoal/60 p-8 backdrop-blur-xl">
                    <Quote className="h-7 w-7 text-cyan" />
                    <blockquote className="mt-4 text-lg leading-relaxed text-gray-200">{t.quote}</blockquote>
                    <figcaption className="mt-6">
                      <div className="text-sm font-semibold text-white">{t.author}</div>
                      <div className="font-mono text-xs uppercase tracking-wide text-cyan">{t.tag}</div>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </div>

      <CTASection testid="success-cta" />
    </>
  );
}
