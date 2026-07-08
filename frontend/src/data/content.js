// ---------------------------------------------------------------------------
// Tevel Cyber Corps — structured site content (from Website Content Blueprint v3.0)
// ---------------------------------------------------------------------------

export const MEDIA = {
  hero: "https://images.pexels.com/photos/37730211/pexels-photo-37730211.jpeg",
  heroAlt: "https://images.pexels.com/photos/6963944/pexels-photo-6963944.jpeg",
  professionals: [
    "https://images.pexels.com/photos/1181320/pexels-photo-1181320.jpeg",
    "https://images.pexels.com/photos/5483147/pexels-photo-5483147.jpeg",
  ],
  abstract: "https://images.pexels.com/photos/17194838/pexels-photo-17194838.jpeg",
  threat: "https://images.pexels.com/photos/2036656/pexels-photo-2036656.jpeg",
};

export const HOME = {
  hero: {
    kicker: "Full-Spectrum Cybersecurity · Research · Products · Training",
    title: "You Have Reached the Cybersecurity Research, Product & Solutions Company.",
    subtitle:
      "Tevel Cyber Corps delivers full-spectrum cybersecurity for organisations that cannot afford to be the next breach headline. We test, protect, monitor, and guide — end to end.",
    trust: ["ISO 27001 Certified", "CERT-In Empanelled", "Trusted by 50+ Organisations"],
    primaryCta: "Get Your Security Assessment",
    secondaryCta: "Explore Our Products",
  },
  stats: [
    { value: "50", suffix: "+", label: "Clients Protected" },
    { value: "14", suffix: "+", label: "Industries Served" },
    { value: "500", suffix: "+", label: "Engagements Delivered" },
    { value: "10", suffix: "+", label: "Years of Expertise" },
  ],
};

export const PRODUCTS = {
  intro: {
    title: "Security Platforms Built by Practitioners, for Practitioners",
    subtitle:
      "Not third-party tools rebranded. Platforms we built because the market didn't have what we needed.",
  },
  items: [
    {
      id: "vaanaraa",
      name: "Vaanaraa",
      tag: "Learning Management System",
      headline: "Learn Security. Build Expertise. Prove It.",
      description:
        "Vaanaraa is a purpose-built LMS for cybersecurity education — delivering structured, role-based training across your entire organisation. From developers and IT teams to executives and non-technical staff, every learner gets a personalised, trackable learning path.",
      features: [
        "Custom branding — your logo across the entire platform",
        "Role-based learning paths: Developer, SOC Analyst, IT Admin, Executive, General Staff",
        "Multi-cohort support — run multiple batches under one course",
        "Granular content library — handbooks, presentations, videos, knowledge base",
        "Assessment engine with configurable pass marks, attempt control, deadlines",
        "Live session scheduling with Zoom, Teams, and Google Meet integration",
        "Reports & analytics with drill-down to individual learner",
        "Role-based access control: Client Admin · Support · Trainer · Learner",
      ],
      audience:
        "Enterprises building security awareness programmes. Training institutes. Security teams upskilling on new domains.",
      cta: "Explore Vaanaraa",
      image: "https://images.pexels.com/photos/5483147/pexels-photo-5483147.jpeg",
    },
    {
      id: "cyberbay",
      name: "CyberBay",
      tag: "Cloud-Powered Simulation Platform",
      headline: "Train in the Trenches. Not in Theory.",
      description:
        "CyberBay is an enterprise-grade cyber learning and lab platform combining structured course delivery, a curated content library, cloud-based hands-on lab environments, real-world incident simulations, and a confidence-based assessment engine — all in one platform.",
      features: [
        "Course module with user mapping and progress tracking",
        "Centralised content library — handbooks, presentations, config docs",
        "Bay (Lab) — cloud-based virtual machine environments in the browser",
        "Multiple VMs per lab: attacker, target, monitoring — Kali, Ubuntu, Windows, Parrot",
        "Incident Catalogue — storyboard-driven real-world scenario learning",
        "Custom Incident Builder — build incidents tailored to your environment",
        "Dual-Scoring Assessment Engine — Original Score + Confidence Score",
        "Confidence Box per question — eliminating guessing",
      ],
      audience:
        "Security professionals (red and blue team). Students and certification candidates. Corporate security teams running drills and hiring assessments.",
      cta: "Explore CyberBay",
      image: "https://images.pexels.com/photos/17194838/pexels-photo-17194838.jpeg",
    },
    {
      id: "fortressquotient",
      name: "FortressQuotient",
      tag: "Phishing Simulation & Awareness",
      headline: "Measure Human Risk. Build a Security Culture. Watch It Improve.",
      description:
        "FortressQuotient measures, tracks, and systematically reduces the human risk factor — the most common entry point for attackers. It calculates a Fortress Quotient Score and automatically delivers targeted training to employees who need it most.",
      features: [
        "Multi-organisation management — run simulations for multiple clients",
        "Phishing campaign builder — email, spear-phishing, smishing, vishing",
        "Real-time campaign monitoring — open rates, click rates, submissions live",
        "Fortress Quotient Score — organisation-wide human risk score over time",
        "Auto-training triggers — employees who click get immediate training",
        "Department & role-level risk reporting with employee drill-down",
        "AI Behavioural Analytics — recommends effective templates per department",
        "SPF, DKIM, DMARC sending profile configuration · CSV & PDF export",
      ],
      audience:
        "CISOs and security managers running awareness programmes. HR and L&D teams. Compliance teams tracking mandatory training completion.",
      cta: "Start a Campaign",
      image: "https://images.pexels.com/photos/2036656/pexels-photo-2036656.jpeg",
    },
  ],
};

