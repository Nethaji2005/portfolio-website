import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// ── ProjectCard component ─────────────────────────────────────────────────────
// Props:
//   project: { title, description, techStack, image, liveUrl, githubUrl, featured }
export default function ProjectCard({ project }) {
  const { title, description, techStack, image, liveUrl, githubUrl, featured } = project;

  // Colour map for common tech tags
  const tagColors = {
    React: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    TypeScript: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    JavaScript: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    "Next.js": "bg-white/5 text-gray-300 border-white/10",
    "Node.js": "bg-green-500/10 text-green-400 border-green-500/20",
    MongoDB: "bg-green-600/10 text-green-500 border-green-600/20",
    PostgreSQL: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    "Tailwind CSS": "bg-cyan-400/10 text-cyan-300 border-cyan-400/20",
    Firebase: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    Docker: "bg-blue-400/10 text-blue-300 border-blue-400/20",
    Redux: "bg-purple-400/10 text-purple-300 border-purple-400/20",
    default: "bg-purple-500/10 text-purple-300 border-purple-500/20",
  };

  return (
    <div className="card-hover rounded-2xl bg-[#111111] overflow-hidden flex flex-col group">
      {/* Project image / placeholder */}
      <div className="relative h-44 bg-gradient-to-br from-[#1a1a2e] to-[#16213e] overflow-hidden flex-shrink-0">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          /* Decorative placeholder with project initials */
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 relative">
            {/* Glow blob */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_#a855f7_0%,_transparent_70%)]" />
            <div className="w-16 h-16 rounded-2xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center z-10">
              <span className="text-purple-300 text-2xl font-bold">
                {title.charAt(0)}
              </span>
            </div>
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-purple-500/0 via-purple-400/60 to-purple-500/0 z-10" />
          </div>
        )}

        {/* Featured badge */}
        {featured && (
          <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-purple-500/20 border border-purple-500/40 backdrop-blur-sm">
            <span className="text-purple-300 text-[10px] font-semibold uppercase tracking-wider">Featured</span>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-purple-300 transition-colors duration-200">
          {title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
          {description}
        </p>

        {/* Tech stack tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {techStack.map((tech) => (
            <span
              key={tech}
              className={`px-2.5 py-1 text-[11px] font-medium rounded-full border ${
                tagColors[tech] || tagColors.default
              }`}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3 mt-auto">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium transition-all duration-200 hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]"
          >
            <FaExternalLinkAlt className="text-xs" />
            Live Demo
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-transparent border border-[#2f2f2f] hover:border-purple-500/50 text-gray-400 hover:text-purple-300 text-sm font-medium transition-all duration-200"
          >
            <FaGithub className="text-sm" />
            Source
          </a>
        </div>
      </div>
    </div>
  );
}
