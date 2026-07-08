import { ServicePage } from "@/pages/ServicePage";
import { GRC } from "@/data/content";

export default function Grc() {
  return (
    <ServicePage
      kicker="Governance, Risk & Compliance"
      data={GRC}
      testid="grc"
      cta={{
        title: "Build a security posture that lasts.",
        subtitle: "From vCISO leadership to ISO 27001 certification — let's make your programme auditable and effective.",
        primaryLabel: "Talk to Our GRC Practice",
      }}
    />
  );
}
