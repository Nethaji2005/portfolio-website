// ============================================================
// PORTFOLIO DATA — Edit this file to customise the website
// ============================================================

export const personalInfo = {
  name: "Alex Johnson",
  firstName: "Alex",
  tagline: "Web Developer & UI Craftsman",
  role: "Full-Stack Web Developer",
  bio: "I build fast, beautiful, and scalable web experiences. Passionate about turning complex problems into clean, user-friendly interfaces — from pixel-perfect UIs to robust back-end APIs.",
  longBio: [
    "Hi, I'm Alex — a full-stack web developer with 3+ years of experience building modern web applications. I specialise in React, Node.js, and cloud-first architectures that are both performant and maintainable.",
    "My journey into tech started out of curiosity and quickly became a full-time obsession. I love the intersection of design and engineering — where aesthetics meet functionality. I care deeply about developer experience, clean code, and making the web more accessible.",
    "When I'm not coding, you'll find me contributing to open-source projects, writing technical blog posts, or exploring new coffee spots around the city.",
  ],
  email: "alex.johnson@email.com",
  location: "San Francisco, CA",
  resumeUrl: "#", // Replace with actual resume PDF URL
  availableForWork: true,
  social: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    instagram: "https://instagram.com",
  },
};

export const skills = [
  { name: "React", icon: "SiReact", color: "#61DAFB" },
  { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
  { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
  { name: "Node.js", icon: "SiNodedotjs", color: "#339933" },
  { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#06B6D4" },
  { name: "Next.js", icon: "SiNextdotjs", color: "#FFFFFF" },
  { name: "Python", icon: "SiPython", color: "#3776AB" },
  { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
  { name: "PostgreSQL", icon: "SiPostgresql", color: "#4169E1" },
  { name: "Docker", icon: "SiDocker", color: "#2496ED" },
  { name: "Git", icon: "SiGit", color: "#F05032" },
  { name: "AWS", icon: "SiAmazon", color: "#FF9900" },
];

export const experience = [
  {
    year: "2023 – Present",
    role: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    description:
      "Led a 4-person frontend team to rebuild the SaaS dashboard in React + TypeScript, reducing load time by 60% and improving user retention by 35%.",
    type: "work",
  },
  {
    year: "2022 – 2023",
    role: "Full-Stack Developer",
    company: "StartupHub",
    description:
      "Built 3 client products end-to-end using Next.js, Node.js, and PostgreSQL. Managed CI/CD pipelines using GitHub Actions and AWS.",
    type: "work",
  },
  {
    year: "2021 – 2022",
    role: "Junior Web Developer",
    company: "DigitalEdge Agency",
    description:
      "Developed responsive marketing websites and landing pages for 15+ clients. Worked closely with UI/UX designers to implement pixel-perfect layouts.",
    type: "work",
  },
  {
    year: "2018 – 2022",
    role: "B.Sc. Computer Science",
    company: "State University",
    description:
      "Graduated with First Class Honors. Focused on algorithms, data structures, and software engineering. Led the coding club for two years.",
    type: "education",
  },
];

export const projects = [
  {
    id: 1,
    title: "DevFlow SaaS Dashboard",
    description:
      "A full-featured SaaS analytics dashboard with real-time charts, team management, and subscription billing powered by Stripe. Built for developer productivity teams.",
    techStack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Stripe"],
    image: null,
    category: "fullstack",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "ShopEase E-Commerce",
    description:
      "A fully functional online store with product management, cart, checkout, and order tracking. Features real-time inventory updates via WebSockets.",
    techStack: ["Next.js", "MongoDB", "Tailwind CSS", "Redux"],
    image: null,
    category: "fullstack",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 3,
    title: "TaskMate App",
    description:
      "A beautiful, drag-and-drop kanban board task manager with team collaboration, due date reminders, and dark/light theme toggle.",
    techStack: ["React", "Firebase", "Tailwind CSS", "DnD Kit"],
    image: null,
    category: "frontend",
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 4,
    title: "CodeSnip CLI Tool",
    description:
      "A Node.js command-line tool that lets developers save, tag, search, and share code snippets directly from the terminal. Published on npm.",
    techStack: ["Node.js", "SQLite", "Commander.js"],
    image: null,
    category: "backend",
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 5,
    title: "PortfolioGen",
    description:
      "An open-source portfolio generator that scaffolds a beautiful, customisable developer portfolio from a single JSON config file.",
    techStack: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    image: null,
    category: "frontend",
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 6,
    title: "WeatherNow API",
    description:
      "A REST API built with Express.js that aggregates weather data from multiple providers, with caching, rate-limiting, and OpenAPI docs.",
    techStack: ["Node.js", "Express", "Redis", "Docker"],
    image: null,
    category: "backend",
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
];

export const categories = ["All", "Frontend", "Fullstack", "Backend"];
