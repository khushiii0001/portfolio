type HeroBioSegment = { text: string; bold?: boolean; accent?: boolean };

export const portfolioData = {
  basics: {
    name: "Khushi Sharma",
    title: "Software Development Engineer",
    /** Short line under the glowing title (reference-style). */
    tagline: "",
    email: "work.khushix@gmail.com",
    phone: "+91-9910178919",
    /** Square headshot in `public/` (served at site root). */
    avatarSrc: "/photo.jpg",
    /** PDF or Drive link; empty hides the Resume button. */
    resumeUrl: "",
    links: {
      github: "https://github.com/khushiii0001",
      linkedin: "https://linkedin.com/in/khushi01"
    },
    summary: "Proven ability to architect and deliver end-to-end technical solutions, communicate complex systems to stakeholders, and rapidly prototype integrations under real-world constraints. Experienced in REST APIs, cloud infrastructure (AWS), LLMs, RAG pipelines, and full-stack development — with a track record of directly improving business metrics by up to 45%.",
    exploring: "Currently exploring: Generative AI, RAG workflows, Tool Calling, and Distributed Backend Architectures.",
    stats: ["2 Roles", "8 Projects", "SDE-1 @ Paisabazaar"],
    /** Two paragraphs; use `bold` / `accent` (cyan) on key phrases like the reference. */
    heroBio: [
      [
        { text: "Proven ability to architect and deliver end-to-end technical solutions.", bold: true }
      ],
      [
        { text: "Currently working as a " },
        { text: "Software Development Engineer-1 at Paisabazaar", bold: true },
        { text: " and previously an " },
        { text: "SDE Intern at Amazon", bold: true },
        { text: ", I focus on building high-performance backend systems, REST APIs, and robust cloud infrastructure (AWS)." }
      ],
      [
        { text: "Experienced in designing secure middleware layers (API Shield), real-time system monitoring, and implementing intelligent " },
        { text: "agentic workflows, RAG pipelines, and tool calling", accent: true },
        { text: "." }
      ]
    ] as HeroBioSegment[][]
  },
  aboutStats: [
    { label: "BACKEND EFFICIENCY", value: "+45%", icon: "⚡" },
    { label: "INTEGRATION TIME", value: "-40%", icon: "⏱️" },
    { label: "PLATFORM SECURITY", value: "+60%", icon: "🛡️" },
    { label: "CODEKAZE RANK", value: "Top 2.5%", icon: "🏆" }
  ],
  whatIDo: [
    "Architect and deliver scalable backend APIs and database integrations (MySQL, Cassandra, Redis)",
    "Design and deploy secure middleware layers for authentication, rate limiting, and protection",
    "Deploy real-time health monitoring systems via AWS CloudWatch with custom metrics and alarms",
    "Build full-stack applications integrating modern UI with robust backend architectures",
    "Implement agentic workflows, RAG pipelines, and prompt engineering solutions"
  ],
  skills: {
    "GENERATIVE AI & AGENTS": ["LLMs / RAG Pipelines", "Vector Databases", "Prompt Engineering", "AI Agents / Tool Calling"],
    "FULL-STACK ENGINEERING": ["Java / Spring Boot", "Golang / Python / C++", "MySQL / Cassandra / Redis", "MongoDB / Kafka / Node.js", "React.js / JavaScript / TypeScript"],
    "CLOUD & DEVOPS": ["AWS CloudWatch / IAM / Services", "Docker / Containerization", "Git / CI/CD Pipelines"]
  },
  /** Icon grid uses Simple Icons CDN: https://simpleicons.org — `slug` must match their slug. */
  skillShowcase: {
    title: "My Skills",
    subtitle: "The bread and butter of my work",
    icons: [
      { label: "C++", slug: "cplusplus" },
      { label: "Java", slug: "openjdk" },
      { label: "Python", slug: "python" },
      { label: "Go", slug: "go" },
      { label: "MySQL", slug: "mysql" },
      { label: "Cassandra", slug: "apachecassandra" },
      { label: "Redis", slug: "redis" },
      { label: "MongoDB", slug: "mongodb" },
      { label: "Apache Kafka", slug: "apachekafka" },
      { label: "AWS", slug: "amazonaws" },
      { label: "React", slug: "react" },
      { label: "JavaScript", slug: "javascript" },
      { label: "TypeScript", slug: "typescript" },
      { label: "Node.js", slug: "nodedotjs" },
      { label: "Spring Boot", slug: "springboot" },
      { label: "Docker", slug: "docker" },
      { label: "Git", slug: "git" },
      { label: "GitHub", slug: "github" }
    ]
  },
  experience: [
    {
      company: "Paisabazaar",
      role: "Software Development Engineer-1",
      duration: "June 2025 - Present",
      description: "Scale & Backend Integration",
      highlights: [
        "Architected and delivered scalable integration modules for onboarding lending partners (MySQL, Cassandra, Redis), reducing integration time by 40% and improving backend efficiency by 45%.",
        "Built and presented personalized loan product dashboards with real-time analytics directly to business stakeholders, improving partner CTR by 25%.",
        "Designed and deployed API Shield, a secure middleware layer for REST API authentication, rate limiting, and input validation, strengthening platform security by 60%."
      ],
      impact: "Reduced integration onboarding time by 40%, boosted backend efficiency by 45%, and enhanced platform security by 60%."
    },
    {
      company: "Amazon",
      role: "Software Development Engineer Intern",
      duration: "Jan 2025 - June 2025",
      description: "Cloud Services & Monitoring",
      highlights: [
        "Delivered a backend REST API for automating document uploads to AWS Alexandria, increasing document processing efficiency by 40%.",
        "Deployed real-time system health monitoring via AWS CloudWatch (custom metrics, dashboards, alarms), expanding monitoring coverage by 50% for faster incident response.",
        "Led collaborative WebLab A/B testing across engineering and ops teams, increasing shipping service coverage to 80% and reducing MTTR by 30 minutes."
      ],
      impact: "Sped up document uploads by 40%, expanded monitoring coverage by 50%, and cut incident resolution MTTR by 30 minutes."
    }
  ],
  projectsSection: {
    title: "Featured Works",
    subtitle: "Showcasing innovation and expertise across AI and full-stack engineering."
  },
  /** Projects with `links.live` show an embedded iframe; otherwise `previewImage` or the stat fallback. */
  projects: [
    {
      name: "AI Knowledge Assistant",
      urlBar: "github.com/khushiii0001/Dual-Mode-Agentic-RAG-Chatbot",
      previewImage: "",
      summary:
        "End-to-end AI-powered knowledge assistant utilizing RAG, vector databases, and LLMs to provide context-aware answers from enterprise documents.",
      description:
        "Designed and built an intelligent agentic workflow with routing, tool calling, and semantic search. It dynamically retrieves information from corporate knowledge bases, drastically reducing hallucinations while delivering highly accurate, domain-specific responses.",
      tags: ["AI", "RAG", "Vector DB", "LLM"],
      stats: [
        { label: "WORKFLOW", value: "Agentic", icon: "⚙️" },
        { label: "SEARCH", value: "Semantic", icon: "🔍" },
        { label: "DATABASE", value: "Vector DB", icon: "🗄️" },
        { label: "ROUTING", value: "Intelligent", icon: "🔀" }
      ],
      tech: ["React.js", "Node.js", "RAG", "Vector Databases", "LLMs", "Tool Calling"],
      links: {
        code: "https://github.com/khushiii0001/Dual-Mode-Agentic-RAG-Chatbot"
      }
    },
    {
      name: "AI Stock Assistant",
      urlBar: "github.com/khushiii0001/AI-Stock-Assistant",
      previewImage: "",
      summary:
        "Intelligent investment assistant that interprets queries and dynamically retrieves stock prices, company fundamentals, and market trends.",
      description:
        "Implemented an agent-based architecture with automated tool selection and real-time data retrieval. Built a single natural language interface capable of conducting end-to-end stock analysis, trend monitoring, and market research.",
      tags: ["AI Agent", "FinTech", "Data Retrieval", "LLM"],
      stats: [
        { label: "ARCH", value: "Agent-based", icon: "🧩" },
        { label: "DATA", value: "Real-time", icon: "📈" },
        { label: "TOOLS", value: "Auto-select", icon: "🔧" },
        { label: "INTERFACE", value: "Natural Lang", icon: "💬" }
      ],
      tech: ["React.js", "Node.js", "AI Agent", "Tool Calling", "Financial APIs", "LLMs"],
      links: {
        code: "https://github.com/khushiii0001/AI-Stock-Assistant"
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
      urlBar: "github.com/khushiii0001/HealthVerse",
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
        code: "https://github.com/khushiii0001/HealthVerse"
      }
    }
  ],
  education: [
    {
      institution: "Netaji Subhash University of Technology, New Delhi",
      degree: "B.Tech — Computer Science and Engineering",
      duration: "2021 - 2025 (CGPA: 8.5)",
      icon: "🎓"
    }
  ],
  achievements: [
    {
      title: "Competitive Programming",
      subtitle: "CODEKAZE Rank",
      description: "Achieved All India Rank (AIR) 2,472 at CODEKAZE among 100,000+ candidates.",
      icon: "🏆"
    },
    {
      title: "Science Olympiad",
      subtitle: "National Science Olympiad",
      description: "Earned Silver Medal in the National Science Olympiad (NSO).",
      icon: "🥈"
    }
  ]
};
