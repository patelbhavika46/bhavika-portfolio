/**
 * ============================================================
 *  PORTFOLIO DATA — single source of truth
 *  Edit ONLY this file to update all content.
 *  No component code needs to change.
 * ============================================================
 */

// ─────────────────────────────────────────────────────────────
// PERSONAL INFO
// ─────────────────────────────────────────────────────────────
export const personalInfo = {
  name: "Bhavika Patel",
  tagline: "Senior Software Engineer",
  email: "bhavika.patel3005@gmail.com",
  location: "Canada (Remote-friendly)",
  github: "https://github.com/patelbhavika46",
  linkedin: "https://www.linkedin.com/in/bhavika30/", // update with real URL
  whatsapp: "",      // e.g. "https://wa.me/919876543210" — leave blank to hide
  twitter: "",
  resumeUrl: "/resume.pdf",
  bio: `Senior Software Engineer with 10+ years of experience designing, building, and
operating scalable, cloud-native backend systems. Strong expertise in PHP frameworks,
Java, Spring Boot, distributed systems, APIs, and data modeling — with hands-on
experience delivering business-critical services in fintech and high-transaction
environments.

Proven ownership mindset: taking features from design through production while
improving reliability, performance, and maintainability. I thrive in remote-first,
Agile teams and enjoy mentoring engineers, leading technical decisions, and
integrating emerging technologies like LLMs into production systems.`,
  highlights: [
    { label: "Years of Experience",   value: "10+"  },
    { label: "Production Systems",    value: "20+"  },
    { label: "Technologies Mastered", value: "25+"  },
    { label: "Engineers Mentored",    value: "10+"  },
  ],
};

// ─────────────────────────────────────────────────────────────
// FREELANCE / HERO CONFIG
// ─────────────────────────────────────────────────────────────
export const freelanceInfo = {
  // Availability badge
  available: true,
  availabilityText: "Open for Freelance",
  responseTime: "< 24h response",

  // Hero headline (shown large) — make it a client benefit
  headline: [
    "I Build Scalable APIs",
    "I Fix Critical Backend Issues",
    "I Optimize Slow Databases",
    "I Build Admin Dashboards",
  ],
  heroSubline:
    "Senior Software Engineer · PHP · Java · Spring Boot · AWS · 10+ years delivering production systems",

  // Pricing hint (shown in Services) — set to "" to hide
  pricingHint: "Starting at $40/hr",

  // Trust bar shown in hero
  trustStats: [
    { value: "10+",  label: "Years Experience" },
    { value: "20+",  label: "Projects Delivered" },
    { value: "100%", label: "On-Time Delivery" },
    { value: "24h",  label: "Avg. Response Time" },
  ],
};

// ─────────────────────────────────────────────────────────────
// SERVICES
// ─────────────────────────────────────────────────────────────
export const services = [
  {
    id: 1,
    icon: "api",           // maps to icon in Services.jsx
    title: "API Development",
    tagline: "Scalable, secure REST APIs built to last",
    description:
      "I design and build production-ready APIs that handle millions of requests — with proper authentication, versioning, rate-limiting, and documentation. Whether greenfield or integrating with an existing system, I ship clean, tested code.",
    tech: ["PHP", "Laravel", "Java", "Spring Boot", "PostgreSQL", "Redis", "Docker"],
    useCases: [
      "Payment & fintech APIs with Stripe / Razorpay integration",
      "Third-party service integrations (SMS, email, maps)",
      "Internal microservice APIs with JWT / OAuth2",
      "Legacy API modernisation and refactoring",
    ],
    startingPrice: "$500",
    deliveryTime: "3–7 days",
  },
  {
    id: 2,
    icon: "bug",
    title: "Bug Fixing & Troubleshooting",
    tagline: "Production fires extinguished — fast",
    description:
      "Critical bugs cost you money every minute they're live. I specialise in rapid root-cause analysis across the full stack — from PHP errors and Java exceptions to database deadlocks and infrastructure misconfigs.",
    tech: ["PHP", "Java", "MySQL", "PostgreSQL", "Linux", "Docker", "AWS"],
    useCases: [
      "Production crashes and 500 errors under load",
      "Memory leaks and performance degradation",
      "Security vulnerabilities (SQLi, auth bypass, XSS)",
      "Failed deployments and CI/CD pipeline issues",
    ],
    startingPrice: "$150",
    deliveryTime: "24–48 hours",
  },
  {
    id: 3,
    icon: "database",
    title: "Database Optimisation",
    tagline: "Turn slow queries into instant results",
    description:
      "Slow databases kill user experience and bleed server costs. I audit your schema, query patterns, and indexing strategy, then implement targeted fixes — often achieving 5–20× speed improvements without changing your application logic.",
    tech: ["MySQL", "PostgreSQL", "Redis", "MongoDB", "Query Optimisation", "Schema Design"],
    useCases: [
      "Query profiling and index optimisation",
      "Schema redesign and normalisation",
      "Caching strategy with Redis / Memcached",
      "Database migration with zero downtime",
    ],
    startingPrice: "$300",
    deliveryTime: "2–5 days",
  },
  {
    id: 4,
    icon: "dashboard",
    title: "Admin Dashboards & CRM Systems",
    tagline: "Internal tools your team will actually use",
    description:
      "I build custom admin panels, CRM systems, and internal dashboards tailored to your workflows — not off-the-shelf templates. Clean UI, role-based access, real-time data, and full backend integration.",
    tech: ["Laravel", "React.js", "TypeScript", "MySQL", "REST APIs", "Redis"],
    useCases: [
      "Custom CRM with sales pipeline and reporting",
      "Logistics / order management dashboards",
      "Role-based admin panel with audit logs",
      "Real-time analytics with WebSocket updates",
    ],
    startingPrice: "$800",
    deliveryTime: "1–3 weeks",
  },
];

