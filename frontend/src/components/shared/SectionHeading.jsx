import { Reveal } from "@/components/shared/Reveal";

export function Overline({ children, testid }) {
  return (
    <span
      data-testid={testid}
      className="inline-block font-mono text-xs uppercase tracking-[0.25em] text-cyan"
    >
      {children}
    </span>
  );
}

export function SectionHeading({ kicker, title, subtitle, center = false, kickerTestId }) {
  return (
    <div className={`${center ? "text-center mx-auto" : ""} max-w-3xl`}>
      {kicker && (
        <Reveal>
          <div className="mb-4 flex items-center gap-3" style={center ? { justifyContent: "center" } : {}}>
            <span className="h-px w-8 bg-cyan/60" />
            <Overline testid={kickerTestId}>{kicker}</Overline>
          </div>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-white">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.1}>
          <p className="mt-5 text-base leading-relaxed text-gray-300">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
