import { useState } from "react";
import { projects, categories } from "../data/portfolioData";
import ProjectCard from "../components/ProjectCard";

// ── Work / Projects page ──────────────────────────────────────────────────────
export default function Work() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Map display label → internal category slug
  const categorySlug = { All: "all", Fullstack: "fullstack", "AI / ML": "ai" };

  const filtered = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category.toLowerCase() === categorySlug[activeCategory]);

  return (
    <main className="pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* ── Page header ── */}
        <div className="text-center mb-16">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">
            My Portfolio
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            My <span className="gradient-text">Work</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            A selection of projects I've built — from SaaS dashboards and e-commerce to CLI tools and open-source utilities.
          </p>
          <div className="w-16 h-1 rounded-full bg-gradient-to-r from-blue-500 to-blue-300 mx-auto mt-6" />
        </div>

        {/* ── Category Filters ── */}
        <div className="flex flex-wrap justify-center gap-3 mb-12" role="group" aria-label="Project filters">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`filter-${cat.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-blue-600 text-white shadow-[0_0_15px_rgba(59,130,246,0.4)]"
                  : "bg-[#111827] border border-[#1e293b] text-slate-400 hover:text-blue-300 hover:border-blue-500/40"
              }`}
            >
              {cat}
              <span
                className={`ml-2 text-xs rounded-full px-1.5 py-0.5 ${
                  activeCategory === cat
                    ? "bg-blue-500/30 text-blue-200"
                    : "bg-[#1e293b] text-slate-500"
                }`}
              >
                {cat === "All"
                  ? projects.length
                  : projects.filter((p) => p.category.toLowerCase() === categorySlug[cat]).length}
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
          <div className="text-center py-20 text-slate-500">
            No projects found in this category.
          </div>
        )}

        {/* ── CTA ── */}
        <div className="text-center mt-20 pt-16 border-t border-[#1e293b]">
          <h2 className="text-2xl font-bold text-white mb-3">
            Have a project in mind?
          </h2>
          <p className="text-slate-400 mb-6">
            I'd love to hear about it. Let's talk and make it happen.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all duration-200 hover:shadow-[0_0_25px_rgba(59,130,246,0.5)]"
          >
            Start a Conversation →
          </a>
        </div>
      </div>
    </main>
  );
}
