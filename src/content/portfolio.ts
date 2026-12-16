// All portfolio copy lives here so Sinan's details can be updated in one place.

export const contact = {
  location: "Bengaluru, Karnataka, India",
  // LinkedIn is a placeholder: replace with Sinan's real profile.
  email: "sinanofficial596@gmail.com",
  phone: "+91 97475 56604",
  phoneHref: "tel:+919747556604",
  linkedinLabel: "linkedin.com/in/your-profile",
  linkedinUrl: "https://www.linkedin.com/",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Curriculum & Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
] as const;

export const journey = ["Enrol", "Explore", "Execute", "Expertise", "Empower"] as const;

// Illustrative figures only: swap in real campaign numbers.
export const sampleKpis = [
  { label: "CTR", value: "4.8%", note: "Search ads" },
  { label: "ROAS", value: "3.6x", note: "Paid media" },
  { label: "Organic Traffic", value: "+62%", note: "90 days" },
  { label: "Lead CPL", value: "₹310", note: "B2B leads" },
] as const;

export const highlights = [
  {
    title: "150+ Hours Classroom & Live Execution",
    text: "Hands-on module projects, real-world case studies, and 1-on-1 mentorship.",
  },
  {
    title: "Supply Chain & Analytics Mindset",
    text: "Structured problem-solving, KPI tracking, and competitor/market research.",
  },
  {
    title: "End-to-End Digital Stack",
    text: "From WordPress & SEO/AI SEO to Google Ads, Meta/LinkedIn/YouTube Ads, and Analytics.",
  },
] as const;

export const serviceOptions = [
  "SEO & AI SEO",
  "Google Ads / Paid Media",
  "Social Media Marketing",
  "WordPress & Content",
  "B2B Logistics Marketing",
  "Full-Time / Internship Role",
] as const;
export type ServiceOption = (typeof serviceOptions)[number];

export type Service = {
  icon: "search" | "target" | "share" | "layout" | "chart" | "truck";
  title: string;
  summary: string;
  deliverables: string[];
  option: ServiceOption | "";
};

export const services: Service[] = [
  {
    icon: "search",
    title: "Search Engine Optimization & AI SEO (GEO/AEO)",
    summary:
      "Rank higher on traditional search engines and AI answer engines with technical and content precision.",
    deliverables: [
      "Full Technical & On-Page SEO Audit",
      "Local SEO & Google Business Optimization",
      "Keyword Strategy, Off-Page Link Building & AI SEO (GEO/AEO) Readiness",
    ],
    option: "SEO & AI SEO",
  },
  {
    icon: "target",
    title: "Performance Marketing & Google Ads",
    summary:
      "Capture high-intent buyers and B2B leads while keeping cost-per-acquisition controlled.",
    deliverables: [
      "Google Search & Display Campaigns",
      "Shopping Ads (E-Commerce) & Performance Max",
      "YouTube & Mobile App Advertising, Conversion Tracking & Remarketing Funnels",
    ],
    option: "Google Ads / Paid Media",
  },
  {
    icon: "share",
    title: "Social Media Marketing & Paid Social",
    summary:
      "Build brand authority and targeted acquisition funnels across major social platforms.",
    deliverables: [
      "Facebook & Instagram (Meta) Ad Campaigns",
      "B2B LinkedIn Marketing & Lead Gen",
      "YouTube, Pinterest & Twitter/X Growth, Audience Targeting & Creative Testing",
    ],
    option: "Social Media Marketing",
  },
  {
    icon: "layout",
    title: "WordPress Website Design & Content Strategy",
    summary:
      "Launch fast, conversion-ready websites backed by structured content that attracts and converts.",
    deliverables: [
      "Website Planning & WordPress Development",
      "SEO-Optimized Website Copy & Blogging",
      "Landing Page Structuring for Lead Capture, Affiliate & AdSense Monetization Setup",
    ],
    option: "WordPress & Content",
  },
  {
    icon: "chart",
    title: "Analytics, Competitor Research & Growth Audits",
    summary:
      "Turn raw marketing data into clear, actionable decisions using an operations-first approach.",
    deliverables: [
      "Google Analytics Setup & Funnel Reporting",
      "Deep-Dive Competitor & Market Analysis",
      "Campaign Performance Audits & Proposals, AI-Assisted Workflow & Tool Integration",
    ],
    option: "",
  },
  {
    icon: "truck",
    title: "B2B & Logistics Niche Digital Growth",
    summary:
      "Specialized marketing tailored for freight forwarders, 3PL providers, warehouses, and supply chain firms.",
    deliverables: [
      "B2B Search & LinkedIn Lead Generation",
      "Industry-Specific Content & Capability Pages",
      "Local & Regional Hub Visibility (Local SEO), End-to-End Inquiry Funnel Optimization",
    ],
    option: "B2B Logistics Marketing",
  },
];

