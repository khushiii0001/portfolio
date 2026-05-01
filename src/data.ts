type HeroBioSegment = { text: string; bold?: boolean; accent?: boolean };

export const portfolioData = {
  basics: {
    name: "Sarthak Sharma",
    title: "AI Engineer",
    /** Short line under the glowing title (reference-style). */
    tagline: "Enthusiastic builder shipping AI systems, full-stack apps, and on-chain products.",
    email: "sarthak.dev67@gmail.com",
    phone: "9650306378",
    /** Square headshot in `public/` (served at site root). */
    avatarSrc: "/profile.jpeg",
    /** PDF or Drive link; empty hides the Resume button. */
    resumeUrl: "/Sarthak_AI_Ml.pdf",
    links: {
      github: "https://github.com/23f3004414",
      linkedin: "https://www.linkedin.com/in/sarthak-sharma-3511731a7/"
    },
    summary: "Architecting high-performance AI systems and scalable infrastructure. Specializing in multimodal LLMs, real-time data pipelines, and intelligent agents that solve complex engineering challenges at scale.",
    exploring: "Currently exploring: Agentic AI systems, Multimodal LLM optimizations, and high-frequency real-time data pipelines.",
    stats: ["4 Roles", "6 Projects", "2+ Years"],
    /** Two paragraphs; use `bold` / `accent` (cyan) on key phrases like the reference. */
    heroBio: [
      [
        { text: "I build " },
        { text: "full-stack and AI-driven software", bold: true },
        {
          text: "from multimodal content platforms (QALA) and real-time data systems to healthcare apps and "
        },
        { text: "Web3 protocols", bold: true },
        { text: " on Polygon and Algorand." }
      ],
      [
        { text: "Focused on " },
        { text: "performance, reliability, and clear system design", bold: true },
        { text: "; recent work includes sub-second pipelines, 100+ concurrent API flows, and production deploys on " },
        { text: "Vercel", accent: true },
        { text: " and " },
        { text: "AWS", accent: true },
        { text: "." }
      ]
    ] as HeroBioSegment[][]
  },
  aboutStats: [
    { label: "OPEN SOURCE PRs", value: "10+", icon: "🚀" },
    { label: "ENTERPRISE PROJECTS", value: "4+", icon: "💻" },
    { label: "ACTIVE LISTINGS", value: "500+", icon: "👥" },
    { label: "EVENTS/MIN", value: "10K+", icon: "⚡" }
  ],
  whatIDo: [
    "Architect and deploy Multimodal LLM platforms using Gemini 2.0 Flash",
    "Build real-time RAG agents with LangChain, FAISS, and vector databases",
    "Engineer high-frequency data pipelines processing 10,000+ events/min",
    "Develop secure Web3 protocols and smart contracts on Polygon",
    "Optimize full-stack system architectures for sub-second latency"
  ],
  skills: {
    "GENERATIVE AI & AGENTS": ["LLMs / Gemini 2.0 Flash", "Agentic RAG / LangChain", "Vector DBs (FAISS)", "Prompt Eng. / Optimization", "Computer Vision / NLP"],
    "FULL-STACK ENGINEERING": ["Node.js / Express", "Python / FastAPI", "React / Next.js", "TypeScript", "WebSockets / Real-time"],
    "CLOUD & DEVOPS": ["AWS / GCP", "Docker / Containerization", "Git / CI/CD Pipelines", "PostgreSQL / MongoDB", "Redis / Data Pipelines"]
  },
  /** Icon grid uses Simple Icons CDN: https://simpleicons.org — `slug` must match their slug. */
  skillShowcase: {
    title: "My Skills",
    subtitle: "The bread and butter of my work",
    icons: [
      { label: "TypeScript", slug: "typescript" },
      { label: "JavaScript", slug: "javascript" },
      { label: "Python", slug: "python" },
      { label: "React", slug: "react" },
      { label: "Next.js", slug: "nextdotjs" },
      { label: "Node.js", slug: "nodedotjs" },
      { label: "FastAPI", slug: "fastapi" },
      { label: "MongoDB", slug: "mongodb" },
      { label: "PostgreSQL", slug: "postgresql" },
      { label: "Firebase", slug: "firebase" },
      { label: "Tailwind CSS", slug: "tailwindcss" },
      { label: "HTML5", slug: "html5" },
      { label: "CSS3", slug: "css3" },
      { label: "Docker", slug: "docker" },
      { label: "AWS", slug: "amazonaws" },
      { label: "Git", slug: "git" },
      { label: "GitHub", slug: "github" },
      { label: "Solidity", slug: "solidity" },
      { label: "Polygon", slug: "polygon" },
      { label: "Algorand", slug: "algorand" },
      { label: "Vercel", slug: "vercel" }
    ]
  },
  experience: [
    {
      company: "NCRTC",
      role: "Software Engineer Intern",
      duration: "2025 - 2026",
      description: "Core Systems Optimization",
      highlights: [
        "Achieved 2x performance improvement in core systems",
        "Reduced manual processes by 60% through automation",
        "Optimized data pipelines for large-scale operations"
      ],
      impact: "Significantly improved core system performance and operational efficiency."
    },
    {
      company: "FnF Co-Living",
      role: "Full Stack Developer",
      duration: "2025",
      description: "Platform Development & Scaling",
      highlights: [
        "Developed and managed a platform with 500+ active listings",
        "Optimized database architecture resulting in 35% faster queries"
      ],
      impact: "Scaled platform capacity and improved database query performance by 35%."
    }
  ],
  projectsSection: {
    title: "Featured Works",
    subtitle: "Showcasing innovation and expertise across AI, full-stack, and Web3."
  },
  /** Projects with `links.live` show an embedded iframe; otherwise `previewImage` or the stat fallback. */
  projects: [
    {
      name: "LearnForge",
      urlBar: "learnforge-wine.vercel.app",
      previewImage: "",
      summary:
        "AI-powered educational application built for creating, managing, and taking interactive quizzes and flashcards generated from user-uploaded study materials.",
      description:
        "LearnForge acts as an automated tutor that solves the 'blank page problem' for students by instantly converting raw, messy study materials (PDFs, images, docs) into structured study sets. Built with Next.js and Supabase, it leverages OpenAI and Gemini to process documents, extract context, and generate highly interactive quizzes and flashcards, all wrapped in a polished Tailwind and Radix UI frontend.",
      tags: ["AI", "EdTech", "Next.js", "Full Stack"],
      stats: [
        { label: "AI ENGINE", value: "OpenAI + Gemini", icon: "🧠" },
        { label: "UI", value: "Radix UI", icon: "✨" },
        { label: "DB & AUTH", value: "Supabase", icon: "🗄️" },
        { label: "FRAMEWORK", value: "Next.js", icon: "▲" }
      ],
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "OpenAI", "Gemini", "Radix UI"],
      links: {
        live: "https://learnforge-wine.vercel.app/"
      }
    },
    {
      name: "RETAIN AI",
      urlBar: "retain-ai-eight.vercel.app",
      previewImage: "",
      summary:
        "Production-oriented MVP for salons and barbershops: recover missed-call leads, answer FAQs by text, send booking links, and alert owners on hot leads.",
      description:
        "A multi-tenant SaaS application designed to manage inbound SMS, missed-call text-backs, and AI-driven FAQ responses using Gemini. Features include custom routing via Twilio, dynamic tool selection for booking and owner alerts, comprehensive conversation logging, and a dedicated dashboard for analytics and lead pipeline management.",
      tags: ["SaaS", "AI", "Next.js", "Supabase"],
      stats: [
        { label: "ROUTING", value: "Twilio", icon: "📞" },
        { label: "AI", value: "Gemini", icon: "🧠" },
        { label: "DB", value: "Supabase", icon: "🗄️" },
        { label: "UI", value: "Next.js", icon: "▲" }
      ],
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Twilio", "Gemini AI"],
      links: {
        live: "https://retain-ai-eight.vercel.app/"
      }
    },
    {
      name: "QALA",
      urlBar: "artisian.vercel.app",
      previewImage: "",
      summary:
        "Full-stack AI platform that turns product images and metadata into descriptions, pricing insights, and marketing content—built for real-time, high-volume content workflows.",
      description:
        "QALA automates end-to-end product content generation so teams are not stuck in manual copywriting. The system ingests multimodal inputs through dynamic React forms, runs a modular FastAPI pipeline with async request handling for concurrency, and returns structured outputs to the UI in real time. Engineering focus: cutting pipeline latency from roughly 45 minutes to under 3 seconds (~900x), supporting 100+ concurrent requests, and keeping the architecture API-driven and easy to extend.",
      tags: ["AI", "Full Stack", "FastAPI", "Production"],
      stats: [
        { label: "LATENCY", value: "<3s", icon: "⚡" },
        { label: "SPEEDUP", value: "~900x", icon: "🚀" },
        { label: "CONCURRENT", value: "100+", icon: "👥" },
        { label: "DATA STORE", value: "MongoDB", icon: "🗄️" }
      ],
      tech: ["React.js", "FastAPI", "MongoDB", "AWS"],
      links: {
        live: "https://artisian.vercel.app/"
      }
    },
    {
      name: "Resilient Aid",
      urlBar: "resilient-aid.vercel.app",
      previewImage: "",
      summary:
        "Decentralized aid distribution on Polygon: transparent fund flows, smart-contract validation, and fraud-resistant allocation (including voucher-style flows for weaker connectivity).",
      description:
        "Resilient Aid uses Solidity smart contracts and an integration layer to track and validate aid disbursements on-chain. The design targets security (e.g., double-spend prevention), reliability across transaction lifecycles, and operational transparency. Simulated and test flows demonstrated handling on the order of $50K+ in transaction volume while keeping integrity guarantees explicit in contract logic.",
      tags: ["Web3", "Solidity", "Polygon", "Security"],
      stats: [
        { label: "VOLUME (SIM.)", value: "$50K+", icon: "💰" },
        { label: "NETWORK", value: "Polygon", icon: "⛓️" },
        { label: "FOCUS", value: "Anti-fraud", icon: "🔒" },
        { label: "UI", value: "Next.js", icon: "▲" }
      ],
      tech: ["Polygon", "Solidity", "Next.js", "Web3.js"],
      links: {
        live: "https://resilient-aid.vercel.app/"
      }
    },
    {
      name: "VeriDegree",
      urlBar: "veri-degree.vercel.app",
      previewImage: "",
      summary:
        "Decentralized academic credentials on Algorand: institutions mint non-transferable soulbound-style assets, students prove qualifications with zero-knowledge proofs, and verifiers get instant checks without exposing full transcripts.",
      description:
        "VeriDegree is framed as a protocol for academic trust—not a generic blockchain demo. Universities validate degree data and mint secure smart assets; students claim credentials and generate ZK-proofs for selective disclosure; recruiters verify via QR or hash in seconds. The stack emphasizes tamper resistance, privacy-preserving verification, and a gasless-style experience where institutions cover costs for a smoother Web2.5 UX.",
      tags: ["Web3", "Algorand", "Zero-knowledge", "Credentials"],
      stats: [
        { label: "CREDENTIALS", value: "SBT-style", icon: "🎓" },
        { label: "NETWORK", value: "Algorand", icon: "⛓️" },
        { label: "PRIVACY", value: "ZK proofs", icon: "🔐" },
        { label: "UX", value: "Gasless path", icon: "⚡" }
      ],
      tech: ["Algorand", "Smart assets / SBTs", "Zero-knowledge proofs", "React", "Node.js"],
      links: {
        live: "https://veri-degree.vercel.app/"
      }
    },
    {
      name: "Real-Time Stock Arbitrage System",
      urlBar: "huggingface.co/spaces/shreydotcom/arbitrage",
      previewImage: "",
      summary:
        "Backend-heavy system that ingests live market streams, processes high-throughput exchange data, and surfaces arbitrage signals with sub-second latency.",
      description:
        "Built as a Node.js and Python hybrid with an event-driven design, this project connects to multiple exchange feeds and runs a continuous ingestion → processing → signal-detection loop. Challenges included sustaining 10,000+ events per minute, minimizing delay in signal generation, and keeping the pipeline reliable under streaming load. REST and WebSocket-style ingestion patterns feed a processing engine tuned for low latency and scalable throughput.",
      tags: ["Real-time", "FinTech", "Data pipelines"],
      stats: [
        { label: "EVENTS/MIN", value: "10,000+", icon: "📈" },
        { label: "LATENCY", value: "Sub-second", icon: "⚡" },
        { label: "EXCHANGES", value: "5+", icon: "🏦" },
        { label: "STACK", value: "Node + Python", icon: "🧩" }
      ],
      tech: ["Node.js", "Python", "MongoDB", "WebSockets"],
      links: {
        live: "https://huggingface.co/spaces/shreydotcom/arbitrage"
      }
    },
    {
      name: "LuxEstate",
      urlBar: "luxestatee.netlify.app",
      previewImage: "",
      summary:
        "Full-stack real estate platform for property listings, advanced search and filtering, and responsive browsing—with auth-backed listing management.",
      description:
        "LuxEstate pairs a responsive React front end with Node.js and Express REST APIs and MongoDB for persistence. The focus was fast filtering over growing listing data (indexed queries and tuned API paths), consistent sub-100ms-style responsiveness goals at the API layer (reported ~40% improvement through query and backend optimization), and a polished mobile-first UI for search and detail views.",
      tags: ["Full Stack", "Real estate", "MongoDB"],
      stats: [
        { label: "API PERF", value: "~+40%", icon: "📊" },
        { label: "STACK", value: "MERN-style", icon: "🧱" },
        { label: "HOSTING", value: "Netlify + AWS", icon: "☁️" },
        { label: "UX", value: "Responsive", icon: "📱" }
      ],
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "AWS"],
      links: {
        live: "https://luxestatee.netlify.app/"
      }
    },
    {
      name: "HealthVerse",
      urlBar: "github.com/23f3004414/HealthVerse",
      previewImage: "",
      summary:
        "Healthcare web app for appointment booking and dashboards, combining FastAPI services with Firebase for real-time sync across clients.",
      description:
        "HealthVerse coordinates user actions through REST APIs while Firestore keeps dashboards and booking state in sync in near real time. The work centered on efficient API design, clean separation between React UI and backend workflows, and trustworthy real-time updates without sacrificing consistency when mixing REST and live database listeners.",
      tags: ["Healthcare", "Real-time", "FastAPI"],
      stats: [
        { label: "SYNC", value: "Firestore", icon: "🔔" },
        { label: "API", value: "FastAPI", icon: "⚙️" },
        { label: "FRONTEND", value: "React", icon: "⚛️" },
        { label: "FOCUS", value: "Bookings", icon: "📅" }
      ],
      tech: ["React.js", "FastAPI", "Firebase"],
      links: {
        code: "https://github.com/23f3004414/HealthVerse"
      }
    }
  ],
  education: [
    {
      institution: "Delhi Skill and Entrepreneurship University",
      degree: "B.Tech — Computer Science",
      duration: "2023 - 2027",
      icon: "🎓"
    },
    {
      institution: "Indian Institute of Technology Madras",
      degree: "BS — Data Science",
      duration: "",
      icon: "🎓"
    },
    {
      institution: "Technical Community",
      degree: "Vice President (50+ Members)",
      duration: "Leadership",
      icon: "👥"
    },
    {
      institution: "National Hackathon",
      degree: "Finalist",
      duration: "Competition",
      icon: "🏆"
    },
    {
      institution: "Open Source",
      degree: "10+ Merged PRs",
      duration: "Contribution",
      icon: "💻"
    }
  ],
  achievements: [
    {
      title: "Community Leadership",
      subtitle: "Vice President",
      description: "Led a technical community of 50+ members, organizing events and fostering collaborative learning.",
      icon: "👥"
    },
    {
      title: "Hackathon Excellence",
      subtitle: "National Finalist",
      description: "Recognized as a finalist in a major national hackathon for building innovative technical solutions.",
      icon: "🏆"
    },
    {
      title: "Open Source Impact",
      subtitle: "Active Contributor",
      description: "Consistently contributing to open source projects with 10+ merged Pull Requests in major repositories.",
      icon: "💻"
    }
  ]
};
