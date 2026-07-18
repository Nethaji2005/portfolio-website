import {
  SiReact, SiJavascript, SiTypescript, SiNodedotjs,
  SiTailwindcss, SiNextdotjs, SiPython, SiMongodb,
  SiPostgresql, SiDocker, SiGit,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { skills } from "../data/portfolioData";

// Map icon string names to actual React-Icons components
const iconMap = {
  SiReact: <SiReact />,
  SiJavascript: <SiJavascript />,
  SiTypescript: <SiTypescript />,
  SiNodedotjs: <SiNodedotjs />,
  SiTailwindcss: <SiTailwindcss />,
  SiNextdotjs: <SiNextdotjs />,
  SiPython: <SiPython />,
  SiMongodb: <SiMongodb />,
  SiPostgresql: <SiPostgresql />,
  SiDocker: <SiDocker />,
  SiGit: <SiGit />,
  SiAmazon: <FaAws />,
};

// ── Skills component ──────────────────────────────────────────────────────────
export default function Skills() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Section heading */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Tech Stack
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            My Best Skills
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Technologies I use daily to build fast, scalable, and beautiful web products.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {skills.map((skill) => (
            <SkillPill key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillPill({ skill }) {
  return (
    <div className="group flex flex-col items-center gap-3 p-4 rounded-2xl bg-[#111111] border border-[#1f1f1f] hover:border-purple-500/40 hover:bg-purple-500/5 transition-all duration-300 cursor-default hover:-translate-y-1">
      {/* Icon */}
      <div
        className="text-3xl transition-transform duration-300 group-hover:scale-110"
        style={{ color: skill.color }}
      >
        {iconMap[skill.icon] ?? <span className="text-purple-400 text-xl font-bold">{skill.name.charAt(0)}</span>}
      </div>
      {/* Label */}
      <span className="text-gray-400 group-hover:text-gray-200 text-xs font-medium text-center leading-tight transition-colors duration-200">
        {skill.name}
      </span>
    </div>
  );
}