export const skillFilters = [
  { key: "all", label: "All" },
  { key: "seo", label: "SEO & Web" },
  { key: "paid", label: "Paid Ads & Social" },
  { key: "strategy", label: "Strategy, Analytics & AI" },
] as const;
export type SkillFilter = (typeof skillFilters)[number]["key"];

export type SkillGroup = { key: Exclude<SkillFilter, "all">; title: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    key: "seo",
    title: "Web, Content & SEO",
    skills: [
      "Intro to Digital Marketing",
      "Website Planning",
      "WordPress Website Design",
      "Content for Website",
      "Blogging",
      "Content Development & Marketing",
      "Affiliate Marketing",
      "AdSense",
      "Fundamentals of SEO",
      "On-Page SEO",
      "Off-Page SEO",
      "Universal SEO",
      "Local SEO",
      "AI SEO (GEO / AEO)",
      "Technical SEO",
      "SEO Strategy",
      "SEO Audit",
    ],
  },
  {
    key: "paid",
    title: "Paid Media & Social Channels",
    skills: [
      "Google Search Advertising",
      "Google Display Advertising",
      "Shopping Ads (E-Commerce Ads)",
      "Performance Max Ads",
      "YouTube Marketing & YouTube Advertising",
      "Mobile App Advertising",
      "Remarketing",
      "Facebook (Meta Ads)",
      "Instagram Marketing",
      "LinkedIn Marketing",
      "Pinterest Marketing",
      "Twitter Marketing",
      "Influencer Marketing",
    ],
  },
  {
    key: "strategy",
    title: "Strategy, Analytics & Career Readiness",
    skills: [
      "Digital Marketing Planning and Strategy",
      "Analytics",
      "Competitor Analysis",
      "Digital Marketing Tools",
      "AI Tools",
      "Freelance Project Acquisition",
      "Blogs & Resources",
      "Resume & Interview Preparation / Mock Interviews",
    ],
  },
];

export function filterSkillGroups(filter: SkillFilter): SkillGroup[] {
  return filter === "all" ? skillGroups : skillGroups.filter((g) => g.key === filter);
}

export function isSkillFilter(value: unknown): value is SkillFilter {
  return skillFilters.some((f) => f.key === value);
}

export const roadmap = [
  { step: "Enrol", text: "Kickstart the digital journey" },
  { step: "Explore", text: "Deep dive into platforms & build a strong foundation" },
  { step: "Execute", text: "Hands-on experience on live projects & live ad campaigns" },
  {
    step: "Expertise",
    text: "Enhance and evaluate consistently with real-world case studies & 1-on-1 mentorship",
  },
  { step: "Empower", text: "Get certified and launch a career in digital marketing" },
] as const;

export const trainingFeatures = [
  "Live Ad Campaigns",
  "Realtime Projects",
  "Sample Templates / Proposals / Reports",
  "Dedicated One-on-One Mentorship",
  "Placement Assistance",
] as const;

export const projectFilters = [
  { key: "all", label: "All" },
  { key: "paid", label: "Paid Ads" },
  { key: "seo", label: "SEO & AI SEO" },
  { key: "full", label: "Full-Funnel" },
] as const;
export type ProjectFilter = (typeof projectFilters)[number]["key"];

export type Project = {
  id: string;
  title: string;
  tags: string[];
  categories: Exclude<ProjectFilter, "all">[];
  focus: string;
  objective: string;
  steps: string[];
  tools: string[];
  outcomes: string[];
};

