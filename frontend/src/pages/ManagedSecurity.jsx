import { ServicePage } from "@/pages/ServicePage";
import { MANAGED } from "@/data/content";

export default function ManagedSecurity() {
  return (
    <ServicePage
      kicker="Managed Security"
      data={MANAGED}
      testid="managed-security"
      cta={{
        title: "Enterprise-level security operations — without building it yourself.",
        subtitle: "Talk to our SOC team about integrating into your environment, tools, and escalation processes.",
        primaryLabel: "Talk to Managed Security",
      }}
    />
  );
}