export const MANAGED = {
  intro: {
    title: "Security Is Not a One-Time Project. It Is a Continuous Operation.",
    subtitle:
      "Building world-class security operations takes years and significant investment. Our managed services give you enterprise-level protection — without the cost and complexity of building it yourself.",
    pipeline: ["Log Ingestion", "Normalisation", "Correlation", "Alert Triage", "Investigation", "Response", "Reporting"],
  },
  sections: [
    {
      id: "soc",
      title: "SOC as a Service",
      lead: "Your 24×7 Security Operations Centre — staffed by experienced analysts, available round the clock.",
      body: "We monitor, detect, investigate, and respond — so your team can focus on your business. Not an automated rule engine. Human analysts reviewing every alert, every time.",
      items: [
        { t: "24/7 Security Monitoring", d: "Round-the-clock monitoring of endpoints, network, cloud, and applications. Every alert triaged by a human analyst." },
        { t: "SIEM Management", d: "Deployment, configuration, tuning, and management of your SIEM — Splunk, Microsoft Sentinel, IBM QRadar." },
        { t: "Log Correlation & Analysis", d: "Collecting, normalising, and correlating logs — connecting the dots automated tools miss." },
        { t: "Threat Hunting", d: "Proactive search for hidden threats using behavioural analysis, anomaly detection, and threat intelligence." },
      ],
    },
    {
      id: "noc",
      title: "NOC as a Service",
      lead: "Network Operations Centre — Always Watching. Always Available.",
      body: "24×7 monitoring of your network infrastructure — routers, switches, firewalls, WAN links, and cloud connectivity. We detect outages and anomalies before they impact your business.",
      items: [
        { t: "Infrastructure Monitoring", d: "Continuous monitoring of network devices, links, and performance metrics with SLA-aligned thresholds." },
        { t: "Availability & Performance Reporting", d: "Daily, weekly, monthly availability reports — SLA adherence and downtime root cause analysis." },
        { t: "Change & Configuration Management", d: "Tracking and auditing network configuration changes with rollback support." },
        { t: "Escalation & Runbook Management", d: "Defined escalation procedures coordinated with your internal IT and vendor teams." },
      ],
    },
    {
      id: "darkweb",
      title: "Dark Web Monitoring",
      lead: "What's Being Traded About Your Organisation Right Now?",
      body: "Our dark web monitoring covers paste sites, criminal forums, underground marketplaces, and closed Telegram channels — often long before your security team knows a breach occurred.",
      items: [
        { t: "Credential Leak Detection", d: "Monitoring for your email domains, employee credentials, and customer data across breach databases." },
        { t: "Intellectual Property Monitoring", d: "Scanning for leaked source code, product documentation, or financial records." },
        { t: "Threat Actor Profiling", d: "Identifying discussions, targeting plans, or active campaigns directed at your organisation." },
        { t: "Actionable Alerting", d: "Real-time alerts with context — what was found, where, and exactly what to do." },
      ],
    },
    {
      id: "netmon",
      title: "Secure Network Monitoring",
      lead: "Deep Visibility Across Your Network — Inside and Out.",
      body: "Security-focused analysis of network traffic — identifying anomalous behaviour, lateral movement, command-and-control communications, and data exfiltration in real time.",
      items: [
        { t: "Network Traffic Analysis (NTA)", d: "Continuous inspection of east-west and north-south traffic — identifying suspicious flows and protocol anomalies." },
        { t: "IDS/IPS Management", d: "Deployment and tuning of intrusion detection and prevention systems — reducing false positives." },
        { t: "DNS & Web Proxy Monitoring", d: "Detecting malware callbacks, typosquatting, and domain generation algorithm (DGA) activity." },
        { t: "Baseline & Anomaly Detection", d: "Establishing normal behaviour baselines and alerting on statistically significant deviations." },
      ],
    },
    {
      id: "brand",
      title: "Brand Monitoring",
      lead: "Protect What You've Built. Your Reputation Is Part of Your Attack Surface.",
      body: "Attackers create lookalike domains, fake social media profiles, and fraudulent mobile apps to target your customers. We monitor your brand across the internet and act fast.",
      items: [
        { t: "Typosquatting & Lookalike Domains", d: "Monitoring newly registered domains that imitate your brand — catching phishing infrastructure early." },
        { t: "Social Media Brand Monitoring", d: "Detecting impersonation accounts across LinkedIn, X, Instagram, Facebook, and YouTube." },
        { t: "Mobile App Store Monitoring", d: "Scanning app stores for unauthorised applications impersonating your brand." },
        { t: "Takedown Assistance", d: "End-to-end support for reporting and taking down fraudulent domains, accounts, and apps." },
      ],
    },
    {
      id: "ir",
      title: "Incident Response",
      lead: "When a Breach Happens, Every Minute of Delay Means More Damage.",
      body: "Our incident response team deploys within hours. We contain, investigate, remediate, and recover — and document everything so it never happens the same way again.",
      items: [
        { t: "Emergency Incident Response", d: "On-demand response to ransomware, data breaches, account compromises, insider threats, DDoS." },
        { t: "IR Retainer Program", d: "Pre-contracted priority access with SLA-guaranteed response times and bi-annual tabletop exercises." },
        { t: "Digital Forensics", d: "Forensic analysis establishing exactly what happened, how the attacker got in, and what they accessed." },
        { t: "Ransomware Response", d: "Containment, decryption feasibility, backup recovery, business continuity, and regulatory notification." },
      ],
    },
  ],
};

