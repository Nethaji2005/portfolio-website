import type { IconType } from 'react-icons';
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';
import { RiCodeSSlashLine, RiPaletteLine, RiRocketLine } from 'react-icons/ri';
import { HiOutlineSparkles } from 'react-icons/hi2';

export const profile = {
  name: 'Nethaji M',
  title: 'Software Engineering Undergraduate | Java & Full Stack Developer',
  intro:
    'Building scalable software systems, intelligent applications, and modern web experiences using Java and the MERN stack.',
  location: 'Tirupur, Tamil Nadu, India',
  email: 'nethajin023@gmail.com',
  resume: '/resume/Nethaji_M_Resume.pdf',
  github: 'https://github.com/Nethaji2005',
  linkedin: 'https://www.linkedin.com/in/nethaji-m-411284299',
};

export const heroMetrics = [
  { label: 'Core stack', value: 'Java + MERN' },
  { label: 'Delivery focus', value: 'Full Stack Apps' },
  { label: 'Engineering base', value: 'DSA + OOP' },
  { label: 'Product mindset', value: 'Client-ready' },
];

export const expertise = [
  {
    icon: RiCodeSSlashLine as IconType,
    title: 'Strong fundamentals',
    text: 'Data Structures, OOP, DBMS, Operating Systems, Computer Networks, and clean implementation habits.',
  },
  {
    icon: RiPaletteLine as IconType,
    title: 'Full stack delivery',
    text: 'JavaScript, React, Node.js, Express.js, MongoDB, REST APIs, authentication, and API integration.',
  },
  {
    icon: RiRocketLine as IconType,
    title: 'Real-world projects',
    text: 'Delivered live business software and AI-enabled applications that solve practical workflow problems.',
  },
  {
    icon: HiOutlineSparkles as IconType,
    title: 'Recruiter clarity',
    text: 'Clear proof of skills, projects, internship experience, and contact details in one fast scan.',
  },
];

export const skillGroups = [
  {
    title: 'Programming',
    items: ['Java', 'JavaScript', 'Python', 'C', 'SQL'],
  },
  {
    title: 'Frontend',
    items: ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Authentication', 'API Integration'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'MongoDB Compass'],
  },
  {
    title: 'Databases',
    items: ['MongoDB', 'MongoDB Atlas', 'MySQL', 'PostgreSQL'],
  },
  {
    title: 'Core CS',
    items: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'SDLC'],
  },
];

export const education = [
  {
    school: 'Bachelor of Engineering',
    meta: 'Computer Science and Engineering',
    description: 'Nandha Engineering College · CGPA 7.9/10',
  },
  {
    school: 'Engineering Focus',
    meta: 'Practical software systems',
    description:
      'Built a foundation for scalable application design through software engineering, problem solving, and modern full stack development.',
  },
];

export const internships = [
  {
    role: 'Software Development / AI Intern',
    meta: 'ELRAFACT Technology Solutions · June 2025 - July 2025',
    points: [
      'Built AI chatbot features and supported NLP implementation.',
      'Gained exposure to data analytics, software testing, and deployment workflows.',
      'Collaborated on practical engineering tasks in a real development environment.',
    ],
  },
  {
    role: 'Hands-on Project Work',
    meta: 'Client and academic delivery',
    points: [
      'Delivered a live inventory and billing management solution for a real business client.',
      'Developed AI-powered applications using NLP and document intelligence.',
      'Balanced usability, implementation quality, and maintainability across projects.',
    ],
  },
];

