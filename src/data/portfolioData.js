// ============================================================
// PORTFOLIO DATA — Edit this file to customise the website
// ============================================================

export const personalInfo = {
  name: "Nethaji M",
  firstName: "Nethaji",
  tagline: "Full Stack Developer | MERN Stack | AI & Data Analytics",
  role: "Full Stack Developer | MERN Stack Enthusiast | AI & Data Analytics Learner",
  bio: "Final-year Computer Science Engineering student passionate about Full Stack Development, Artificial Intelligence, and Data Analytics. I build modern web applications and AI-powered solutions that solve real-world problems.",
  longBio: [
    "I'm Nethaji M, a final-year Computer Science and Engineering student with a strong interest in Full Stack Development, Artificial Intelligence, and Data Analytics.",
    "I enjoy building scalable web applications using the MERN stack while exploring AI technologies like Machine Learning, Computer Vision, and Natural Language Processing. Through internships and academic projects, I have gained hands-on experience in developing real-world applications, working with databases, REST APIs, and deploying complete solutions.",
    "I'm always eager to learn new technologies, solve challenging problems, and contribute to impactful software projects.",
  ],
  email: "nethajin023@gmail.com",
  location: "Tirupur, Tamil Nadu, India",
  resumeUrl: "https://drive.google.com/file/d/1qdRuRMzy5MH4wqXPI3ihQguAZMdqkXAY/view?usp=drive_link",
  availableForWork: true,
  social: {
    github: "https://github.com/Nethaji2005",
    linkedin: "https://www.linkedin.com/in/nethaji-m-411284299",
    twitter: null, // Not on Twitter/X
    instagram: "https://www.instagram.com/nethaji_18_",
    leetcode: "https://leetcode.com/u/nethaji_18_/",
  },
};

export const skills = [
  // Languages
  { name: "Java",         icon: "SiJava",             color: "#ED8B00", category: "Languages" },
  { name: "Python",       icon: "SiPython",            color: "#3776AB", category: "Languages" },
  { name: "JavaScript",   icon: "SiJavascript",        color: "#F7DF1E", category: "Languages" },
  { name: "HTML5",        icon: "SiHtml5",             color: "#E34F26", category: "Languages" },
  { name: "CSS3",         icon: "SiCss3",              color: "#1572B6", category: "Languages" },
  // Frontend
  { name: "React.js",     icon: "SiReact",             color: "#61DAFB", category: "Frontend" },
  { name: "Vite",         icon: "SiVite",              color: "#646CFF", category: "Frontend" },
  { name: "Bootstrap",    icon: "SiBootstrap",         color: "#7952B3", category: "Frontend" },
  { name: "Tailwind CSS", icon: "SiTailwindcss",       color: "#06B6D4", category: "Frontend" },
  // Backend
  { name: "Node.js",      icon: "SiNodedotjs",         color: "#339933", category: "Backend" },
  { name: "Express.js",   icon: "SiExpress",           color: "#FFFFFF", category: "Backend" },
  // Database
  { name: "MongoDB",      icon: "SiMongodb",           color: "#47A248", category: "Database" },
  { name: "Firebase",     icon: "SiFirebase",          color: "#FFCA28", category: "Database" },
  // AI / ML
  { name: "OpenCV",       icon: "SiOpencv",            color: "#5C3EE8", category: "AI / ML" },
  { name: "PyTorch",      icon: "SiPytorch",           color: "#EE4C2C", category: "AI / ML" },
  { name: "YOLOv8",       icon: "YOLOv8",              color: "#a855f7", category: "AI / ML" },
  { name: "NLP",          icon: "NLP",                 color: "#a855f7", category: "AI / ML" },
  // Tools
  { name: "Git",          icon: "SiGit",               color: "#F05032", category: "Tools" },
  { name: "GitHub",       icon: "SiGithub",            color: "#FFFFFF", category: "Tools" },
  { name: "VS Code",      icon: "SiVisualstudiocode",  color: "#007ACC", category: "Tools" },
  { name: "Postman",      icon: "SiPostman",           color: "#FF6C37", category: "Tools" },
  { name: "Netlify",      icon: "SiNetlify",           color: "#00C7B7", category: "Tools" },
  { name: "Google Colab", icon: "SiGooglecolab",       color: "#F9AB00", category: "Tools" },
];

export const experience = [
  // ── Work ──────────────────────────────────────────────────
  {
    year: "Add dates",   // ← Replace with your actual dates
    role: "Data Analyst Intern",
    company: "ELRAFACT Technology Solutions",
    description:
      "Worked on data analysis and AI-based projects using Python and analytics tools.",
    type: "work",
  },
  // ── Education ─────────────────────────────────────────────
  {
    year: "Expected 2027",
    role: "Bachelor of Engineering — Computer Science and Engineering",
    company: "Nandha Engineering College",
    description:
      "Pursuing a BE in CSE with a focus on Full Stack Development, Artificial Intelligence, and Data Analytics. Active in academic projects and coding initiatives.",
    type: "education",
  },
];

export const projects = [
  {
    id: 1,
    title: "AI Crowd Safety System",
    description:
      "AI-powered crowd monitoring system that detects crowd density using Computer Vision and Deep Learning to improve public safety through real-time prediction and monitoring.",
    techStack: ["React", "Node.js", "Firebase", "Python", "YOLOv8", "OpenCV", "PyTorch"],
    image: null,
    category: "ai",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "PDF Query Assistant",
    description:
      "AI chatbot that lets users upload PDF documents and ask questions about them using Natural Language Processing.",
    techStack: ["Python", "NLP", "HTML", "CSS", "JavaScript"],
    image: null,
    category: "ai",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Bala Tarpaulins Inventory",
    description:
      "Complete inventory management system for stock, sales, purchases, and customer management built with the MERN stack.",
    techStack: ["MongoDB", "Express.js", "React", "Node.js"],
    image: null,
    category: "fullstack",
    liveUrl: "#",
    githubUrl: "https://github.com/Nethaji2005/BalaTarpaulins",
    featured: false,
  },
  {
    id: 4,
    title: "Online Voting System",
    description:
      "Secure online voting platform with authentication and vote management ensuring data integrity and user privacy.",
    techStack: ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB"],
    image: null,
    category: "fullstack",
    liveUrl: "#",
    githubUrl: "https://github.com/Nethaji2005/online_voting",
    featured: false,
  },
];

export const categories = ["All", "Fullstack", "AI / ML"];
