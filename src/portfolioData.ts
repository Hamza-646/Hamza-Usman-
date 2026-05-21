/**
 * Portfolio Configuration Data
 * Highly customizable profile details for software developers, designers, or freelancers.
 * Edit this file to quickly update your personal brand details!
 */

export interface PersonalDetails {
  name: string;
  titles: string[]; // List of roles for typing animation
  intro: string; // Dynamic brief landing tagline
  aboutBio: string; // Long bio
  photoUrl: string; // Profile image link or placeholder
  resumeUrl: string; // Link to actual resume, or downloads a simulated resume PDF
  email: string;
  phone?: string;
  location: string;
  githubUrl: string;
  linkedinUrl: string;
  twitterUrl?: string;
  mediumUrl?: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100 for progress indicator
  iconName: string; // Matches Lucide icon names dynamically
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  category: "Web App" | "Mobile" | "AI/Data Science" | "Design/Other";
  techStack: string[];
  imageUrl: string;
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  type: "Full-Time" | "Internship" | "Contract" | "Freelance";
  location: string;
  description: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  grade?: string;
  description: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
}

export const portfolioData = {
  personal: {
    name: "Hamza Usman",
    titles: [
      "Senior Full-Stack Developer",
      "UI/UX Enthusiast",
      "Open Source Contributor",
      "Web Architect"
    ],
    intro: "Crafting beautiful, robust, and accessible digital experiences that scale. Specialized in modern React ecosystems, TypeScript architectures, and high-performance server runtimes.",
    aboutBio: "I am a passionate software engineer with 5+ years of experience turning complex technical problems into elegant, user-centric software. I specialize in designing and developing highly interactive single-page applications, robust microservices, and reusable component systems. Beyond coding, I care deeply about accessibility, web standards, and visual craftsmanship. When I'm not pushed to repositories, you can find me tutoring aspiring developers, tinkering with modular synthesizers, or backpacking.",
    photoUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400&h=400", // High contrast aesthetic portrait
    resumeUrl: "#", // Direct fallback to mock downloadable elegant CV
    email: "alex.morgan@devmail.org",
    phone: "+1 (555) 019-2834",
    location: "San Francisco, CA",
    githubUrl: "https://github.com",
    linkedinUrl: "https://linkedin.com",
    twitterUrl: "https://twitter.com",
    mediumUrl: "https://medium.com"
  } as PersonalDetails,

  skillCategories: [
    {
      title: "Frontend Engineering",
      skills: [
        { name: "React / Next.js", level: 95, iconName: "Code2" },
        { name: "TypeScript", level: 90, iconName: "Shield" },
        { name: "Tailwind CSS", level: 95, iconName: "Palette" },
        { name: "Framer Motion", level: 85, iconName: "Sparkles" },
        { name: "Redux / Zustand", level: 88, iconName: "Database" }
      ]
    },
    {
      title: "Backend & Systems",
      skills: [
        { name: "Node.js (Express/Nest)", level: 87, iconName: "Server" },
        { name: "GraphQL / REST APIs", level: 90, iconName: "Workflow" },
        { name: "PostgreSQL & MongoDB", level: 84, iconName: "Database" },
        { name: "Redis Caching", level: 75, iconName: "Layers" }
      ]
    },
    {
      title: "DevOps & Tools",
      skills: [
        { name: "Docker & Kubernetes", level: 80, iconName: "Cpu" },
        { name: "CI/CD (GitHub Actions)", level: 85, iconName: "GitBranch" },
        { name: "AWS / Cloud Platforms", level: 82, iconName: "Cloud" },
        { name: "Git & Linux Shell", level: 90, iconName: "Terminal" }
      ]
    }
  ] as SkillCategory[],

  projects: [
    {
      id: "pro-1",
      title: "SaaS Analytics Dashboard",
      description: "A secure analytical suite monitoring key cloud-computing infrastructure performance, user trends, and automated alerting, absolute layout alignment.",
      longDescription: "An end-to-end analytical reporting system built for SaaS companies to aggregate multi-cloud logs, view live network load and response time statistics on real-time interactive charts, and trigger dynamic Slack alerts on rule fire. Features custom drag-and-drop dashboard grids.",
      category: "Web App",
      techStack: ["React 19", "TypeScript", "Tailwind CSS", "Recharts", "Node.js"],
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800&h=480",
      githubUrl: "https://github.com",
      liveUrl: "https://example.com/demo1",
      featured: true
    },
    {
      id: "pro-2",
      title: "AI Semantic Search Companion",
      description: "An AI-powered document conversational search helper to parse local files, generate embeddings, and query them contextually via natural language.",
      longDescription: "An intelligent client platform that allows workspace admins to securely catalog PDFs, Markdowns, and sheets into semantic query groups. Integrating cutting-edge vector matching layers alongside conversational prompt assistance for seamless information curation.",
      category: "AI/Data Science",
      techStack: ["Next.js", "Gemini SDK", "TypeScript", "Tailwind", "Weaviate"],
      imageUrl: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&q=80&w=800&h=480",
      githubUrl: "https://github.com",
      liveUrl: "https://example.com/demo2",
      featured: true
    },
    {
      id: "pro-3",
      title: "ZenTask Collaborative Scrum Canvas",
      description: "A fluid, multiplayer whiteboard & Kanban board for development teams, complete with integrated task ticketing and visual burn-down widgets.",
      longDescription: "A fully serverless canvas board application constructed on modern React. Features sub-second dynamic state synchronization, multi-user real-time cursor presence, contextual team comments, custom column triggers, and robust local browser states.",
      category: "Web App",
      techStack: ["React", "Zustand", "Framer Motion", "Tailwind", "WebSockets"],
      imageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800&h=480",
      githubUrl: "https://github.com",
      liveUrl: "https://example.com/demo3",
      featured: true
    },
    {
      id: "pro-4",
      title: "FitPulse Workout Tracker Engine",
      description: "A responsive exercise tracker app mapping runs via GPS, measuring fitness KPIs, and logging meal plans with beautiful micro-animations.",
      longDescription: "A mobile-first workout log application that pairs offline persistent stores with location tracking. Designed with extremely sleek responsive layouts, custom-curated exercise catalogs, automated calorie logs, and dynamic motivational metrics.",
      category: "Mobile",
      techStack: ["React Native", "Tailwind CSS", "SQLite", "Lucide Icons"],
      imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800&h=480",
      githubUrl: "https://github.com",
      liveUrl: "https://example.com/demo4",
      featured: false
    },
    {
      id: "pro-5",
      title: "Orbit Architectural Component Library",
      description: "An accessible, head-free design system library containing ready-to-use high-quality components, complete with fully interactive visual specs.",
      longDescription: "A library of headless components constructed entirely on Tailwind CSS utility classes and modern React hooks. Rigorously optimized for complete keyboard navigation accessibility, screen readers, focus-ring outlines, and dark-theme configurations out of the box.",
      category: "Design/Other",
      techStack: ["React", "Tailwind CSS", "Storybook", "TypeScript"],
      imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800&h=480",
      githubUrl: "https://github.com",
      liveUrl: "https://example.com/demo5",
      featured: false
    }
  ] as Project[],

  experience: [
    {
      id: "exp-1",
      role: "Lead Full-Stack Architect",
      company: "InnovateTech Labs",
      period: "2023 - Present",
      type: "Full-Time",
      location: "San Francisco, CA (Hybrid)",
      description: [
        "Architecting modern high-performance client architectures, increasing Core Web Vitals performance benchmarks by 37%.",
        "Pioneered clean TypeScript module boundaries, standardizing shared custom hooks and responsive web layout grids.",
        "Facilitating daily standups and engineering syncs to mentor 8 junior front-end and full-stack developers on responsive design philosophies.",
        "Optimized microservice API load times from 720ms to 94ms via distributed Redis cache management hierarchies."
      ]
    },
    {
      id: "exp-2",
      role: "Senior Software Engineer",
      company: "CloudVortex Systems",
      period: "2021 - 2023",
      type: "Full-Time",
      location: "Remote",
      description: [
        "Developed and maintained complex real-time reporting dashboards processing 1M+ active events per minute.",
        "Replaced legacy heavy library configurations with lean, custom-tailored Tailwind CSS stylesheets, slashing stylesheet payload sizes by 65%.",
        "Built automated testing strategies with Jest and Playwright that successfully lowered deployment failure rates to under 0.2%.",
        "Engineered visual data interfaces using high-performance Canvas rendering mechanics and interactive Recharts graphs."
      ]
    },
    {
      id: "exp-3",
      role: "Software Developer Freelancer",
      company: "Independent / Digital Agencies",
      period: "2019 - 2021",
      type: "Freelance",
      location: "Global",
      description: [
        "Provided production-ready website layouts, branding designs, and full-stack API systems for startups, freelancers, and local clinics.",
        "Delivered 15+ highly responsive client portfolio sites, e-commerce storefronts, and internal reservation portals.",
        "Integrated dynamic contact-form endpoints, custom analytics trackers, and smooth scroll animations."
      ]
    }
  ] as Experience[],

  education: [
    {
      id: "edu-1",
      degree: "B.S. in Computer Science & Engineering",
      institution: "State University of Technology",
      period: "2015 - 2019",
      grade: "3.85 / 4.00",
      description: "Specialized in Software Systems Engineering, Database Management, Human-Computer Interaction (HCI), and Interactive User Environments. Active member of competitive programming societies."
    }
  ] as Education[],

  certifications: [
    {
      id: "cert-1",
      name: "AWS Certified Solutions Architect – Associate",
      issuer: "Amazon Web Services",
      issueDate: "June 2023",
      credentialUrl: "#"
    },
    {
      id: "cert-2",
      name: "React Advanced Core Optimization Badge",
      issuer: "Frontend Masters",
      issueDate: "March 2022",
      credentialUrl: "#"
    }
  ] as Certification[]
};
