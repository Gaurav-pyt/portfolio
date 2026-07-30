export interface Project {
  id: string;
  title: string;
  category: 'AI & Agents' | 'Full Stack' | 'Database / Java';
  description: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  architecture: string;
  githubUrl?: string;
  liveUrl?: string;
  image: string;
  badge?: string;
}

export interface SkillCategory {
  category: string;
  iconName: string;
  skills: { name: string; level: number; icon?: string; highlighted?: boolean }[];
}

export interface Certificate {
  id: string;
  title: string;
  organization: string;
  issueDate?: string;
  description: string;
  image: string;
  downloadUrl: string;
  badge: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  mode: string;
  duration: string;
  period: string;
  responsibilities: string[];
  technologies: string[];
  isCurrent?: boolean;
}

export interface EducationItem {
  institution: string;
  degree: string;
  branch: string;
  period: string;
  description: string;
  highlights: string[];
}

export const PORTFOLIO_DATA = {
  personalInfo: {
    name: "Gaurav Hooda",
    tagline: "AI Agentic Developer & Full Stack Engineer",
    titles: [
      "AI Agentic Developer",
      "Full Stack Developer",
      "B.Tech CSE Student",
      "LangGraph & RAG Specialist"
    ],
    bio: "I build AI-powered applications, intelligent automation systems, and modern web experiences using Large Language Models, AI Agents, LangChain, LangGraph, and Full Stack technologies.",
    detailedAbout: `I am a passionate Computer Science Engineering student at Uttaranchal University with strong interests in Artificial Intelligence, AI Agents, Intelligent Automation, and Full Stack Development.

Currently working as an AI Agentic Development Intern at Scalezix Ventures LLP where I build AI Agents, Retrieval-Augmented Generation (RAG) systems, LLM-powered applications, automation workflows, and intelligent software solutions.

Previously completed an Artificial Intelligence Internship at InternsElite involving industrial training, live AI projects, and internship certification.

I enjoy solving real-world problems through software development while continuously learning emerging AI technologies.`,
    university: "Uttaranchal University",
    degree: "Bachelor of Technology (B.Tech)",
    branch: "Computer Science Engineering",
    location: "Dehradun, India",
    email: "azadgaurav4@gmail.com",
    github: "https://github.com/Gaurav-pyt/portfolio",
    linkedin: "https://linkedin.com",
    resumeUrl: "#resume-modal",
  },

  stats: [
    { label: "Days AI Internship", value: "45+", suffix: "" },
    { label: "AI Tech & Frameworks", value: "8+", suffix: "" },
    { label: "Projects Completed", value: "4", suffix: "+" },
    { label: "Industry Internships", value: "2", suffix: "" },
  ],

  experiences: [
    {
      id: "scalezix",
      company: "Scalezix Ventures LLP",
      position: "AI Agentic Development Intern",
      mode: "Remote",
      duration: "45 Days",
      period: "Present",
      isCurrent: true,
      technologies: ["LangChain", "LangGraph", "OpenAI API", "RAG", "Python", "FastAPI", "Vector DB"],
      responsibilities: [
        "Build Autonomous AI Agents capable of reasoning, state management, and multi-step task execution",
        "Develop LangChain & LangGraph Workflows for complex enterprise automation and multi-agent coordination",
        "OpenAI API Integration & Fine-Tuning for high precision domain-specific responses",
        "Implement Retrieval Augmented Generation (RAG) pipelines using Vector Databases (Chroma/Pinecone)",
        "Prompt Engineering & System Prompt optimization to guarantee reproducible output formatting",
        "Build End-to-End AI Workflow Automations and REST API integrations for client applications",
        "Write comprehensive API documentation and contribute to product development cycles"
      ]
    },
    {
      id: "internselite",
      company: "InternsElite",
      position: "Artificial Intelligence Intern",
      mode: "Remote / Hybrid",
      duration: "June 2025 – August 2025",
      period: "June 2025 - August 2025",
      isCurrent: false,
      technologies: ["Python", "Machine Learning", "AI Fundamentals", "Neural Networks", "NLP"],
      responsibilities: [
        "Comprehensive Artificial Intelligence & Machine Learning Industrial Training",
        "Engineered live AI hands-on major & minor industrial projects under senior mentorship",
        "Practical AI Development including dataset preprocessing, model evaluation, and inference pipelines",
        "Mastered Artificial Intelligence core concepts, neural networks, and modern AI paradigms",
        "Earned top-tier Internship Certification and Industrial Training Completion honors"
      ]
    }
  ] as ExperienceItem[],

  education: {
    institution: "Uttaranchal University",
    degree: "Bachelor of Technology (B.Tech)",
    branch: "Computer Science Engineering",
    period: "2022 - 2026",
    description: "Pursuing rigorous coursework in Computer Science Engineering with a dedicated focus on Artificial Intelligence, Data Structures, Algorithms, Software Engineering, and Database Management Systems.",
    highlights: [
      "Specialized coursework in AI, Data Structures & Algorithms, Systems Design",
      "Active participant in tech hackathons & AI development workshops",
      "Consistently high academic standing in core computer science modules"
    ]
  } as EducationItem,

  skills: [
    {
      category: "Artificial Intelligence",
      iconName: "Bot",
      skills: [
        { name: "OpenAI API", level: 95, highlighted: true },
        { name: "LangChain", level: 92, highlighted: true },
        { name: "LangGraph", level: 90, highlighted: true },
        { name: "AI Agents", level: 95, highlighted: true },
        { name: "Prompt Engineering", level: 95, highlighted: true },
        { name: "RAG (Retrieval Augmented Generation)", level: 90, highlighted: true },
        { name: "Vector Database", level: 88, highlighted: true },
        { name: "LLM Integration", level: 92, highlighted: true },
      ]
    },
    {
      category: "Programming Languages",
      iconName: "Code2",
      skills: [
        { name: "Python", level: 92, highlighted: true },
        { name: "Java", level: 88, highlighted: true },
        { name: "JavaScript", level: 90, highlighted: true },
        { name: "C", level: 82, highlighted: false },
      ]
    },
    {
      category: "Frontend",
      iconName: "Layout",
      skills: [
        { name: "React", level: 92, highlighted: true },
        { name: "Tailwind CSS", level: 95, highlighted: true },
        { name: "HTML5", level: 95, highlighted: false },
        { name: "CSS3", level: 90, highlighted: false },
      ]
    },
    {
      category: "Backend",
      iconName: "Server",
      skills: [
        { name: "Node.js", level: 85, highlighted: true },
        { name: "Express.js", level: 85, highlighted: true },
      ]
    },
    {
      category: "Database",
      iconName: "Database",
      skills: [
        { name: "MongoDB", level: 86, highlighted: true },
        { name: "MySQL", level: 85, highlighted: true },
      ]
    },
    {
      category: "Tools & Deployment",
      iconName: "Wrench",
      skills: [
        { name: "Git", level: 90, highlighted: true },
        { name: "GitHub", level: 92, highlighted: true },
        { name: "VS Code", level: 95, highlighted: false },
        { name: "Postman", level: 88, highlighted: false },
        { name: "Vercel", level: 90, highlighted: false },
      ]
    }
  ] as SkillCategory[],

  projects: [
    {
      id: "ai-bi-platform",
      title: "AI Business Intelligence Platform",
      category: "AI & Agents",
      badge: "Featured AI Project",
      description: "An enterprise AI platform that seamlessly connects databases, spreadsheets, CRMs, and REST APIs to generate real-time business insights, predictive forecasts, anomaly detection, interactive dashboards, and automated executive summary reports.",
      longDescription: "Built with React, Node.js, MongoDB, and OpenAI API, this platform transforms raw tabular and relational data into actionable executive intelligence. It uses specialized AI reasoning agents to automatically query databases, calculate key metrics, run anomaly detection algorithms, and draft natural language business briefings.",
      technologies: ["React", "Node.js", "MongoDB", "OpenAI API", "Tailwind CSS", "Recharts", "Express.js"],
      features: [
        "Multi-source Data Connectors (SQL, MongoDB, CSV, CRM APIs)",
        "Automated Natural Language Business Insight & Anomaly Detection",
        "Executive PDF & Interactive Dashboard Generation",
        "Conversational Query Assistant ('Ask Your Data')",
        "Real-time Predictive Forecasting Engine"
      ],
      architecture: "Client (React + Recharts) ➔ Node.js Middleware API ➔ Vector Store & OpenAI GPT-4o Agent ➔ MongoDB Analytics DB",
      image: "/assets/ai_bi_platform.svg"
    },
    {
      id: "ai-agent-automation",
      title: "AI Agent Automation Platform",
      category: "AI & Agents",
      badge: "Core Flagship",
      description: "An agentic automation environment designed to build, test, and deploy autonomous AI agents capable of multi-step workflow execution, API orchestration, long-term memory, and self-correcting task execution.",
      longDescription: "Powered by LangChain and LangGraph stateful graphs, this platform allows users to chain complex cognitive tools, define fallback behaviors, give agents memory across sessions, and automate tedious cross-API workflows.",
      technologies: ["LangChain", "LangGraph", "Python", "FastAPI", "OpenAI API", "Vector DB", "React"],
      features: [
        "Visual & Code-based State Graph Workflow Builder",
        "Persistent Conversation & Long-Term Agentic Memory",
        "Dynamic Tool Calling (Web Search, Code Execution, API Requests)",
        "Human-in-the-loop Approval Nodes & Error Recovery",
        "High-performance REST & Stream API Endpoints"
      ],
      architecture: "LangGraph Cyclic State Machine ➔ Tool Registry ➔ Memory Saver (Redis/SQLite) ➔ User Interface",
      image: "/assets/ai_agent_platform.svg"
    },
    {
      id: "student-management-system",
      title: "Student Management System",
      category: "Database / Java",
      badge: "Software Engineering",
      description: "A robust desktop/server enterprise application for academic institutions to manage student enrollment, grading, attendance tracking, course registration, and fee management with transactional database safety.",
      longDescription: "Built using Java and MySQL, this project incorporates Object-Oriented Design (OOD) principles, prepared SQL statements, role-based user authentication (Students, Professors, Admins), and automated PDF report generation.",
      technologies: ["Java", "MySQL", "JDBC", "OOP", "Swing / JavaFX"],
      features: [
        "Role-based Access Control (Admin, Faculty, Student)",
        "Automated Grade Point Average (GPA) & Transcript Generation",
        "ACID-Compliant MySQL Database Schema with Stored Procedures",
        "Attendance Logging & Warning Notifications",
        "Comprehensive Student Search & Multi-criteria Filtering"
      ],
      architecture: "Java Application Layer (MVC Pattern) ➔ JDBC Driver ➔ MySQL Relational Database Engine",
      image: "/assets/student_management_system.svg"
    },
    {
      id: "personal-portfolio-website",
      title: "AI Developer Portfolio Website",
      category: "Full Stack",
      badge: "Modern UI/UX",
      description: "A ultra-modern, dark-themed, glassmorphic portfolio website showcasing Gaurav Hooda's AI expertise, agentic workflow background, experience timeline, and project showcase with Framer Motion animations.",
      longDescription: "Designed with an electric blue & purple gradient theme, interactive HTML5 Canvas background particle system, embedded AI Agent simulator, certificate lightbox viewer, and mobile-first responsive layout.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Lucide Icons", "Canvas API"],
      features: [
        "Glassmorphism UI with Custom Electric Blue & Violet Palette",
        "Interactive HTML5 Canvas Particle & Neural Node Animation",
        "Embedded Simulated AI Agent Chatbot ('Gaurav-Bot')",
        "Fullscreen Lightbox Certificate Modal with Download links",
        "100% Mobile Responsive & Lighthouse Optimized"
      ],
      architecture: "React SPA ➔ Vite Bundler ➔ Tailwind CSS Engine ➔ Framer Motion Animation Drivers",
      image: "/assets/portfolio_website.svg"
    }
  ] as Project[],

  certificates: [
    {
      id: "cert-ai-internship",
      title: "Artificial Intelligence Internship Certificate",
      organization: "InternsElite",
      issueDate: "August 2025",
      description: "Successfully completed full-time Artificial Intelligence Internship involving hands-on industrial projects, model deployment, and core AI development.",
      badge: "Verified Credential",
      image: "/assets/cert_ai_internship.svg",
      downloadUrl: "#cert-download-1"
    },
    {
      id: "cert-training-letter",
      title: "InternsElite Training Letter",
      organization: "InternsElite",
      issueDate: "August 2025",
      description: "Industrial Training and Comprehensive AI Program Completion letter certifying advanced practical knowledge in Artificial Intelligence and Machine Learning.",
      badge: "Industrial Training",
      image: "/assets/cert_training_letter.svg",
      downloadUrl: "#cert-download-2"
    },
    {
      id: "cert-scalezix-offer",
      title: "Scalezix Internship Offer Letter",
      organization: "Scalezix Ventures LLP",
      issueDate: "2026",
      description: "Official Appointment and Offer Letter for AI Agentic Development Intern role at Scalezix Ventures LLP, developing production-grade AI Agents and RAG systems.",
      badge: "Current Appointment",
      image: "/assets/cert_scalezix_offer.svg",
      downloadUrl: "#cert-download-3"
    }
  ] as Certificate[],

  achievements: [
    {
      title: "Completed AI Internship at InternsElite",
      description: "Successfully built major and minor AI projects and completed industrial training certification.",
      icon: "Award"
    },
    {
      title: "Selected at Scalezix Ventures LLP",
      description: "Hired as AI Agentic Development Intern to create enterprise AI workflows, RAG, and LangGraph agents.",
      icon: "Briefcase"
    },
    {
      title: "Built Production AI Applications",
      description: "Designed multi-agent AI systems, automated business intelligence tools, and complex LLM wrappers.",
      icon: "Sparkles"
    },
    {
      title: "Hands-on LangChain & LangGraph Expertise",
      description: "Mastered cyclic state graphs, memory persistence, tool execution, and prompt engineering strategies.",
      icon: "Cpu"
    },
    {
      title: "Deep Expertise in RAG & Vector DBs",
      description: "Built vector indexing and semantic retrieval pipelines for high-accuracy document Q&A.",
      icon: "Database"
    },
    {
      title: "Computer Science Scholar",
      description: "Pursuing B.Tech CSE at Uttaranchal University with high proficiency in Java, Python, and Full Stack tech.",
      icon: "GraduationCap"
    }
  ]
};