export const SPECIALISED = {
  intro: {
    title: "When the Situation Demands More Than Standard Security — We're Ready.",
    subtitle:
      "High-stakes, practitioner-led services for specific security challenges that require dedicated expertise, defined methodologies, and experienced hands. These are engagements built around your situation.",
  },
  sections: [
    {
      id: "incident-handling",
      title: "Incident Handling",
      lead: "Structure and Discipline in the Moment That Matters Most.",
      body: "Incident handling ensures that every action is coordinated, documented, communicated, and completed in the right order — at the right time.",
      items: [
        { t: "Incident Classification & Triage", d: "Rapid assessment — classification by severity, category, and impact to determine the response path." },
        { t: "Stakeholder Communication", d: "Structured communication to executives, regulators, customers, and law enforcement throughout the lifecycle." },
        { t: "Evidence Preservation & Chain of Custody", d: "Evidence collected and documented to legal standards for potential proceedings." },
        { t: "Regulatory Notification Support", d: "Guidance for mandatory breach notifications — DPDP Act, CERT-In, RBI, SEBI, GDPR." },
        { t: "Post-Incident Reporting", d: "Comprehensive reports covering timeline, root cause, impact, actions, and lessons learned." },
      ],
    },
    {
      id: "incident-response",
      title: "Incident Response",
      lead: "Technical Experts. Deployed Fast. Containment First.",
      body: "Hands-on technical response to active security incidents. We contain the threat, preserve evidence, eradicate the attacker, and restore normal operations.",
      items: [
        { t: "Rapid Deployment", d: "On-site or remote deployment within hours of engagement." },
        { t: "Threat Containment", d: "Immediate isolation of affected systems, accounts, and network segments." },
        { t: "Malware Analysis & Reverse Engineering", d: "Identifying capabilities, persistence mechanisms, and indicators of compromise." },
        { t: "Active Threat Hunting During IR", d: "Hunting for additional attacker footholds that automated tools would not surface." },
        { t: "Victim Notification Support", d: "Support for identifying affected individuals and drafting notification communications." },
      ],
    },
    {
      id: "secure-product-dev",
      title: "Secure Product Development",
      lead: "Security Cannot Be Bolted On. It Must Be Built In.",
      body: "We embed security into your development lifecycle from the earliest design phase through deployment and beyond.",
      items: [
        { t: "Threat Modelling", d: "Structured analysis of your architecture to identify threats and trust boundaries before code is written." },
        { t: "Security Architecture Review", d: "Assessment against standards — authentication, authorisation, data protection, API security." },
        { t: "SAST / DAST Integration", d: "Integration of static and dynamic analysis into your CI/CD pipeline with tuning." },
        { t: "Secure Code Review", d: "Manual review of critical components — authentication, cryptography, input handling, sessions." },
      ],
    },
    {
      id: "forensics",
      title: "Digital Forensics Investigation",
      lead: "Establish Exactly What Happened. Court-Admissible.",
      body: "Forensic analysis of compromised systems, storage media, and network captures — with documentation to legal standards and expert witness support.",
      items: [
        { t: "Host & Disk Forensics", d: "Analysis of compromised endpoints and storage media to reconstruct attacker activity." },
        { t: "Memory Forensics", d: "Volatile memory analysis to surface running malware, injected code, and credentials." },
        { t: "Network Forensics", d: "Analysis of packet captures and flow data to trace lateral movement and exfiltration." },
        { t: "Expert Witness & Documentation", d: "Court-admissible reporting and expert testimony support." },
      ],
    },
  ],
};

