import { Reveal } from "@/components/shared/Reveal";
import { Overline } from "@/components/shared/SectionHeading";

// Standard interior page hero with grid background + radial glow.
export function PageHero({ kicker, title, subtitle, testid = "page-hero" }) {
  return (
    <section data-testid={testid} className="relative overflow-hidden border-b border-white/5">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute inset-0 radial-fade" />
      <div className="relative mx-auto max-w-6xl px-6 pt-36 pb-16 md:pt-44 md:pb-20">
        {kicker && (
          <Reveal>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-cyan/60" />
              <Overline>{kicker}</Overline>
            </div>
          </Reveal>
        )}
        <Reveal delay={0.05}>
          <h1 className="max-w-4xl font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            {title}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-gray-300">
              {subtitle}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
