import { useParams } from "react-router-dom";
import { PageHero } from "@/components/shared/PageHero";

const CONTENT = {
  privacy: {
    title: "Privacy Policy",
    body: "Tevel Cyber Corps Private Limited is committed to protecting your personal data in line with the DPDP Act. We collect only the information necessary to respond to your enquiries and deliver our services. We do not sell your data. For any privacy request, contact contact@tevelcyber.com.",
  },
  terms: {
    title: "Terms & Conditions",
    body: "By using this website you agree to use it lawfully and not to attempt unauthorised access to any systems. All content is the property of Tevel Cyber Corps Private Limited. Services are governed by individual engagement agreements.",
  },
  cookie: {
    title: "Cookie Policy",
    body: "This website uses minimal cookies necessary for functionality. We do not use third-party advertising cookies. You can control cookies through your browser settings.",
  },
};

export default function Legal() {
  const { doc } = useParams();
  const c = CONTENT[doc] || CONTENT.privacy;
  return (
    <>
      <PageHero kicker="Legal" title={c.title} testid="legal-hero" />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-base leading-relaxed text-gray-300">{c.body}</p>
          <p className="mt-8 text-sm text-gray-500">© 2026 Tevel Cyber Corps Private Limited. All Rights Reserved.</p>
        </div>
      </section>
    </>
  );
}