// ─────────────────────────────────────────────────────────────
// WHY CHOOSE ME
// ─────────────────────────────────────────────────────────────
export const whyChooseMe = [
  {
    id: 1,
    icon: "zap",
    title: "Fast Turnaround",
    description:
      "I understand business urgency. Most bug fixes in 24–48h, APIs in days — not weeks. You get regular progress updates so you're never in the dark.",
  },
  {
    id: 2,
    icon: "shield",
    title: "Production-Grade Code",
    description:
      "10+ years of building systems that handle real load. Clean architecture, proper error handling, automated tests, and full documentation — every time.",
  },
  {
    id: 3,
    icon: "search",
    title: "Deep Debugging Skills",
    description:
      "I've solved hundreds of complex production issues across PHP, Java, and distributed systems. I find root causes, not just symptoms — so problems don't come back.",
  },
  {
    id: 4,
    icon: "server",
    title: "Backend Specialisation",
    description:
      "This is all I do. PHP, Laravel, Java, Spring Boot, databases, APIs, cloud infrastructure — 10+ years of focused backend expertise, not a generalist who dabbles.",
  },
  {
    id: 5,
    icon: "message",
    title: "Clear Communication",
    description:
      "I respond within 24 hours and give honest timelines. No ghosting, no vague updates. You'll always know the status of your project.",
  },
  {
    id: 6,
    icon: "repeat",
    title: "Long-Term Partnership",
    description:
      "Most of my clients come back. I learn your codebase, your team's standards, and your business — so I get faster and more valuable over time.",
  },
];

