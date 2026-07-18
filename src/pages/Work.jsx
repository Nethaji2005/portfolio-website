import { useState } from "react";
import { projects, categories } from "../data/portfolioData";
import ProjectCard from "../components/ProjectCard";

// ── Work / Projects page ──────────────────────────────────────────────────────
export default function Work() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <main className="pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* ── Page header ── */}
        <div className="text-center mb-16">
          <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3">
            My Portfolio
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            My <span className="gradient-text">Work</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            A selection of projects I've built — from SaaS dashboards and e-commerce to CLI tools and open-source utilities.
          </p>
          <div className="w-16 h-1 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-6" />
        </div>

        {/* ── Category Filters ── */}
        <div className="flex flex-wrap justify-center gap-3 mb-12" role="group" aria-label="Project filters">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`filter-${cat.toLowerCase()}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]"
                  : "bg-[#111111] border border-[#1f1f1f] text-gray-400 hover:text-purple-300 hover:border-purple-500/40"
              }`}
            >
              {cat}
              <span
                className={`ml-2 text-xs rounded-full px-1.5 py-0.5 ${
                  activeCategory === cat
                    ? "bg-purple-500/30 text-purple-200"
                    : "bg-[#1f1f1f] text-gray-500"
                }`}
              >
                {cat === "All"
                  ? projects.length
                  : projects.filter((p) => p.category.toLowerCase() === cat.toLowerCase()).length}
              </span>
            </button>
          ))}
        </div>

        {/* ── Projects Grid ── */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500">
            No projects found in this category.
          </div>
        )}

        {/* ── CTA ── */}
        <div className="text-center mt-20 pt-16 border-t border-[#1f1f1f]">
          <h2 className="text-2xl font-bold text-white mb-3">
            Have a project in mind?
          </h2>
          <p className="text-gray-400 mb-6">
            I'd love to hear about it. Let's talk and make it happen.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold transition-all duration-200 hover:shadow-[0_0_25px_rgba(168,85,247,0.5)]"
          >
            Start a Conversation →
          </a>
        </div>
      </div>
    </main>
  );
}