export const CERTIFICATIONS = {
  intro: {
    title: "We Don't Just Secure Organisations. We Build the People Who Secure Them.",
    subtitle:
      "Industry-recognised certifications and structured training programmes — delivered by active practitioners through CyberBay labs and the Vaanaraa LMS.",
  },
  craft: {
    id: "craft",
    name: "CRAFT Series",
    tagline: "Concept → Methods → Tools",
    description:
      "Intensive infrastructure and cyber resilience certification integrating requirements from multiple regulatory frameworks and equipping practitioners for today's threat landscape.",
    tracks: [
      { name: "CISP", full: "Certified Infrastructure Security Professional", desc: "Foundational infrastructure security across security management, SecOps, and cloud." },
      { name: "CISE Technical", full: "Certified Infrastructure Security Expert (Technical)", desc: "Deep technical mastery of SecOps, cloud security, and operational defence." },
      { name: "CISE Management", full: "Certified Infrastructure Security Expert (Management)", desc: "Security architecture, risk frameworks, AI-driven operations, and cloud governance for senior roles." },
    ],
  },
  medallion: {
    id: "cyber-medallion",
    name: "Cyber Medallion",
    tagline: "Elite Practitioner Programmes for IT Professionals & Academic Institutions",
    description:
      "Available in three formats: Cyber Medallion (full), Cyber Medallion Plus (200 hrs classroom + 200 hrs cyber range), and Cyber Medallion Lite (tailored corporate). Built around specialist verticals.",
    tracks: [
      { name: "Network Security", full: "400-hour accelerator", desc: "Firewalls, network architecture, intrusion detection, VPNs, and network forensics — 200 hrs instruction + 200 hrs cyber range." },
      { name: "Application Security", full: "400-hour accelerator", desc: "Secure coding, vulnerability assessment, penetration testing, and Secure SDLC — 200 hrs learning + 200 hrs hands-on labs." },
    ],
  },
  training: {
    id: "training",
    title: "Training Programmes",
    subtitle: "Structured, hands-on training for professionals at every level. Delivered through Vaanaraa LMS with labs in CyberBay.",
    tracks: [
      { t: "Security Fundamentals", d: "For beginners and non-technical staff — essential concepts, threat awareness, safe practices, incident reporting." },
      { t: "Application Security", d: "Secure coding, vulnerability assessment, penetration testing, and the Secure SDLC with practical labs." },
      { t: "Network Security", d: "Perimeter defence, network architecture, firewalls, intrusion detection, VPNs, and network forensics." },
      { t: "Red Teaming", d: "Adversary simulation — recon, initial access, persistence, lateral movement. MITRE ATT&CK aligned." },
      { t: "Defensive Security & SOC", d: "Log analysis, SIEM operation, alert triage, threat hunting, and incident response with real scenarios." },
      { t: "GRC & Compliance", d: "Practical training on ISO 27001, PCI-DSS, GDPR, DPDP Act, and NIST CSF." },
    ],
  },
};

