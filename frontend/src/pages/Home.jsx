import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Radar,
  Crosshair,
  GraduationCap,
  Scale,
  Layers,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading, Overline } from "@/components/shared/SectionHeading";
import { StatCounter } from "@/components/shared/StatCounter";
import { CTASection } from "@/components/shared/CTASection";
import { HOME, PRODUCTS, MEDIA, SUCCESS } from "@/data/content";

const PILLARS = [
  { icon: Radar, title: "Managed Security", desc: "24×7 SOC, NOC, dark web & brand monitoring — human analysts, not just rules.", to: "/managed-security" },
  { icon: Crosshair, title: "Assessment Solutions", desc: "Manual, practitioner-led VAPT across your entire attack surface.", to: "/assessment-solutions" },
  { icon: ShieldCheck, title: "Specialised Services", desc: "Incident response, forensics, and secure product development.", to: "/specialised-services" },
  { icon: Scale, title: "Governance, Risk & Compliance", desc: "vCISO, ISO 27001, DPDP, RBI & SEBI — auditable programmes that last.", to: "/grc" },
  { icon: GraduationCap, title: "Certifications & Training", desc: "CRAFT Series & Cyber Medallion — we build the people who secure you.", to: "/certifications" },
  { icon: Building2, title: "Industries", desc: "Domain knowledge across 14+ sectors and their specific threat actors.", to: "/industries" },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section data-testid="home-hero" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={MEDIA.hero} alt="" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/90 to-navy" />
          <div className="absolute inset-0 grid-bg opacity-40" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pt-40 pb-24 md:pt-52 md:pb-32">
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-cyan/60" />
              <Overline testid="hero-kicker">{HOME.hero.kicker}</Overline>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="max-w-4xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              You Have Reached the{" "}
              <span className="text-cyan text-glow">Cybersecurity Research, Product & Solutions</span>{" "}
              Company.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg">
              {HOME.hero.subtitle}
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button
                asChild
                data-testid="hero-primary-cta"
                className="h-12 rounded-full bg-electric px-7 font-semibold text-white shadow-[0_0_22px_rgba(15,117,188,0.45)] hover:bg-cyan hover:text-navy transition-all"
              >
                <Link to="/contact">
                  {HOME.hero.primaryCta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                data-testid="hero-secondary-cta"
                className="h-12 rounded-full border-white/20 bg-transparent px-7 font-semibold text-white hover:border-cyan hover:text-cyan"
              >
                <Link to="/products">{HOME.hero.secondaryCta}</Link>
              </Button>
            </div>
          </Reveal>

          {/* Trust strip */}
          <Reveal delay={0.24}>
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6">
              {HOME.hero.trust.map((t) => (
                <div key={t} className="flex items-center gap-2 text-sm text-gray-300">
                  <ShieldCheck className="h-4 w-4 text-cyan" />
                  {t}
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Stats */}
        <div className="relative border-y border-white/10 bg-charcoal/40 backdrop-blur">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
            {HOME.stats.map((s) => (
              <StatCounter key={s.label} {...s} testid={`stat-${s.label.toLowerCase().replace(/\s+/g, "-")}`} />
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-24" data-testid="home-products">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            kicker="Our Products"
            title={PRODUCTS.intro.title}
            subtitle={PRODUCTS.intro.subtitle}
            kickerTestId="home-products-kicker"
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {PRODUCTS.items.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08}>
                <Link
                  to={`/products#${p.id}`}
                  data-testid={`home-product-${p.id}`}
                  className="hover-lift group block h-full overflow-hidden rounded-2xl border border-white/10 bg-charcoal/60 backdrop-blur-xl"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img src={p.image} alt={p.name} className="h-full w-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">{p.tag}</div>
                    <h3 className="mt-2 font-heading text-2xl font-bold text-white">{p.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-400">{p.headline}</p>
                    <span className="mt-5 inline-flex items-center text-sm font-semibold text-cyan">
                      {p.cta} <ArrowRight className="ml-1.5 h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PILLARS / SERVICES */}
      <section className="py-24" data-testid="home-services">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            kicker="Full-Spectrum Capability"
            title="We Test, Protect, Monitor, and Guide — End to End."
            subtitle="Enterprise-level security operations, offensive testing, and governance — under one proven team."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <Link
                  to={p.to}
                  data-testid={`home-pillar-${i}`}
                  className="hover-lift group flex h-full flex-col rounded-xl border border-white/10 bg-charcoal/50 p-7 backdrop-blur-xl"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-electric/40 bg-electric/10 text-cyan">
                    <p.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-400">{p.desc}</p>
                  <span className="mt-5 inline-flex items-center text-sm font-medium text-electric group-hover:text-cyan">
                    Learn more <ArrowRight className="ml-1.5 h-4 w-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24" data-testid="home-testimonials">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading kicker="Success Story" title="We Measure Our Success by Yours." center />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {SUCCESS.testimonials.map((t, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <figure className="h-full rounded-xl border border-white/10 bg-charcoal/50 p-8 backdrop-blur-xl">
                  <Layers className="h-6 w-6 text-cyan" />
                  <blockquote className="mt-5 text-lg leading-relaxed text-gray-200">&ldquo;{t.quote}&rdquo;</blockquote>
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

      <CTASection testid="home-cta" />
    </>
  );
}