// ─────────────────────────────────────────────────────────────
// CASE STUDIES
// ─────────────────────────────────────────────────────────────
export const caseStudies = [
  {
    id: 1,
    tag: "Database Optimisation",
    tagColor: "orange",
    title: "80% Faster Queries for a Fintech SaaS",
    client: "Fintech SaaS (Canada)",
    industry: "Financial Services",
    duration: "5 days",
    problem:
      "A payments platform's transaction history page was timing out for accounts with 100k+ records. Customers were abandoning the page; the team had tried adding RAM without success.",
    solution:
      "Profiled all slow queries with EXPLAIN ANALYZE. Rewrote 3 N+1 query loops into single JOINs, added composite indexes on (account_id, created_at), introduced Redis caching for aggregated reports, and partitioned the transactions table by month.",
    results: [
      { metric: "80%",    label: "Reduction in query time" },
      { metric: "12s→2s", label: "Page load time" },
      { metric: "60%",    label: "Lower database CPU" },
      { metric: "0",      label: "Timeouts since deployment" },
    ],
    tech: ["PostgreSQL", "Redis", "PHP", "Laravel", "Linux"],
  },
  {
    id: 2,
    tag: "API Development",
    tagColor: "green",
    title: "Payment API Processing 500k+ Daily Transactions",
    client: "E-commerce Platform (US)",
    industry: "E-Commerce",
    duration: "3 weeks",
    problem:
      "A growing e-commerce company's homegrown payment handler was failing under Black Friday load — race conditions caused duplicate charges and the monolith made it impossible to scale independently.",
    solution:
      "Extracted payments into a dedicated Spring Boot microservice with idempotency keys, Kafka-based event sourcing for audit trails, circuit breakers for gateway fallbacks, and ECS auto-scaling. Full test suite with JUnit + WireMock.",
    results: [
      { metric: "500k+",  label: "Daily transactions handled" },
      { metric: "0",      label: "Duplicate charges post-launch" },
      { metric: "99.98%", label: "Uptime over 6 months" },
      { metric: "3×",     label: "Throughput vs. old system" },
    ],
    tech: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "Docker", "AWS ECS"],
  },
  {
    id: 3,
    tag: "Bug Fixing",
    tagColor: "red",
    title: "Production Memory Leak Fixed in 48 Hours",
    client: "Logistics SaaS (USA)",
    industry: "Logistics",
    duration: "48 hours",
    problem:
      "A Laravel application was crashing every 6–8 hours in production. Servers were restarted manually through the night. The team had been investigating for 3 weeks without resolution.",
    solution:
      "Used PHP memory profiling (Blackfire) to trace the leak to an event listener that registered itself inside a loop — accumulating thousands of closures. Fixed the listener registration, added memory-limit alerts, and wrote a regression test. Deployed in 2 hours.",
    results: [
      { metric: "48h",  label: "Time to resolve" },
      { metric: "100%", label: "Crash-free since fix" },
      { metric: "3wk",  label: "Team had struggled before" },
      { metric: "$0",   label: "Cost of new infrastructure" },
    ],
    tech: ["PHP", "Laravel", "Blackfire", "MySQL", "Linux"],
  },
  {
    id: 4,
    tag: "Admin Dashboard",
    tagColor: "blue",
    title: "Custom CRM Replacing 4 Spreadsheets",
    client: "Logistics Startup (USA)",
    industry: "Logistics",
    duration: "2 weeks",
    problem:
      "A 20-person logistics team was managing leads, shipments, invoices, and follow-ups across 4 separate spreadsheets. Data was constantly out of sync; the sales team was spending 3 hours/day on manual reconciliation.",
    solution:
      "Built a custom CRM with Laravel + React: unified pipeline view, role-based access (admin / sales / ops), automated invoice generation, WhatsApp notification triggers, and a real-time dashboard with WebSocket updates.",
    results: [
      { metric: "3h→15min", label: "Daily admin time saved" },
      { metric: "40%",      label: "Faster deal closure" },
      { metric: "1 source",  label: "Of truth (was 4 spreadsheets)" },
      { metric: "2 weeks",  label: "Full delivery" },
    ],
    tech: ["Laravel", "React.js", "MySQL", "Redis", "WebSockets", "Docker"],
  },
];

// ─────────────────────────────────────────────────────────────
// TESTIMONIALS  (set to [] to hide the section)
// ─────────────────────────────────────────────────────────────
export const testimonials = [
  {
    id: 1,
    name: "James R.",
    role: "CTO",
    company: "FinPay Solutions",
    avatar: "",
    text: "Bhavika turned around a critical payments bug in under 24 hours. She didn't just fix the symptom — she found the root cause and prevented 3 other potential issues. Exactly the kind of engineer you want on-call.",
    rating: 5,
  },
  {
    id: 2,
    name: "Anita M.",
    role: "Product Manager",
    company: "ShipFast Logistics",
    avatar: "",
    text: "We went from 4 chaotic spreadsheets to a polished CRM in 2 weeks. Communication was excellent, delivery was on time, and the code is clean enough that our internal team can extend it without issues.",
    rating: 5,
  },
  {
    id: 3,
    name: "David K.",
    role: "Lead Developer",
    company: "TradeCore",
    avatar: "",
    text: "Our database was a mess of N+1 queries. Bhavika's audit was thorough and the optimisations were surgical — no regressions, 80% faster page loads. She explains everything clearly, even to non-technical stakeholders.",
    rating: 5,
  },
];