export const GRC = {
  intro: {
    title: "Security Without Structure Is Fragile. Build a Posture That Lasts.",
    subtitle:
      "Technical controls mean nothing if they are not governed, measured, and maintained. Our GRC practice builds programmes that are auditable, scalable, and genuinely effective — not just compliant on paper.",
  },
  sections: [
    {
      id: "vciso",
      title: "Virtual CISO (vCISO)",
      lead: "Senior Cybersecurity Leadership — Without the Full-Time Hire.",
      items: [
        { t: "Security Strategy Advisory", d: "Developing your information security strategy aligned to business objectives and risk appetite." },
        { t: "Risk Governance", d: "Establishing your risk management framework — identifying, scoring, and tracking risks to resolution." },
        { t: "Executive Reporting & Board Briefings", d: "Translating security into board-level language — quarterly reports and audit readiness packs." },
        { t: "Compliance Alignment", d: "Maintaining alignment with DPDP Act, RBI, SEBI, ISO 27001, PCI-DSS as regulations evolve." },
        { t: "Vendor & Third-Party Oversight", d: "Reviewing security clauses in vendor contracts and data sharing agreements." },
      ],
    },
    {
      id: "frameworks",
      title: "Framework Implementation",
      lead: "From Gap Assessment to Certification — End to End.",
      items: [
        { t: "ISO 27001", d: "Gap analysis, scope, policy development, Statement of Applicability, internal & certification audit prep." },
        { t: "SOC 2", d: "Type 1 and Type II readiness for SaaS and cloud providers — control design and auditor support." },
        { t: "PCI-DSS", d: "Scoping, gap analysis, control implementation, and QSA support for merchants and service providers." },
        { t: "HIPAA", d: "Compliance programme design, risk analysis, and Business Associate Agreement review." },
        { t: "NIST CSF", d: "Maturity development across Identify, Protect, Detect, Respond, Recover." },
      ],
    },
    {
      id: "compliance",
      title: "Compliance Readiness",
      lead: "Audit-Ready. Regulator-Ready. Board-Ready.",
      items: [
        { t: "GDPR", d: "Data mapping, DPIAs, lawful basis documentation, breach procedures, and DPO advisory." },
        { t: "DPDP Act (India)", d: "Data flow mapping, consent management, and Data Fiduciary obligations." },
        { t: "RBI Cyber Security Framework", d: "IT risk assessments, IS audits, and RBI cyber return preparation for banks and NBFCs." },
        { t: "SEBI Guidelines", d: "Technical audits and compliance submissions for brokers, depositories, and advisers." },
        { t: "Audit Readiness Assessments", d: "Mock audits, evidence gap analysis, and remediation planning." },
      ],
    },
    {
      id: "risk",
      title: "Risk Advisory",
      lead: "Know Your Risk. Manage It Deliberately.",
      items: [
        { t: "Enterprise Risk Management (ERM)", d: "Board-aligned risk registers, heat maps, appetite statements, and executive reporting." },
        { t: "Third-Party Risk Management (TPRM)", d: "Assess and manage risk from vendors, cloud providers, and partners with ongoing monitoring." },
        { t: "Risk Quantification", d: "Translating cyber risk into financial impact for business-aligned investment decisions." },
      ],
    },
  ],
};

