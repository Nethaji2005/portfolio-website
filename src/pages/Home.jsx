import Hero from "../components/Hero";
import Skills from "../components/Skills";
import ProjectCard from "../components/ProjectCard";
import { personalInfo, projects } from "../data/portfolioData";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { Link } from "react-router-dom";

// ── Home page ─────────────────────────────────────────────────────────────────
export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);

  const socialLinks = [
    { href: personalInfo.social.github,   icon: <FaGithub />,    label: "GitHub"   },
    { href: personalInfo.social.linkedin, icon: <FaLinkedin />,  label: "LinkedIn" },
    { href: personalInfo.social.leetcode, icon: <SiLeetcode />,  label: "LeetCode" },
    { href: personalInfo.social.instagram,icon: <FaInstagram />, label: "Instagram"},
  ];

  return (
    <main>
      {/* ── Hero ── */}
      <Hero />

      {/* ── Skills ── */}
      <Skills />

      {/* ── Featured Work preview ── */}
      <section id="work-section" className="py-20 bg-[#111827]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-2">Portfolio</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">Featured Projects</h2>
            </div>
            <Link
              to="/work"
              className="text-blue-400 hover:text-blue-300 text-sm font-medium underline underline-offset-4 transition-colors"
            >
              View all projects →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Social / Connect strip ── */}
      <section className="py-16 border-t border-[#1e293b]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-slate-400 text-sm uppercase tracking-widest mb-4">
            Check Out My Work
          </p>
          <div className="flex items-center justify-center gap-4">
            {socialLinks.map(({ href, icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#111827] border border-[#1e293b] text-slate-400 hover:text-blue-300 hover:border-blue-500/40 transition-all duration-200 text-sm"
              >
                <span className="text-lg">{icon}</span>
                <span className="hidden sm:inline">{label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="relative rounded-3xl bg-gradient-to-br from-blue-900/30 to-[#111827]/80 border border-blue-500/20 p-12 overflow-hidden">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(59,130,246,0.1)_0%,_transparent_70%)] pointer-events-none" />
            <h2 className="relative text-3xl sm:text-4xl font-bold text-white mb-4">
              Let's Build Something{" "}
              <span className="gradient-text">Amazing</span> Together
            </h2>
            <p className="relative text-slate-400 mb-8 text-lg">
              Open to freelance projects, full-time roles, and exciting collaborations.
            </p>
            <Link
              to="/contact"
              className="relative inline-block px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-lg transition-all duration-200 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:-translate-y-0.5"
            >
              Let's Talk →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
