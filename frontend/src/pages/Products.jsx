import { Link } from "react-router-dom";
import { Check, ArrowRight, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/shared/PageHero";
import { SubNav } from "@/components/shared/SubNav";
import { Reveal } from "@/components/shared/Reveal";
import { CTASection } from "@/components/shared/CTASection";
import { PRODUCTS } from "@/data/content";

export default function Products() {
  const subItems = PRODUCTS.items.map((p) => ({ id: p.id, label: p.name }));

  return (
    <>
      <PageHero
        kicker="Our Products"
        title={PRODUCTS.intro.title}
        subtitle={PRODUCTS.intro.subtitle}
        testid="products-hero"
      />

      <div className="mx-auto max-w-6xl px-6">
        <SubNav items={subItems} testid="products-subnav" />
      </div>

      <div className="space-y-28 py-16">
        {PRODUCTS.items.map((p, idx) => (
          <section key={p.id} id={p.id} className="scroll-mt-32">
            <div className="mx-auto max-w-6xl px-6">
              <div className={`grid items-center gap-12 lg:grid-cols-2 ${idx % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <Reveal>
                  <div className="relative overflow-hidden rounded-2xl border border-white/10">
                    <img src={p.image} alt={p.name} className="h-72 w-full object-cover opacity-70" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
                    <div className="absolute bottom-6 left-6">
                      <div className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">{p.tag}</div>
                      <div className="mt-1 font-heading text-3xl font-bold text-white">{p.name}</div>
                    </div>
                  </div>
                </Reveal>

                <div>
                  <Reveal>
                    <h2 className="font-heading text-2xl font-bold text-cyan sm:text-3xl">{p.headline}</h2>
                  </Reveal>
                  <Reveal delay={0.05}>
                    <p className="mt-4 text-base leading-relaxed text-gray-300">{p.description}</p>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <Button
                      asChild
                      className="mt-6 rounded-full bg-electric font-semibold text-white hover:bg-cyan hover:text-navy"
                      data-testid={`product-cta-${p.id}`}
                    >
                      <Link to="/contact">
                        {p.cta} <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </Reveal>
                </div>
              </div>

              <div className="mt-12 grid gap-10 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-cyan">Key Features</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {p.features.map((f) => (
                      <Reveal key={f}>
                        <div className="flex gap-3 rounded-lg border border-white/10 bg-charcoal/50 p-4">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                          <span className="text-sm text-gray-300">{f}</span>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-cyan">Who It&apos;s For</h3>
                  <Reveal>
                    <div className="rounded-xl border border-electric/30 bg-electric/5 p-6">
                      <Users className="h-6 w-6 text-cyan" />
                      <p className="mt-4 text-sm leading-relaxed text-gray-300">{p.audience}</p>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <CTASection
        title="Want a walkthrough of the platforms?"
        subtitle="See Vaanaraa, CyberBay, and FortressQuotient in action. Book a live demo with our team."
        primaryLabel="Request a Demo"
        testid="products-cta"
      />
    </>
  );
}
