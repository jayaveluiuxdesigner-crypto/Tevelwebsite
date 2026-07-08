import { Link } from "react-router-dom";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection({
  title = "Ready to find out what an attacker sees?",
  subtitle = "Book a scoping conversation with our practitioners. No sales script — just a straight assessment of where you stand.",
  primaryLabel = "Get Your Security Assessment",
  primaryTo = "/contact",
  testid = "cta-section",
}) {
  return (
    <section data-testid={testid} className="relative py-24">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-charcoal/70 p-10 md:p-16 grid-bg">
            <div className="absolute inset-0 radial-fade" />
            <div className="relative">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white max-w-2xl">
                {title}
              </h2>
              <p className="mt-4 max-w-xl text-gray-300">{subtitle}</p>
              <div className="mt-8">
                <Button
                  asChild
                  data-testid="cta-primary-button"
                  className="h-12 rounded-full bg-electric px-7 text-white font-semibold shadow-[0_0_20px_rgba(15,117,188,0.4)] hover:bg-cyan hover:text-navy transition-all"
                >
                  <Link to={primaryTo}>
                    {primaryLabel}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