export const ASSESSMENT = {
  intro: {
    title: "Your Entire Attack Surface. One Proven Team.",
    subtitle:
      "Manual, methodology-driven security assessments led by certified practitioners. We find what automated tools miss — and document it in a way your team can actually act on.",
    pipeline: ["Scoping", "Reconnaissance", "Threat Modelling", "Active Testing", "Exploitation (PoC)", "Reporting", "Remediation"],
  },
  sections: [
    {
      id: "appsec",
      title: "Application Security",
      lead: "Your applications are the front door. We check every lock.",
      body: "We test what is deployed — not what the documentation says is secure. Deep manual expertise across your full application stack.",
      items: [
        { t: "Web Application VAPT", d: "Manual penetration testing covering authentication, injection, business logic, and the full OWASP Top 10." },
        { t: "API Security Testing", d: "REST, SOAP, and GraphQL APIs — covering the full OWASP API Top 10." },
        { t: "Mobile Application VAPT", d: "Android and iOS — client-side storage, network comms, binary analysis, OWASP MASVS." },
        { t: "Thick Client VAPT", d: "Desktop apps — memory analysis, IPC, local storage, and network traffic." },
        { t: "Cloud Security Assessment", d: "AWS, Azure, GCP — IAM misconfigurations, exposed storage, and CIS Benchmark alignment." },
      ],
    },
    {
      id: "infra",
      title: "Infrastructure Security Assessment",
      lead: "A compromise in your foundation means total control loss.",
      body: "We test your infrastructure from the outside in and the inside out — identifying what is exposed and how far an attacker could go.",
      items: [
        { t: "Infrastructure & Network VAPT", d: "Internal and external testing of routers, switches, firewalls, servers, and endpoints." },
        { t: "Wireless Security Testing", d: "Wi-Fi encryption weaknesses, rogue access points, and evil twin susceptibility." },
        { t: "Active Directory Assessment", d: "Privilege escalation paths, Kerberoasting, DCSync, and paths to domain compromise." },
        { t: "Firewall & Perimeter Review", d: "Firewall rule base, DMZ architecture, and segmentation design review." },
        { t: "OT / ICS Security Assessment", d: "SCADA, PLCs, HMIs, and IT/OT network segmentation." },
      ],
    },
    {
      id: "offensive",
      title: "Offensive Security",
      lead: "Real security means testing your defences against real adversaries.",
      body: "Offensive security tells you whether your people, processes, and tools can actually stop someone from walking through the holes.",
      items: [
        { t: "Red Team Engagements", d: "Long-duration adversary-style simulation using any combination of technical and social vectors. MITRE ATT&CK mapped." },
        { t: "Purple Teaming", d: "Red team attacks while your blue team detects and responds in real time. Every gap documented." },
        { t: "Detection Capability Validation", d: "Running attack techniques against your SIEM, EDR, and IDS — recording what fires and what does not." },
        { t: "SOC Readiness Testing", d: "Measuring MTTD and MTTR and identifying process and tooling gaps." },
        { t: "Social Engineering", d: "Phishing, OSINT risk profiling, and physical security testing with clear scope." },
      ],
    },
  ],
};