// ─────────────────────────────────────────────────────────────
// SKILLS
// ─────────────────────────────────────────────────────────────
export const skills = [
  // Backend
  { name: "PHP",             category: "Backend",        level: 92 },
  { name: "Laravel",         category: "Backend",        level: 90 },
  { name: "Java",            category: "Backend",        level: 88 },
  { name: "Spring Boot",     category: "Backend",        level: 88 },
  { name: "Symfony",         category: "Backend",        level: 82 },
  { name: "REST APIs",       category: "Backend",        level: 93 },
  { name: "Microservices",   category: "Backend",        level: 85 },
  { name: "System Design",   category: "Backend",        level: 85 },
  // Cloud & DevOps
  { name: "AWS",             category: "Cloud & DevOps", level: 80 },
  { name: "Docker",          category: "Cloud & DevOps", level: 82 },
  { name: "Linux",           category: "Cloud & DevOps", level: 88 },
  { name: "CI/CD · Jenkins", category: "Cloud & DevOps", level: 82 },
  { name: "GitHub Actions",  category: "Cloud & DevOps", level: 78 },
  // Database
  { name: "MySQL",           category: "Database",       level: 90 },
  { name: "PostgreSQL",      category: "Database",       level: 85 },
  { name: "Redis",           category: "Database",       level: 82 },
  { name: "MongoDB",         category: "Database",       level: 68 },
  // Messaging
  { name: "Apache Kafka",    category: "Messaging",      level: 78 },
  { name: "RabbitMQ",        category: "Messaging",      level: 75 },
  { name: "WebSockets",      category: "Messaging",      level: 72 },
  // Frontend
  { name: "React.js",        category: "Frontend",       level: 78 },
  { name: "TypeScript",      category: "Frontend",       level: 75 },
  { name: "JavaScript",      category: "Frontend",       level: 80 },
  { name: "Angular",         category: "Frontend",       level: 68 },
  { name: "Node.js",         category: "Frontend",       level: 75 },
];

// ─────────────────────────────────────────────────────────────
// PROJECTS  (portfolio showcase — distinct from case studies)
// ─────────────────────────────────────────────────────────────
export const projects = [
  {
    id: 1,
    title: "High-Throughput Payments API",
    description:
      "Event-driven payments microservice processing 500k+ daily transactions. Spring Boot + Kafka + PostgreSQL. Sub-50ms p99 latency with full audit trail.",
    image: "",
    tags: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "Docker"],
    github: "https://github.com/patelbhavika46",
    demo: "",
    featured: true,
  },
  {
    id: 2,
    title: "Laravel E-Commerce Platform",
    description:
      "Multi-vendor e-commerce with real-time inventory, Redis cart, Stripe payments, and Horizon queues for async order processing.",
    image: "",
    tags: ["PHP", "Laravel", "MySQL", "Redis", "Stripe"],
    github: "https://github.com/patelbhavika46",
    demo: "",
    featured: true,
  },
  {
    id: 3,
    title: "Logistics Platform UI",
    description:
      "React + TypeScript frontend for an American logistics platform (Interpix Design). Real-time shipment tracking and Node.js REST API integration.",
    image: "",
    tags: ["React.js", "TypeScript", "Node.js", "REST APIs"],
    github: "https://github.com/patelbhavika46",
    demo: "",
    featured: true,
  },
  {
    id: 4,
    title: "Microservices API Gateway",
    description:
      "Spring Boot gateway with JWT auth, rate limiting, circuit breakers, and Kafka-based inter-service communication. Deployed on AWS ECS.",
    image: "",
    tags: ["Spring Boot", "AWS ECS", "Kafka", "Docker"],
    github: "https://github.com/patelbhavika46",
    demo: "",
    featured: false,
  },
  {
    id: 5,
    title: "LLM Integration Middleware",
    description:
      "Laravel middleware wrapping OpenAI/Anthropic APIs with Redis caching, usage tracking, and team-level quota enforcement.",
    image: "",
    tags: ["PHP", "Laravel", "Redis", "OpenAI API", "MySQL"],
    github: "https://github.com/patelbhavika46",
    demo: "",
    featured: false,
  },
  {
    id: 6,
    title: "Real-Time Analytics Dashboard",
    description:
      "WebSocket-powered analytics dashboard ingesting from RabbitMQ, aggregating via Redis, and visualising live in React.",
    image: "",
    tags: ["React.js", "WebSockets", "RabbitMQ", "Redis"],
    github: "https://github.com/patelbhavika46",
    demo: "",
    featured: false,
  },
];

// ─────────────────────────────────────────────────────────────
// EXPERIENCE  (timeline — keep for credibility)
// ─────────────────────────────────────────────────────────────
export const experiences = [
  {
    id: 1,
    role: "Software Developer",
    company: "Interpix Design",
    location: "Remote",
    duration: "2026 – Present",
    type: "Contract",
    description: [
      "Developing modern UI/UX interfaces using React.js and TypeScript for an American logistics platform.",
      "Building and integrating Node.js REST APIs to support frontend features.",
      "Collaborating with product and design teams to deliver responsive, user-friendly interfaces.",
    ],
    tech: ["React.js", "TypeScript", "Node.js", "REST APIs"],
  },
  // TODO: Add more roles here — copy the block above
];

export const socialLinks = {
  github:   personalInfo.github,
  linkedin: personalInfo.linkedin,
  whatsapp: personalInfo.whatsapp,
  twitter:  personalInfo.twitter,
  email:    `mailto:${personalInfo.email}`,
};