export const projects = [
  {
    name: 'Smart Inventory & Billing Management System',
    blurb: 'Live consultancy project for inventory control, billing automation, and reporting.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'REST APIs'],
    features: [
      'Inventory management',
      'Billing automation',
      'Authentication',
      'Dashboard reporting',
      'Real-time updates',
    ],
    github: 'https://github.com/Nethaji2005',
    live: 'https://github.com/Nethaji2005',
    accent: 'from-[#0F172A] via-[#1E293B] to-[#0F172A]',
  },
  {
    name: 'AI-Powered PDF Query Chatbot',
    blurb: 'Document intelligence app for PDF upload and NLP-based query processing.',
    technologies: ['Python', 'NLP', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'PDF upload',
      'NLP query processing',
      'Document intelligence',
      'Smart information retrieval',
    ],
    github: 'https://github.com/Nethaji2005',
    live: 'https://github.com/Nethaji2005',
    accent: 'from-[#111827] via-[#1E293B] to-[#111827]',
  },
  {
    name: 'Coffee Management System',
    blurb: 'Small business workflow app for order management and invoice generation.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Order management',
      'Billing',
      'Invoice generation',
    ],
    github: 'https://github.com/Nethaji2005',
    live: 'https://github.com/Nethaji2005',
    accent: 'from-[#172554] via-[#1E293B] to-[#172554]',
  },
  {
    name: 'Online Voting System',
    blurb: 'A secure voting workflow prototype focused on application logic and clean interaction.',
    technologies: ['JavaScript', 'Web UI', 'Systems Thinking'],
    features: ['GitHub repository available', 'Workflow clarity', 'Functional UI'],
    github: 'https://github.com/Nethaji2005/online_voting',
    live: 'https://github.com/Nethaji2005/online_voting',
    accent: 'from-[#1E293B] via-[#0F172A] to-[#1E293B]',
  },
  {
    name: 'BalaTarpaulins Inventory Management',
    blurb: 'Inventory workflow project tailored for operational tracking and structured delivery.',
    technologies: ['JavaScript', 'Inventory UI', 'Business Workflow'],
    features: ['GitHub repository available', 'Client-oriented structure', 'Operational visibility'],
    github: 'https://github.com/Nethaji2005/BalaTarpaulins',
    live: 'https://github.com/Nethaji2005/BalaTarpaulins',
    accent: 'from-[#1E1B4B] via-[#1E293B] to-[#1E1B4B]',
  },
];

export const certifications = [
  'Introduction to Data Analytics',
  'Machine Learning Internship Certification',
];

export const interestAreas = [
  'Backend Development',
  'Full Stack Development',
  'Distributed Systems',
  'Artificial Intelligence',
  'Cloud Computing',
];

export const whyHireMe = [
  {
    title: 'I ship practical software.',
    text: 'My projects are built around real workflows, not demo-only ideas, which makes the portfolio feel credible to hiring teams.',
  },
  {
    title: 'I understand the stack.',
    text: 'The mix of Java, MERN, databases, APIs, and CS fundamentals shows I can work across the full development path.',
  },
  {
    title: 'I can work with users and businesses.',
    text: 'The consultancy and internship work shows delivery in real environments with real constraints.',
  },
  {
    title: 'I communicate clearly.',
    text: 'The portfolio presents the right signals fast: who I am, what I know, what I built, and how to contact me.',
  },
];

export const objective =
  'To grow as a software engineer in a product-focused team where I can build scalable systems, solve meaningful problems, and keep improving the quality of every release.';

export const summary =
  'Software Engineering undergraduate with hands-on experience developing full-stack web applications using Java, JavaScript, React.js, Node.js, Express.js, MongoDB, and RESTful APIs. Strong foundation in DSA, OOP, DBMS, OS, and CN. Delivered a live inventory and billing management solution for a real business client and developed AI-powered applications using NLP.';

export const contactLinks = [
  { label: 'Email', href: 'mailto:nethajin023@gmail.com', icon: FiMail as IconType },
  { label: 'GitHub', href: profile.github, icon: FiGithub as IconType },
  { label: 'LinkedIn', href: profile.linkedin, icon: FiLinkedin as IconType },
  { label: 'Resume', href: profile.resume, icon: FiDownload as IconType },
];
