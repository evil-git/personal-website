/**
 * PORTFOLIO DATA CONFIGURATION
 * ----------------------------
 * Real profile, education, skills, projects, and interests for Abhinav Singh Thakur.
 * Edit this file or use the "Customize" button on the live site to add/update projects.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Abhinav Singh Thakur",
    initials: "AST",
    role: "AI/ML Student | Full-Stack Developer & Cybersecurity Enthusiast",
    availability: "B.Tech CSE (AI & ML) · Currently learning & building",
    focus: "AI/ML, Full-Stack Web & Security",
    tagline:
      "A developer and security researcher building web applications, experimenting with local LLMs, and engineering practical software.",
    location: "",
    email: "singha70850@gmail.com",
    resumeUrl: "#contact",
    avatarUrl: "",
  },

  about: {
    paragraphs: [
      "I'm a first-year B.Tech Computer Science & Engineering student specializing in Artificial Intelligence and Machine Learning. My journey revolves around exploring emerging technologies, developing practical projects, experimenting with AI-powered applications, and continuously improving my technical skills.",
      "I'm particularly interested in Python, Machine Learning, AI agents, software development, and web security. Beyond technology, I'm fascinated by entrepreneurship, innovation, business, and exploring new places.",
    ],
    philosophy: "I don't just want to learn how technology works. I want to build things with it.",
    vision:
      "To become a skilled engineer, build impactful products, explore entrepreneurial opportunities, and create something that makes a lasting difference.",
    highlights: [
      { value: "B.Tech CSE", label: "AI & ML (2026 – Present)" },
      { value: "Class 12", label: "PCM & Computer Science (Java)" },
      { value: "Builder", label: "Learning. Experimenting. Building." },
    ],
    beyondCode: [
      {
        title: "Hardware & Systems Tinkering",
        description:
          "Maintaining a dual-boot Linux/Windows desktop rig, optimizing laptop thermal/power profiles, and monitoring a residential solar setup.",
      },
      {
        title: "Fitness",
        description: "Strength training and nutrition tracking.",
      },
    ],
  },

  socials: [
    { name: "GitHub", url: "https://github.com/evil-git", icon: "github" },
    { name: "Email", url: "mailto:singha70850@gmail.com", icon: "mail" },
  ],

  skills: [
    {
      category: "Languages",
      items: ["Python", "Java", "C", "JavaScript", "HTML / CSS"],
    },
    {
      category: "Web & 3D Frameworks",
      items: ["React", "Next.js", "Three.js", "@react-three/fiber", "@react-three/drei", "Bootstrap"],
    },
    {
      category: "AI & Local LLMs",
      items: ["Ollama (qwen2.5, llama3.2)", "gemini-cli", "OpenJarvis", "Tool-Use Agents", "Kaggle TPU"],
    },
    {
      category: "Cybersecurity & OS",
      items: ["Kali Linux", "Web Vulnerability Assessment", "Network Utilities", "Dual-Boot Linux/Windows"],
    },
    {
      category: "Deployment & Cloud",
      items: ["Vercel", "GitHub Codespaces", "Git"],
    },
  ],

  projects: [
    {
      id: "proj-handwriting",
      title: "Handwritten Assignment Maker & PDF Generator",
      category: "Web & Image Processing",
      year: "2026",
      featured: true,
      description:
        "A web application that converts digital text into realistic handwritten pages, simulating human handwriting physics with support for Hindi script, ruled/unruled notebook templates, and photo-scanned diagrams/graphs.",
      tech: ["Web Stack", "Custom Font Rendering (.ttf/.otf)", "Image Processing"],
      githubUrl: "https://github.com/evil-git/handwriting",
      liveUrl: "https://handwriting-orpin-nine.vercel.app",
      accent: "linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)",
    },
    {
      id: "proj-mess-predictor",
      title: "Smart Mess Demand Predictor",
      category: "AI & Backend",
      year: "2026",
      featured: true,
      description:
        "Demand prediction system built with FastAPI to forecast mess food demand and reduce waste through data-driven planning.",
      tech: ["Python", "FastAPI", "ML / Forecasting", "Vercel"],
      githubUrl: "https://github.com/evil-git/smart-mess-demand-predictor",
      liveUrl: "https://smart-mess-demand-predictor.vercel.app",
      accent: "linear-gradient(135deg, #10b981 0%, #0ea5e9 100%)",
    },
    {
      id: "proj-gps-bus",
      title: "Real-Time GPS Bus Tracking Platform",
      category: "Startup Concept",
      year: "2026",
      featured: true,
      description:
        "System architecture and pitch prototype for tracking commuter and private buses in real time with an embedded AI commuter assistant.",
      tech: ["Full-Stack Web", "GPS Telemetry", "Integrated AI Assistant"],
      githubUrl: "",
      liveUrl: "",
      accent: "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)",
    },
    {
      id: "proj-security-audit",
      title: "Authorized Web Security Assessment",
      category: "Cybersecurity",
      year: "2026",
      featured: false,
      description:
        "Conducted authorized penetration testing and security auditing on a web portal to identify and document vulnerabilities.",
      tech: ["Kali Linux", "Vulnerability Testing", "Web Security"],
      githubUrl: "",
      liveUrl: "",
      accent: "linear-gradient(135deg, #ef4444 0%, #f59e0b 100%)",
    },
    {
      id: "proj-3d-web",
      title: "Custom Interactive 3D & Web Experiences",
      category: "Web & 3D",
      year: "2025",
      featured: false,
      description:
        "Built interactive web applications and custom animated celebratory web pages using React, Three.js, and Next.js.",
      tech: ["React", "Three.js", "Next.js"],
      githubUrl: "https://github.com/evil-git/personal-website",
      liveUrl: "",
      accent: "linear-gradient(135deg, #14b8a6 0%, #6366f1 100%)",
    },
  ],
};
