import {
  SiReact, SiJavascript, SiTypescript, SiNodedotjs,
  SiTailwindcss, SiNextdotjs, SiPython, SiMongodb,
  SiPostgresql, SiDocker, SiGit, SiHtml5,
  SiCss, SiVite, SiBootstrap, SiExpress, SiFirebase,
  SiOpencv, SiPytorch, SiGithub,
  SiPostman, SiNetlify, SiGooglecolab,
} from "react-icons/si";
import { FaAws, FaJava } from "react-icons/fa";
import { DiVisualstudio } from "react-icons/di";
import { skills } from "../data/portfolioData";

const iconMap = {
  SiJava: <FaJava />,
  SiPython: <SiPython />,
  SiJavascript: <SiJavascript />,
  SiHtml5: <SiHtml5 />,
  SiCss3: <SiCss />,
  SiReact: <SiReact />,
  SiVite: <SiVite />,
  SiBootstrap: <SiBootstrap />,
  SiTailwindcss: <SiTailwindcss />,
  SiNodedotjs: <SiNodedotjs />,
  SiExpress: <SiExpress />,
  SiMongodb: <SiMongodb />,
  SiFirebase: <SiFirebase />,
  SiOpencv: <SiOpencv />,
  SiPytorch: <SiPytorch />,
  SiGit: <SiGit />,
  SiGithub: <SiGithub />,
  SiVisualstudiocode: <DiVisualstudio />,
  SiPostman: <SiPostman />,
  SiNetlify: <SiNetlify />,
  SiGooglecolab: <SiGooglecolab />,
  SiTypescript: <SiTypescript />,
  SiNextdotjs: <SiNextdotjs />,
  SiPostgresql: <SiPostgresql />,
  SiDocker: <SiDocker />,
  SiAmazon: <FaAws />,
};

export default function Skills() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Tech Stack
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            My Best Skills
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            Technologies I use daily to build fast, scalable, and beautiful web products.
          </p>
        </div>

        {/* Grid */}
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
  const icon = iconMap[skill.icon];
  return (
    <div className="group flex flex-col items-center gap-3 p-4 rounded-2xl bg-[#111827] border border-[#1e293b] hover:border-blue-500/40 hover:bg-blue-500/5 transition-all duration-300 cursor-default hover:-translate-y-1">
      <div
        className="text-3xl transition-transform duration-300 group-hover:scale-110"
        style={{ color: skill.color }}
      >
        {icon ?? (
          <span className="text-sm font-bold leading-none" style={{ color: skill.color }}>
            {skill.name.slice(0, 3)}
          </span>
        )}
      </div>
      <span className="text-slate-400 group-hover:text-slate-200 text-xs font-medium text-center leading-tight transition-colors duration-200">
        {skill.name}
      </span>
    </div>
  );
}
