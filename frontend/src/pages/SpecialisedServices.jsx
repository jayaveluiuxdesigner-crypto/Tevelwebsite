import { ServicePage } from "@/pages/ServicePage";
import { SPECIALISED } from "@/data/content";

export default function SpecialisedServices() {
  return (
    <ServicePage
      kicker="Specialised Services"
      data={SPECIALISED}
      testid="specialised-services"
      cta={{
        title: "Facing a situation that demands more than standard security?",
        subtitle: "Our practitioners build engagements around your situation. Reach out for a confidential conversation.",
        primaryLabel: "Engage Our Specialists",
      }}
    />
  );
}
