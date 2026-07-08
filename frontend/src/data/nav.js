// Primary + secondary navigation with mega-menu structure
export const PRIMARY_NAV = [
  { label: "Home", to: "/" },
  {
    label: "Our Products",
    to: "/products",
    columns: [
      {
        heading: "Platforms",
        items: [
          { label: "Vaanaraa — LMS", to: "/products#vaanaraa", desc: "Role-based cybersecurity learning" },
          { label: "CyberBay — Cyber Range", to: "/products#cyberbay", desc: "Cloud-powered simulation labs" },
          { label: "FortressQuotient", to: "/products#fortressquotient", desc: "Phishing simulation & awareness" },
        ],
      },
    ],
  },
  {
    label: "Managed Security",
    to: "/managed-security",
    columns: [
      {
        heading: "Operations",
        items: [
          { label: "SOC as a Service", to: "/managed-security#soc", desc: "24×7 human-led monitoring" },
          { label: "NOC as a Service", to: "/managed-security#noc", desc: "Network operations centre" },
          { label: "Dark Web Monitoring", to: "/managed-security#darkweb", desc: "Credential & IP leak detection" },
        ],
      },
      {
        heading: "Defence",
        items: [
          { label: "Secure Network Monitoring", to: "/managed-security#netmon", desc: "Traffic & anomaly analysis" },
          { label: "Brand Monitoring", to: "/managed-security#brand", desc: "Typosquat & impersonation" },
          { label: "Incident Response", to: "/managed-security#ir", desc: "Contain, investigate, recover" },
        ],
      },
    ],
  },
  {
    label: "Specialised Services",
    to: "/specialised-services",
    columns: [
      {
        heading: "High-stakes engagements",
        items: [
          { label: "Incident Handling", to: "/specialised-services#incident-handling", desc: "Coordinated response discipline" },
          { label: "Incident Response", to: "/specialised-services#incident-response", desc: "Technical containment" },
          { label: "Secure Product Development", to: "/specialised-services#secure-product-dev", desc: "Security built in" },
          { label: "Digital Forensics", to: "/specialised-services#forensics", desc: "Court-admissible analysis" },
        ],
      },
    ],
  },
  {
    label: "Certifications",
    to: "/certifications",
    columns: [
      {
        heading: "Programmes",
        items: [
          { label: "CRAFT Series", to: "/certifications#craft", desc: "CISP · CISE Technical · Management" },
          { label: "Cyber Medallion", to: "/certifications#cyber-medallion", desc: "Elite 400-hour programmes" },
          { label: "Training Programmes", to: "/certifications#training", desc: "Six structured tracks" },
        ],
      },
    ],
  },
  {
    label: "GRC",
    to: "/grc",
    columns: [
      {
        heading: "Governance, Risk & Compliance",
        items: [
          { label: "Virtual CISO", to: "/grc#vciso", desc: "Leadership without the hire" },
          { label: "Framework Implementation", to: "/grc#frameworks", desc: "ISO 27001 · SOC 2 · NIST" },
          { label: "Compliance Readiness", to: "/grc#compliance", desc: "GDPR · DPDP · RBI · SEBI" },
          { label: "Risk Advisory", to: "/grc#risk", desc: "ERM · TPRM · quantification" },
        ],
      },
    ],
  },
  {
    label: "Assessment Solutions",
    to: "/assessment-solutions",
    columns: [
      {
        heading: "Attack surface testing",
        items: [
          { label: "Application Security", to: "/assessment-solutions#appsec", desc: "Web · API · Mobile VAPT" },
          { label: "Infrastructure Security", to: "/assessment-solutions#infra", desc: "Network · AD · OT/ICS" },
          { label: "Offensive Security", to: "/assessment-solutions#offensive", desc: "Red team · Purple team" },
        ],
      },
    ],
  },
];

export const SECONDARY_NAV = [
  { label: "Industries", to: "/industries" },
  { label: "Success Story", to: "/success-story" },
  { label: "Research", to: "/research" },
  { label: "Careers", to: "/careers" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export const FOOTER = {
  company: "Tevel Cyber Corps Private Limited",
  incorporated: "November 2014",
  address:
    "GRR Business Centre, New No 36 / Old No 21, 3rd Floor, Vaidyaraman Street (Old Thanikachalam Road), Thyagarayanagar, Chennai - 600 017, Tamil Nadu, India",
  general: "contact@tevelcyber.com",
  hr: "hr@tevelcyber.com",
  website: "tevelcyber.com",
};

export const LOGO_WHITE =
  "https://customer-assets.emergentagent.com/job_threat-shield-98/artifacts/z6la25z6_Tevel-CCWhitewithTrademark.png";
