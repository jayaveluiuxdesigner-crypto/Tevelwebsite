import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, Globe, ShieldCheck } from "lucide-react";
import { PRIMARY_NAV, SECONDARY_NAV, FOOTER, LOGO_WHITE } from "@/data/nav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import api, { formatError } from "@/lib/api";

export function Footer() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const subscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      const res = await api.post("/newsletter", { email });
      toast.success(res.data.message);
      setEmail("");
    } catch (err) {
      toast.error(formatError(err.response?.data?.detail) || "Subscription failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer data-testid="site-footer" className="border-t border-white/10 bg-navy">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img src={LOGO_WHITE} alt="Tevel Cyber Corps" className="h-9 w-auto" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-gray-400">
              Full-spectrum cybersecurity. Research, products, and training — delivered by
              practitioners who live the work.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["ISO 27001 Certified", "CERT-In Empanelled"].map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-cyan" />
                  {b}
                </span>
              ))}
            </div>

            <form onSubmit={subscribe} className="mt-8 max-w-sm" data-testid="newsletter-form">
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan">
                Intelligence Briefing
              </p>
              <div className="flex gap-2">
                <Input
                  data-testid="newsletter-email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="border-white/15 bg-charcoal/60 text-white placeholder:text-gray-500"
                />
                <Button
                  type="submit"
                  disabled={loading}
                  data-testid="newsletter-submit-button"
                  className="rounded-md bg-electric font-semibold text-white hover:bg-cyan hover:text-navy"
                >
                  {loading ? "..." : "Subscribe"}
                </Button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-2">
            <h4 className="mb-4 font-heading text-sm font-semibold text-white">Solutions</h4>
            <ul className="space-y-2.5 text-sm">
              {PRIMARY_NAV.slice(1).map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-gray-400 transition-colors hover:text-cyan">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="mb-4 font-heading text-sm font-semibold text-white">Company</h4>
            <ul className="space-y-2.5 text-sm">
              {SECONDARY_NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-gray-400 transition-colors hover:text-cyan">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="mb-4 font-heading text-sm font-semibold text-white">Get in touch</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                <span>{FOOTER.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-cyan" />
                <a href={`mailto:${FOOTER.general}`} className="hover:text-cyan">
                  {FOOTER.general}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-cyan" />
                <a href={`mailto:${FOOTER.hr}`} className="hover:text-cyan">
                  {FOOTER.hr}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="h-4 w-4 shrink-0 text-cyan" />
                <span>{FOOTER.website}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-gray-500 md:flex-row md:items-center">
          <p>© 2026 {FOOTER.company}. All Rights Reserved. Incorporated {FOOTER.incorporated}.</p>
          <div className="flex gap-5">
            <Link to="/legal/privacy" className="hover:text-cyan">Privacy Policy</Link>
            <Link to="/legal/terms" className="hover:text-cyan">Terms & Conditions</Link>
            <Link to="/admin/login" className="hover:text-cyan" data-testid="footer-admin-link">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
