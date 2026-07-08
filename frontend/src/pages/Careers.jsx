import { useState } from "react";
import { Check, Upload, Briefcase } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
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
import { CAREERS } from "@/data/content";

export default function Careers() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", role: CAREERS.roles[0].title, cover_letter: "" });
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target?.value ?? e });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (resume) fd.append("resume", resume);
      const res = await api.post("/careers/apply", fd, { headers: { "Content-Type": "multipart/form-data" } });
      toast.success(res.data.message);
      setForm({ name: "", email: "", phone: "", role: CAREERS.roles[0].title, cover_letter: "" });
      setResume(null);
      e.target.reset();
    } catch (err) {
      toast.error(formatError(err.response?.data?.detail) || "Application failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHero kicker="Careers" title={CAREERS.intro.title} subtitle={CAREERS.intro.subtitle} testid="careers-hero" />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading kicker="Why Work at Tevel" title="What You Get Here" />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {CAREERS.why.map((w, i) => (
              <Reveal key={i} delay={(i % 2) * 0.05}>
                <div className="flex gap-3 rounded-lg border border-white/10 bg-charcoal/50 p-4">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                  <span className="text-sm text-gray-300">{w}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-8">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading kicker="Open Roles" title="Current Openings" subtitle="All Chennai-based unless otherwise stated. Apply below or email hr@tevelcyber.com." />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {CAREERS.roles.map((r, i) => (
              <Reveal key={r.title} delay={(i % 2) * 0.05}>
                <div className="hover-lift h-full rounded-xl border border-white/10 bg-charcoal/60 p-6 backdrop-blur-xl">
                  <Briefcase className="h-5 w-5 text-cyan" />
                  <h3 className="mt-3 font-heading text-lg font-semibold text-white">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">{r.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading kicker="Apply Now" title="Send Us Your Application" center />
          <Reveal>
            <form onSubmit={submit} data-testid="careers-form" className="mt-10 rounded-2xl border border-white/10 bg-charcoal/60 p-8 backdrop-blur-xl">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <Label className="text-gray-300">Full Name *</Label>
                  <Input data-testid="career-name" required value={form.name} onChange={set("name")} className="mt-1.5 border-white/15 bg-navy/60 text-white" />
                </div>
                <div>
                  <Label className="text-gray-300">Email *</Label>
                  <Input data-testid="career-email" type="email" required value={form.email} onChange={set("email")} className="mt-1.5 border-white/15 bg-navy/60 text-white" />
                </div>
                <div>
                  <Label className="text-gray-300">Phone</Label>
                  <Input data-testid="career-phone" value={form.phone} onChange={set("phone")} className="mt-1.5 border-white/15 bg-navy/60 text-white" />
                </div>
                <div>
                  <Label className="text-gray-300">Applying for *</Label>
                  <Select value={form.role} onValueChange={set("role")}>
                    <SelectTrigger data-testid="career-role" className="mt-1.5 border-white/15 bg-navy/60 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-white/15 bg-navy text-white">
                      {CAREERS.roles.map((r) => (
                        <SelectItem key={r.title} value={r.title} className="focus:bg-white/10 focus:text-cyan">{r.title}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="mt-5">
                <Label className="text-gray-300">Cover Note</Label>
                <Textarea data-testid="career-cover" value={form.cover_letter} onChange={set("cover_letter")} rows={4} className="mt-1.5 border-white/15 bg-navy/60 text-white" placeholder="Tell us about your experience and certifications." />
              </div>
              <div className="mt-5">
                <Label className="text-gray-300">Resume / CV (PDF, DOC — max 8MB)</Label>
                <label className="mt-1.5 flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-white/20 bg-navy/60 p-4 text-sm text-gray-400 hover:border-cyan">
                  <Upload className="h-5 w-5 text-cyan" />
                  <span data-testid="career-resume-label">{resume ? resume.name : "Click to upload your resume"}</span>
                  <input
                    data-testid="career-resume-input"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) => setResume(e.target.files?.[0] || null)}
                  />
                </label>
              </div>
              <Button type="submit" disabled={loading} data-testid="career-submit" className="mt-6 h-12 w-full rounded-full bg-electric font-semibold text-white hover:bg-cyan hover:text-navy">
                {loading ? "Submitting..." : "Submit Application"}
              </Button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