export const INDUSTRIES = {
  intro: {
    title: "Every Sector Has Unique Cyber Risks. We Know Them All.",
    subtitle:
      "Cyber threats are universal. Effective security is contextual. Our team brings domain knowledge to every engagement — understanding your regulatory obligations and the threat actors targeting your sector.",
  },
  items: [
    { name: "Banking & Financial Services", risks: "Fraud & account takeover · SWIFT compromise · Insider threats · RBI & SEBI compliance", help: "Core banking VAPT · SWIFT review · RBI CSF · SOC-as-a-Service · Red team · IR retainer" },
    { name: "NBFC", risks: "Digital lending platform flaws · Customer data theft · RBI & DPDP compliance", help: "Platform app security · DPDP readiness · IT risk assessment aligned to RBI" },
    { name: "Healthcare", risks: "Patient data breaches · Ransomware · IoT medical device vulnerabilities", help: "App & infra VAPT · IoT device assessment · DPDP & HIPAA advisory · SOC monitoring" },
    { name: "Pharmaceuticals", risks: "IP & R&D theft · OT compromise · Supply chain attacks", help: "OT/ICS testing · SSDLC · Endpoint & network assessment" },
    { name: "Manufacturing", risks: "ICS/SCADA compromise · Ransomware disrupting production · IT/OT convergence", help: "OT & ICS pen testing · Segmentation review · AD assessment · IR" },
    { name: "IT & Technology", risks: "Source code & IP theft · Cloud misconfig · Supply chain risk", help: "SAST/DAST pipelines · Cloud assessment · Red team · TPRM · vCISO" },
    { name: "Government & Public Sector", risks: "Nation-state attacks · Citizen data · Legacy infrastructure", help: "Adversary simulation · GRC & CERT-In compliance · Infra VAPT · SOC" },
    { name: "Aerospace", risks: "Sensitive data · Supply chain integrity · Embedded system security · APT", help: "Hardware & firmware testing · OT assessment · Advanced threat simulation" },
    { name: "Energy & Utilities", risks: "Critical infrastructure attacks on OT & SCADA · Regulatory compliance", help: "ICS/SCADA assessment · OT pen testing · Regulatory advisory · IR retainer" },
    { name: "Retail & E-Commerce", risks: "Payment card data theft · PII exposure · Loyalty fraud · API vulnerabilities", help: "PCI-DSS programme · Web & mobile VAPT · API testing · Awareness training" },
    { name: "Education & E-Learning", risks: "Student & staff breaches · Ransomware · Insecure remote access", help: "Infra VAPT · Awareness via Vaanaraa · Policy & governance advisory" },
    { name: "Real Estate", risks: "PII via portal flaws · Smart building IoT · Payment system security", help: "Web & API testing · IoT assessment · Vendor risk assessment" },
  ],
};

export const SUCCESS = {
  intro: {
    title: "Practitioners Who Have Done It. Clients Who Will Confirm It.",
    subtitle: "The team behind Tevel, the story of how we got here, and the clients who trust us with their security.",
  },
  team: [
    { name: "Harish Ramani", role: "Senior Advisor & Co-Founder", bio: "Deep expertise in cybersecurity operations, SOC management, and enterprise consulting. Based in Chennai." },
    { name: "Geetha Harish", role: "Co-Founder & Director", bio: "Operations, governance, and company leadership." },
    { name: "Security Operations Team", role: "Certified Analysts & Engineers", bio: "Across penetration testing, SOC operations, GRC, incident response, and digital forensics." },
  ],
  timeline: [
    { year: "November 2014", text: "Tevel Cyber Corps Private Limited incorporated in Chennai. Founded under the former name Internettechies, with a vision for cybersecurity operations and training built around real incident data." },
    { year: "April 2016", text: "Operations formally commenced. First client engagements delivered. Core focus: SOC services and training built around Incident Based Learning (IBL)." },
    { year: "2016 – 2019", text: "Expanded into Cyber Insurance advisory, Malware Analysis, and Incident Handling. Developed the Incident Based Learning methodology." },
    { year: "2019 – 2021", text: "Deepened penetration testing across application, infrastructure, and cloud. Began developing proprietary learning and simulation platforms." },
    { year: "2021 – 2023", text: "Launched Vaanaraa, CyberBay, and FortressQuotient. CRAFT Series and Cyber Medallion certification programmes formalised." },
    { year: "2023 – 2024", text: "Delivered cybersecurity training with CTRI-DG (Government of Karnataka, IIIT Bangalore) — reaching government officials." },
    { year: "2025 – Present", text: "Full-spectrum consulting firm across assessment, offensive, managed security, GRC, specialised services, and three proprietary platforms. Vision: 1 million cybersecurity-trained professionals." },
  ],
  testimonials: [
    { quote: "Tevel's red team gave us visibility into attack paths we had absolutely no idea existed. The debrief changed how our entire security team works.", author: "CISO, Leading NBFC, India", tag: "NBFC · Red Team" },
    { quote: "The SOC team detected and contained an active breach within hours. Without Tevel monitoring that environment, the impact would have been catastrophic.", author: "Head of IT, Manufacturing Enterprise, India", tag: "Manufacturing · Managed SOC" },
    { quote: "FortressQuotient showed us exactly where our risk was concentrated — three months later our click rate had dropped by 70%.", author: "HR & L&D Director, E-Commerce Company, India", tag: "E-Commerce · FortressQuotient" },
    { quote: "Tevel guided us through ISO 27001 from gap assessment to certification — at no point did it feel like a checkbox exercise.", author: "Chief Compliance Officer, Private Sector Bank, India", tag: "Banking · ISO 27001" },
  ],
};

