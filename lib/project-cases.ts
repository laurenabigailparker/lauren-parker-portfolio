type ProjectCase = {
  title: string;
  label: string;
  summary: string;
  problem: string;
  approach: string[];
  stack: string;
  outcome: string;
  url?: string;
  github?: string;
};

type CaseEvidence = {
  decision: string;
  verification: string;
  evidence: string;
};

export const cases: Record<string, ProjectCase> = {
  showcase: {
    title: "Student Showcase",
    label: "Production LMS · ERA Academy",
    summary: "Led frontend implementation for a public portfolio experience within an existing learning management system.",
    problem: "Students needed a path to present their work publicly while administrators retained control over visibility, project moderation, and consent.",
    approach: ["Built responsive public cohort and student pages.", "Implemented project workflows, uploads, previews, validation and responsive carousels.", "Collaborated on permission-aware moderation, accessibility and dark mode."],
    stack: "Next.js · React · TypeScript · Tailwind · Prisma · MySQL",
    outcome: "A student-facing showcase and an administration workflow within an existing production codebase. Internal source and screenshots are not shared here."
  },
  warrior: {
    title: "Warrior Dad Stories",
    label: "Independent product · Media and commerce",
    summary: "A CMS-driven media and commerce platform with secure authentication and publishing workflows.",
    problem: "A content-heavy brand needed one place to manage editorial content, media, products and audience engagement.",
    approach: ["Built admin workflows for content and publishing.", "Integrated commerce, payments and fulfillment workflows with Stripe and Printful.", "Connected newsletters and podcasts within a responsive experience."],
    stack: "React · Supabase/PostgreSQL · Stripe · Printful · Vercel",
    outcome: "A full-stack website with more than ten admin modules and media and commerce workflows.",
    url: "https://warrior-dad-stories-clean.vercel.app/",
    github: "https://github.com/laurenabigailparker/warrior-dad-stories"
  },
  invoice: {
    "title": "InvoiceFlow",
    "label": "Independent product · Full-stack SaaS",
    "summary": "An invoicing dashboard combining a responsive React interface with a secured backend and persistent invoice data.",
    "problem": "Billing tools need organized invoice and client workflows with authenticated access and clear financial reporting.",
    "approach": ["Built a React dashboard with invoice management and analytics.", "Implemented Node.js/Express API workflows with JWT authentication.", "Used MongoDB for persistent invoice CRUD operations and Recharts for data visualization."],
    "stack": "React · Node.js · Express · MongoDB · JWT · Recharts",
    "outcome": "A full-stack application demonstrating frontend, authentication, backend API and database integration.",
    "url": "https://invoiceflow-eight-drab.vercel.app/",
    "github": "https://github.com/laurenabigailparker/invoiceflow"
  },
  clientflow: {
    "title": "ClientFlow CRM",
    "label": "Independent product · Full-stack CRM",
    "summary": "A CRM dashboard supporting client tracking, project management and analytics.",
    "problem": "A client-facing business needs a consistent place to manage customer and project data.",
    "approach": ["Built a responsive React dashboard for clients and projects.", "Connected Supabase/PostgreSQL for live data and CRUD workflows.", "Integrated analytics and responsive data views."],
    "stack": "React · Supabase · PostgreSQL · Recharts · Tailwind CSS · Vercel",
    "outcome": "A functioning CRM portfolio application with database-backed workflows and reporting views.",
    "url": "https://clientflow-crm-lime.vercel.app",
    "github": "https://github.com/laurenabigailparker/clientflow-crm"
  },
  skycast: {
    "title": "SkyCast",
    "label": "Independent product · Frontend API application",
    "summary": "A weather dashboard with live API data and asynchronous rendering.",
    "problem": "Weather data changes frequently; the interface needs to manage data retrieval, loading and failure states.",
    "approach": ["Integrated a live weather API.", "Implemented async data fetching and loading/error states.", "Built responsive TypeScript and React components."],
    "stack": "React · TypeScript · Tailwind CSS · API integration",
    "outcome": "A live-data frontend application demonstrating asynchronous workflows and responsive design.",
    "url": "https://skycast-weather-dashboard.vercel.app/",
    "github": "https://github.com/laurenabigailparker/skycast-weather-dashboard"
  },
  budget: {
    "title": "Budget App",
    "label": "Independent product · Personal finance",
    "summary": "A budgeting and expense tracking dashboard.",
    "problem": "Budgeting requires a simple way to organize categories and track spending.",
    "approach": ["Built React interfaces for budget and expense tracking.", "Implemented application state logic for organized categories.", "Created responsive dashboard views and user workflows."],
    "stack": "React · JavaScript · Tailwind CSS · State management",
    "outcome": "An independent finance UI demonstrating state-driven workflows and dashboard design."
  },
  golden: {
    "title": "Golden Life Adult Care",
    "label": "Client project · Healthcare services",
    "summary": "A professional care-services website with responsive design and clear service information.",
    "problem": "Care providers need a welcoming, accessible web presence for prospective clients.",
    "approach": ["Designed warm branding and structured service content.", "Built responsive layouts with React and Tailwind CSS.", "Created clear pathways for visitors to get in touch."],
    "stack": "React · Tailwind CSS · Vercel",
    "outcome": "A client website focused on trust, accessible information and inquiry pathways."
  },
  towing: {
    "title": "Mag's Towing",
    "label": "Client project · Local services",
    "summary": "A responsive towing and roadside assistance website.",
    "problem": "Visitors seeking roadside services need to find relevant information and contact the business quickly.",
    "approach": ["Built mobile-first service sections.", "Created easy-to-find contact pathways.", "Developed responsive customer-facing pages."],
    "stack": "React · JavaScript · Tailwind CSS · Vercel",
    "outcome": "A deployed business website with mobile-focused service navigation.",
    "url": "https://www.magstowing.com/"
  },
  wildlife: {
    "title": "Native Wildlife Solutions",
    "label": "Client project · Local services",
    "summary": "A professional wildlife removal site with structured service information.",
    "problem": "Customers need an easy way to understand service options and contact the business.",
    "approach": ["Organized service information and responsive navigation.", "Developed responsive React layouts and clear calls to action.", "Prioritized readable client-facing content."],
    "stack": "React · JavaScript · Tailwind CSS · Vercel",
    "outcome": "A deployed client site designed around service discovery and customer inquiries.",
    "url": "https://www.nativewildlifesolutions.com/"
  },
  sully: {
    "title": "Sully's Rodent Removal",
    "label": "Client project · Local services",
    "summary": "A professional rodent removal and pest control site.",
    "problem": "A local-service business needs to establish credibility and make service inquiries straightforward.",
    "approach": ["Built responsive service and contact sections.", "Created clear customer inquiry pathways.", "Focused on customer trust and local-service visibility."],
    "stack": "React · JavaScript · Tailwind CSS · Vercel",
    "outcome": "A customer-facing website supporting service information and contact workflows.",
    "url": "https://sullysrodentremoval.com/"
  },
  pmp: {
    title: "PMP Inc",
    label: "Client project · Professional services",
    summary: "A polished business website designed to strengthen brand credibility.",
    problem: "The business needed a more professional web presence with a clear responsive user experience.",
    approach: ["Built a reusable component structure.", "Created responsive desktop and mobile layouts.", "Implemented backend functionality with Supabase."],
    stack: "Next.js · React · Tailwind CSS · Supabase · Vercel",
    outcome: "A more refined digital presence with clear business positioning.",
    url: "https://pmpincprofessionals.com/en"
  },
  gateway: {
    title: "Gateway Rock Design",
    label: "Client project · Interior design",
    summary: "An elevated responsive site for a design-focused client.",
    problem: "The brand needed a digital presence that conveyed its interior design services and visual identity.",
    approach: ["Developed responsive pages with Next.js.", "Focused on refined visual hierarchy and service positioning.", "Designed for desktop and mobile experiences."],
    stack: "Next.js · Tailwind CSS",
    outcome: "A polished, visual-first website aligned with the client's design work.",
    url: "https://gateway-rock-design.vercel.app/"
  }
};
export const caseDetails: Partial<Record<string, CaseEvidence>> = {
  "showcase": {
    "decision": "Keep public discovery separate from admin moderation and consent-aware visibility. Integrate with the existing application instead of creating an isolated site.",
    "verification": "Review public and admin states, mobile layouts, upload validation, accessibility and role-gated workflows. Internal implementation and test results are not disclosed.",
    "evidence": "Production team contribution; responsive pages and moderation workflows. No private employer code is included."
  },
  "invoice": {
    "decision": "Use a dedicated Express API and MongoDB persistence rather than keeping invoices only in browser state. JWT authentication creates a clear boundary for protected API workflows.",
    "verification": "Check valid and invalid invoice input, authenticated and unauthenticated requests, CRUD behavior, and frontend error states. The playground demonstrates one possible validator, not production source.",
    "evidence": "Live application and repository links below. The screenshot uses demonstration financial data."
  },
  "clientflow": {
    "decision": "Use Supabase as the data service so CRM records can be persisted and queried, while React manages interaction and presentation.",
    "verification": "Inspect create/update/delete success and failure paths, empty and loading states, responsive views, and permitted record access.",
    "evidence": "Live application and repository links below; dashboard screenshots are project evidence."
  },
  "warrior": {
    "decision": "Separate content management from the public presentation. Use specialized services for payment and fulfillment rather than building those platforms from scratch.",
    "verification": "Review publishing, authentication and admin workflows, responsive content, and the handoff between storefront and integrated services.",
    "evidence": "More than ten admin modules documented in the résumé; live application and repository links below."
  },
  "skycast": {
    "decision": "Keep asynchronous data fetching distinct from visual presentation so loading, success and error states have explicit behavior.",
    "verification": "Review successful responses, failed requests, missing data and narrow screen layouts.",
    "evidence": "Live weather application and repository links below."
  }
};
