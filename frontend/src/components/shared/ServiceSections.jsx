import { Reveal } from "@/components/shared/Reveal";
import { Pipeline } from "@/components/shared/Pipeline";
import { ShieldCheck } from "lucide-react";

// Renders a list of service sections (Managed Security, GRC, Assessment, etc.)
export function ServiceSections({ sections }) {
  return (
    <div className="space-y-24">
      {sections.map((section, idx) => (
        <section key={section.id} id={section.id} className="scroll-mt-28">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-sm text-electric">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
                  {section.title}
                </h2>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-4 text-lg font-medium text-cyan">{section.lead}</p>
            </Reveal>
            {section.body && (
              <Reveal delay={0.1}>
                <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-300">
                  {section.body}
                </p>
              </Reveal>
            )}
            {section.pipeline && (
              <div className="mt-8">
                <Pipeline steps={section.pipeline} testid={`pipeline-${section.id}`} />
              </div>
            )}
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {section.items.map((item, i) => (
                <Reveal key={item.t} delay={i * 0.05}>
                  <div
                    data-testid={`service-item-${section.id}-${i}`}
                    className="hover-lift group h-full rounded-xl border border-white/10 bg-charcoal/60 p-6 backdrop-blur-xl"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-electric/40 bg-electric/10 text-cyan">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-white">{item.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-400">{item.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