export const RESEARCH_AREAS = [
  "Incident Based Learning (IBL) — training methodologies driven by real SOC incident data",
  "Cyber Insurance risk quantification — translating cyber risk into actuarial frameworks",
  "Malware analysis & reverse engineering — cataloguing attacker tooling in the Indian threat landscape",
  "OT/ICS security for Indian manufacturing and critical infrastructure",
  "AI and ML applications in threat detection and security operations",
  "DPDP Act implementation challenges for Data Fiduciaries across Indian sectors",
];

export const CAREERS = {
  intro: {
    title: "We're Always Looking for Curious, Skilled, and Passionate Security People.",
    subtitle:
      "At Tevel, you will work on real-world engagements across diverse industries, learn from senior practitioners, and have access to CyberBay for continuous hands-on practice.",
  },
  why: [
    "Real-world engagements across diverse industries — no two projects the same",
    "Clear career growth paths with senior mentorship and regular reviews",
    "Training and certification budget — we invest in your development",
    "Free access to CyberBay for continuous skills practice and lab time",
    "Flexible, outcome-focused work culture",
    "Access to CRAFT and Cyber Medallion certification pathways",
    "Exposure to the full security lifecycle — from scoping through delivery and client debrief",
  ],
  roles: [
    { title: "Penetration Tester (Junior / Senior)", desc: "Application, infrastructure, or mobile VAPT. At least one active certification (OSCP, CEH, GPEN). Senior: 3+ years." },
    { title: "SOC Analyst (L1 / L2)", desc: "Experienced in SIEM operation, alert triage, log analysis, and incident escalation. Splunk, Sentinel, or QRadar preferred." },
    { title: "GRC Consultant", desc: "ISO 27001 implementation experience required. DPDP Act and RBI/SEBI familiarity strongly preferred." },
    { title: "ISO 27001 Implementer", desc: "Lead ISO 27001 engagements end to end. Qualified lead implementer. Based in Chennai." },
    { title: "Digital Forensics Investigator", desc: "Disk, memory, and network forensics. EnCase, FTK, Autopsy, or Volatility. Chain of custody discipline." },
    { title: "Security Researcher", desc: "Malware analysis, vulnerability research, or threat intelligence. Strong technical writing." },
    { title: "Business Development Manager", desc: "Cybersecurity sales or consulting background. Comfortable in technical client conversations." },
  ],
};

export const BLOG_CATEGORIES = [
  "All",
  "Threat Intelligence",
  "Regulatory & Compliance Updates",
  "Practitioner Guides",
  "Product & Platform Updates",
  "Security Awareness",
  "Industry Perspectives",
];
