import { GraduationCap, Award, Check, BookOpen } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SubNav } from "@/components/shared/SubNav";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CTASection } from "@/components/shared/CTASection";
import { CERTIFICATIONS } from "@/data/content";

function ProgrammeBlock({ id, icon: Icon, name, tagline, description, tracks }) {
  return (
    <section id={id} className="scroll-mt-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-electric/40 bg-electric/10 text-cyan">
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-heading text-3xl font-bold text-white">{name}</h2>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">{tagline}</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-gray-300">{description}</p>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {tracks.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <div className="hover-lift h-full rounded-xl border border-white/10 bg-charcoal/60 p-6 backdrop-blur-xl">
                <h3 className="font-heading text-lg font-semibold text-cyan">{t.name}</h3>
                <p className="mt-1 text-xs text-gray-400">{t.full}</p>
                <p className="mt-4 text-sm leading-relaxed text-gray-300">{t.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Certifications() {
  const c = CERTIFICATIONS;
  const subItems = [
    { id: "craft", label: "CRAFT Series" },
    { id: "cyber-medallion", label: "Cyber Medallion" },
    { id: "training", label: "Training" },
    { id: "faculty", label: "Faculty" },
  ];

  return (
    <>
      <PageHero kicker="Certifications & Training" title={c.intro.title} subtitle={c.intro.subtitle} testid="certifications-hero" />

      <div className="mx-auto max-w-6xl px-6">
        <SubNav items={subItems} testid="certifications-subnav" />
      </div>

      <div className="space-y-24 py-14">
        <ProgrammeBlock id="craft" icon={Award} {...c.craft} />
        <ProgrammeBlock id="cyber-medallion" icon={GraduationCap} {...c.medallion} />

        <section id="training" className="scroll-mt-32">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading kicker="Training Programmes" title={c.training.title} subtitle={c.training.subtitle} />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {c.training.tracks.map((t, i) => (
                <Reveal key={t.t} delay={i * 0.05}>
                  <div className="hover-lift h-full rounded-xl border border-white/10 bg-charcoal/60 p-6 backdrop-blur-xl">
                    <BookOpen className="h-5 w-5 text-cyan" />
                    <h3 className="mt-4 font-heading text-lg font-semibold text-white">{t.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-400">{t.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="faculty" className="scroll-mt-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <div className="rounded-2xl border border-white/10 bg-charcoal/60 p-10 backdrop-blur-xl">
                <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">Faculty</h2>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-gray-300">
                  Our instructors are not academics who study security — they are practitioners who
                  live it. They work on live engagements and bring real experience, current threat
                  intelligence, and hard-won insight into every session.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Active Practitioners", "OSCP · CEH · GPEN", "CyberBay Cyber Range", "Vaanaraa LMS"].map((b) => (
                    <span key={b} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300">
                      <Check className="h-3.5 w-3.5 text-cyan" /> {b}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </div>

      <CTASection
        title="Build the people who secure your organisation."
        subtitle="Enrol your team in CRAFT, Cyber Medallion, or a tailored corporate programme."
        primaryLabel="Enquire About Training"
        testid="certifications-cta"
      />
    </>
  );
}
