import { useState } from "react";
import { Mail, MapPin, Phone, Send, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import api, { formatError } from "@/lib/api";
import { FOOTER } from "@/data/nav";

const INTERESTS = [
  "Security Assessment (VAPT)",
  "Managed Security (SOC/NOC)",
  "Incident Response",
  "GRC & Compliance",
  "Certifications & Training",
  "Our Products (Vaanaraa / CyberBay / FortressQuotient)",
  "General Enquiry",
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", phone: "", interest: "Security Assessment (VAPT)", message: "" });
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target?.value ?? e });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/leads", form);
      toast.success(res.data.message);
      setForm({ name: "", email: "", company: "", phone: "", interest: "Security Assessment (VAPT)", message: "" });
    } catch (err) {
      toast.error(formatError(err.response?.data?.detail) || "Submission failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHero
        kicker="Get in Touch"
        title="Get Your Security Assessment."
        subtitle="Tell us where you stand and what keeps you up at night. A practitioner — not a sales rep — will respond within one business day."
        testid="contact-hero"
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Reveal>
              <form onSubmit={submit} data-testid="contact-form" className="rounded-2xl border border-white/10 bg-charcoal/60 p-8 backdrop-blur-xl">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <Label className="text-gray-300">Full Name *</Label>
                    <Input data-testid="contact-name" required value={form.name} onChange={set("name")} className="mt-1.5 border-white/15 bg-navy/60 text-white" placeholder="Jane Doe" />
                  </div>
                  <div>
                    <Label className="text-gray-300">Work Email *</Label>
                    <Input data-testid="contact-email" type="email" required value={form.email} onChange={set("email")} className="mt-1.5 border-white/15 bg-navy/60 text-white" placeholder="jane@company.com" />
                  </div>
                  <div>
                    <Label className="text-gray-300">Company</Label>
                    <Input data-testid="contact-company" value={form.company} onChange={set("company")} className="mt-1.5 border-white/15 bg-navy/60 text-white" placeholder="Company Ltd" />
                  </div>
                  <div>
                    <Label className="text-gray-300">Phone</Label>
                    <Input data-testid="contact-phone" value={form.phone} onChange={set("phone")} className="mt-1.5 border-white/15 bg-navy/60 text-white" placeholder="+91 ..." />
                  </div>
                </div>
                <div className="mt-5">
                  <Label className="text-gray-300">I&apos;m interested in</Label>
                  <Select value={form.interest} onValueChange={set("interest")}>
                    <SelectTrigger data-testid="contact-interest" className="mt-1.5 border-white/15 bg-navy/60 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-white/15 bg-navy text-white">
                      {INTERESTS.map((i) => (
                        <SelectItem key={i} value={i} className="focus:bg-white/10 focus:text-cyan">{i}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="mt-5">
                  <Label className="text-gray-300">How can we help? *</Label>
                  <Textarea data-testid="contact-message" required value={form.message} onChange={set("message")} rows={5} className="mt-1.5 border-white/15 bg-navy/60 text-white" placeholder="Briefly describe your environment, goals, or the challenge you're facing." />
                </div>
                <Button type="submit" disabled={loading} data-testid="contact-submit" className="mt-6 h-12 w-full rounded-full bg-electric font-semibold text-white hover:bg-cyan hover:text-navy">
                  {loading ? "Sending..." : "Request Assessment"}
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </Reveal>
          </div>

          <div className="lg:col-span-2">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-white/10 bg-charcoal/60 p-8 backdrop-blur-xl">
                <h3 className="font-heading text-xl font-semibold text-white">Contact Details</h3>
                <ul className="mt-6 space-y-5 text-sm text-gray-300">
                  <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cyan" /><span>{FOOTER.address}</span></li>
                  <li className="flex items-center gap-3"><Mail className="h-5 w-5 shrink-0 text-cyan" /><a href={`mailto:${FOOTER.general}`} className="hover:text-cyan">{FOOTER.general}</a></li>
                  <li className="flex items-center gap-3"><Phone className="h-5 w-5 shrink-0 text-cyan" /><span>Emergency Incident Hotline — 24×7</span></li>
                </ul>
                <div className="mt-8 border-t border-white/10 pt-6">
                  <div className="flex flex-wrap gap-2">
                    {["ISO 27001 Certified", "CERT-In Empanelled"].map((b) => (
                      <span key={b} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300">
                        <ShieldCheck className="h-3.5 w-3.5 text-cyan" /> {b}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
