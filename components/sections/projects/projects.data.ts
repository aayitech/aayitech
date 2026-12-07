import { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "ai-crm-business-automation",
    featured: true,
    title: "Procurement CRM & Automation System",
    category: "CRM & Automation",
    shortDescription:
      "An anonymized connected system for lead operations, qualification, communication, and workflow coordination.",
    description:
      "Designed a connected CRM and automation environment that brought lead operations, qualification, communication, reporting, and supporting infrastructure into one operating model.",
    image: "/projects/synthetic-automation-flow.svg",
    gallery: ["/projects/synthetic-automation-flow.svg"],
    tech: [
      "HubSpot",
      "GoHighLevel",
      "Apollo",
      "OpenAI",
      "Google Workspace",
      "REST APIs",
      "Webhooks",
    ],
    client: "Confidential procurement organization",
    role: "CRM & Automation Engineer",
    overview:
      "The engagement brought several operational processes into a coordinated system instead of treating the CRM, outreach tools, communication, and reporting as separate projects.",
    challenge:
      "Lead and customer information moved between disconnected tools, while qualification and internal follow-up depended on repetitive manual work and inconsistent handoffs.",
    solution:
      "I mapped the operating flow, structured the CRM, connected supporting tools, introduced controlled automation, and documented ownership and exception paths for the team.",
    outcome:
      "The organization gained a more consistent operating flow, clearer ownership, and a shared view of customer and pipeline activity. Identifying details and quantitative results remain confidential.",
    features: [
      "CRM architecture",
      "Lead qualification workflow",
      "Pipeline and lifecycle rules",
      "Cross-tool automation",
      "Communication workflows",
      "Reporting visibility",
      "Access and handover documentation",
    ],
    liveUrl: "",
    githubUrl: "",
  },
  {
    slug: "enterprise-hubspot-crm",
    featured: false,
    title: "HubSpot Revenue Operations Systems",
    category: "CRM",
    shortDescription:
      "Anonymized HubSpot architecture patterns for pipelines, lifecycle management, workflows, and reporting.",
    description:
      "Designed and maintained HubSpot environments around different customer journeys, sales processes, ownership models, and reporting requirements.",
    image: "/projects/synthetic-crm-architecture.svg",
    gallery: ["/projects/synthetic-crm-architecture.svg"],
    tech: [
      "HubSpot CRM",
      "HubSpot Workflows",
      "Custom Properties",
      "Sales Pipelines",
      "Reporting",
      "REST APIs",
      "Google Workspace",
    ],
    client: "Confidential organizations",
    role: "HubSpot CRM Specialist",
    overview:
      "The work focused on making HubSpot reflect how each organization qualified, assigned, progressed, and reported on customer activity.",
    challenge:
      "Inconsistent properties, manual follow-up, unclear pipeline rules, and disconnected tools made the CRM difficult to trust and harder for teams to operate consistently.",
    solution:
      "I designed data structures, lifecycle rules, pipelines, workflow automation, dashboards, permissions, and integrations around the required operating process.",
    outcome:
      "Teams received a clearer CRM structure and a more consistent way to manage customer activity. Public materials describe the system pattern without exposing records or unapproved metrics.",
    features: [
      "Pipeline architecture",
      "Lifecycle and ownership rules",
      "Workflow automation",
      "Custom properties",
      "Reporting views",
      "Permissions and access",
      "Integration planning",
    ],
    liveUrl: "",
    githubUrl: "",
  },
  {
    slug: "technical-infrastructure-email-systems",
    featured: false,
    title: "Business Infrastructure & Email Operations",
    category: "Infrastructure",
    shortDescription:
      "An anonymized technical operations pattern covering business email, DNS, authentication, and administrative ownership.",
    description:
      "Configured and supported the infrastructure behind reliable business communication, including domains, Google Workspace, DNS, and email authentication.",
    image: "/projects/synthetic-infrastructure-map.svg",
    gallery: ["/projects/synthetic-infrastructure-map.svg"],
    tech: [
      "Google Workspace",
      "Cloudflare",
      "DNS",
      "SPF",
      "DKIM",
      "DMARC",
      "MX Records",
    ],
    client: "Confidential business environments",
    role: "Infrastructure & Systems Specialist",
    overview:
      "This work supported the identity, domain, and communication layer needed by CRM and automation systems.",
    challenge:
      "Fragmented ownership and inconsistent DNS or authentication configuration created avoidable communication and administration problems.",
    solution:
      "I reviewed the environment, corrected required records, configured authentication, clarified access, and documented the operating setup without publishing sensitive values.",
    outcome:
      "The environments received a clearer, documented configuration for ongoing administration. Domains, addresses, credentials, and raw records are intentionally excluded from this portfolio.",
    features: [
      "Google Workspace administration",
      "DNS configuration",
      "SPF, DKIM, and DMARC",
      "Domain verification",
      "Business email setup",
      "Access documentation",
    ],
    liveUrl: "",
    githubUrl: "",
  },
  {
    slug: "business-websites-crm-integration",
    featured: false,
    title: "Connected Web & CRM Experiences",
    category: "Web Systems",
    shortDescription:
      "Websites and focused interfaces designed to connect lead capture, CRM data, analytics, and business workflows.",
    description:
      "Designed and developed responsive web experiences that connect customer-facing journeys with CRM, forms, analytics, and automation services.",
    image: "/projects/synthetic-web-system.svg",
    gallery: ["/projects/synthetic-web-system.svg"],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "WordPress",
      "HubSpot",
      "REST APIs",
    ],
    client: "Confidential business clients",
    role: "Full-Stack Web Developer",
    overview:
      "The web layer was treated as part of the operating system, not as a disconnected marketing surface.",
    challenge:
      "Customer-facing pages needed to collect the right information and pass it reliably into the tools used by sales, service, and operations.",
    solution:
      "I designed responsive interfaces, connected forms and CRM records, integrated supporting services, and structured reusable components for ongoing maintenance.",
    outcome:
      "The resulting experiences provided a clearer path from visitor interaction to internal follow-up. Client brands and private implementations are not reproduced here.",
    features: [
      "Responsive interface design",
      "CRM-connected forms",
      "API integration",
      "Analytics setup",
      "Reusable components",
      "Accessible interaction states",
    ],
    liveUrl: "",
    githubUrl: "",
  },
  {
    slug: "personal-portfolio-website",
    featured: false,
    title: "AAYI TECH Portfolio System",
    category: "Product Design",
    shortDescription:
      "A multi-page Next.js portfolio built to explain complex CRM and automation work without exposing client data.",
    description:
      "Designed and developed this portfolio as a structured product: a clear content system, reusable page architecture, privacy-safe project evidence, and a direct path to inquiry.",
    image: "/projects/synthetic-portfolio-system.svg",
    gallery: ["/projects/synthetic-portfolio-system.svg"],
    tech: ["Next.js", "React", "TypeScript", "CSS Modules", "Tailwind CSS", "GitHub"],
    client: "AAYI TECH",
    role: "Designer & Developer",
    overview:
      "The site needed to make technical responsibility legible while keeping services, technologies, projects, process, profile, and contact as distinct destinations.",
    challenge:
      "CRM and automation work is difficult to present publicly because the strongest evidence often contains private records, internal workflows, or client-specific configuration.",
    solution:
      "I built a multi-page content and design system with synthetic diagrams, editorial case-study structures, responsive components, route metadata, and a contact workflow.",
    outcome:
      "The portfolio now communicates the practice through its own architecture and presentation, while separating public process proof from confidential client evidence.",
    features: [
      "Multi-page information architecture",
      "Reusable design system",
      "Privacy-safe evidence",
      "Responsive layouts",
      "Accessible navigation",
      "SEO metadata",
    ],
    liveUrl: "https://aayitech.netlify.app/",
    githubUrl: "",
  },
  {
    slug: "logistics-operations-platform",
    featured: false,
    title: "Logistics Operations System",
    category: "CRM & Operations",
    shortDescription:
      "A confidential operations pattern connecting CRM, outreach, workspace administration, and workflow handoffs.",
    description:
      "Supported CRM operations, lead generation tooling, workspace administration, and workflow coordination for a confidential logistics environment.",
    image: "/projects/synthetic-operations-system.svg",
    gallery: ["/projects/synthetic-operations-system.svg"],
    tech: ["GoHighLevel", "Apollo", "Google Workspace", "DNS", "Workflow automation"],
    client: "Confidential logistics organization",
    role: "CRM & Automation Specialist",
    overview:
      "The engagement connected customer and operational activity across the CRM, outreach, workspace, and delivery handoffs.",
    challenge:
      "Information and responsibility needed to move more consistently between lead handling, customer records, internal coordination, and service delivery.",
    solution:
      "I configured the CRM environment, supported automation and lead operations, managed supporting technical setup, and clarified operational handoffs.",
    outcome:
      "The work created a more organized operating model and clearer visibility across the systems in scope. All identifying screens and data remain private.",
    features: [
      "CRM configuration",
      "Lead operations",
      "Workflow automation",
      "Workspace administration",
      "Technical support",
      "Operational handoff design",
    ],
    liveUrl: "",
    githubUrl: "",
  },
];

export const projectCategories = [
  "All",
  ...new Set(projects.map((project) => project.category)),
];
