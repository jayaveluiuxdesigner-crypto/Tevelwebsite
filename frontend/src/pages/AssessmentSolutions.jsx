import { ServicePage } from "@/pages/ServicePage";
import { ASSESSMENT } from "@/data/content";

export default function AssessmentSolutions() {
  return (
    <ServicePage
      kicker="Assessment Solutions"
      data={ASSESSMENT}
      testid="assessment-solutions"
      cta={{
        title: "Discover your vulnerabilities before an attacker does.",
        subtitle: "Manual, methodology-driven assessments across your entire attack surface. Scope your engagement today.",
        primaryLabel: "Scope an Assessment",
      }}
    />
  );
}