export const projects: Project[] = [
  {
    id: "freight-lead-gen",
    title: "B2B Freight & Logistics Lead Generation Funnel",
    tags: ["Google Search Ads", "Landing Page", "Funnel Strategy"],
    categories: ["paid", "full"],
    focus: "Capturing high-intent shipment/logistics inquiries while controlling cost per lead.",
    objective:
      "Generate qualified shipment and logistics inquiries from businesses actively searching for freight services, at a controlled cost per lead.",
    steps: [
      "Map the inquiry journey from search query to quote request, the way a shipment lane is mapped end to end.",
      "Build tightly themed Google Search ad groups around high-intent freight and logistics keywords.",
      "Structure a focused landing page with one clear inquiry form and trust signals.",
      "Set up conversion tracking, then review search terms and bids weekly to remove wasted spend.",
    ],
    tools: ["Google Ads", "Google Analytics", "WordPress", "Google Keyword Planner"],
    outcomes: [
      "Cost per lead: add your result",
      "Inquiry form conversion rate: add your result",
      "Key learning: add what you would change next time",
    ],
  },
  {
    id: "seo-audit",
    title: "Technical SEO, Local SEO & AI SEO (GEO/AEO) Audit",
    tags: ["SEO Audit", "On/Off-Page SEO", "GEO/AEO"],
    categories: ["seo"],
    focus:
      "Improving crawlability, local search visibility, and AI-answer readiness with an actionable optimization roadmap.",
    objective:
      "Audit a website's technical health, local presence, and readiness for AI answer engines, then turn the findings into a prioritized roadmap.",
    steps: [
      "Crawl the site to find indexing, speed, and structure issues.",
      "Review on-page elements, keyword targeting, and internal linking.",
      "Audit the Google Business Profile, local citations, and reviews.",
      "Check content for clear, direct answers that AI engines can quote (GEO/AEO).",
      "Rank every fix by impact and effort in a 30/60/90-day roadmap.",
    ],
    tools: ["Google Search Console", "Semrush", "Google Business Profile", "PageSpeed Insights"],
    outcomes: [
      "Issues found and fixed: add your result",
      "Local visibility change: add your result",
      "Key learning: add what you would change next time",
    ],
  },
  {
    id: "multi-channel",
    title: "Multi-Channel Paid & Social Growth Campaign",
    tags: ["Meta Ads", "Performance Max / YouTube", "Analytics"],
    categories: ["full", "paid"],
    focus: "Audience testing, remarketing sequences, and performance tracking across channels.",
    objective:
      "Grow awareness and conversions by running coordinated campaigns across Meta, Performance Max, and YouTube, measured in one view.",
    steps: [
      "Define audiences and test them against each other with small budgets.",
      "Launch Meta ad sets with several creative variations.",
      "Add Performance Max and YouTube to widen reach to similar buyers.",
      "Build remarketing sequences for visitors who did not convert.",
      "Track every channel in Analytics and move budget to what performs.",
    ],
    tools: ["Meta Ads Manager", "Google Ads", "YouTube", "Google Analytics"],
    outcomes: [
      "Best-performing audience: add your result",
      "Return on ad spend: add your result",
      "Key learning: add what you would change next time",
    ],
  },
];

export function filterProjects(filter: ProjectFilter): Project[] {
  return filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter));
}

export function isProjectFilter(value: unknown): value is ProjectFilter {
  return projectFilters.some((f) => f.key === value);
}

export const education = [
  {
    title: "Modern Digital Marketing Program",
    status: "In Progress",
    place: "Web Marketing Academy (WMA India), Indiranagar, Bengaluru",
  },
  {
    title: "Bachelor of Business Administration (BBA) in Logistics",
    status: "Completed",
    place: "Undergraduate degree",
  },
] as const;

// Shown on every certification card until Sinan confirms which are earned.
export const certificationStatus = "Covered in WMA program";

export const certifications = [
  { name: "Google AdWords / Google Ads Certification", issuer: "Google" },
  { name: "HubSpot Content Marketing Certification", issuer: "HubSpot" },
  { name: "HubSpot Email Marketing Certification", issuer: "HubSpot" },
  { name: "HubSpot Inbound Marketing Certification", issuer: "HubSpot" },
  { name: "Semrush SEO Certified", issuer: "Semrush" },
  { name: "Google Analytics Certification", issuer: "Google" },
] as const;
