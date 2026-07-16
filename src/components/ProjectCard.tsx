import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';

export default function ProjectCard({
  name,
  blurb,
  technologies,
  features,
  github,
  live,
  accent,
  liveLabel = 'Live Demo',
}: {
  name: string;
  blurb: string;
  technologies: string[];
  features: string[];
  github: string;
  live: string;
  accent: string;
  liveLabel?: string;
}) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const transform = useMotionTemplate`perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(0px)`;

  return (
    <motion.article
      style={{ transform, transformStyle: 'preserve-3d' }}
      onMouseMove={(event) => {
        const bounds = (event.currentTarget as HTMLDivElement).getBoundingClientRect();
        const x = event.clientX - bounds.left;
        const y = event.clientY - bounds.top;
        const rotateXValue = ((y / bounds.height) - 0.5) * -10;
        const rotateYValue = ((x / bounds.width) - 0.5) * 12;
        rotateX.set(rotateXValue);
        rotateY.set(rotateYValue);
      }}
      onMouseLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-[#1E293B]/75 p-4 shadow-premium backdrop-blur-xl"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${accent} opacity-95`} aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_35%)]" />
      <div className="absolute inset-0 border border-white/10" />

      <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-[#0F172A]/85">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div>
            <p className="font-heading text-xl font-semibold text-white">{name}</p>
            <p className="mt-1 text-sm text-[#CBD5E1]">{blurb}</p>
          </div>
          <div className="rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.35em] text-sky-200">
            Case Study
          </div>
        </div>

        <div className="grid gap-5 p-5 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="relative min-h-[260px] overflow-hidden rounded-[20px] border border-white/10 bg-[#0F172A]">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(56,189,248,0.22),transparent_35%,rgba(255,255,255,0.07)_55%,transparent_85%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.22),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(139,92,246,0.2),transparent_26%),radial-gradient(circle_at_50%_80%,rgba(6,182,212,0.14),transparent_34%)]" />
            <div className="absolute inset-x-6 top-6 rounded-2xl border border-white/10 bg-white/8 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-sky-400/20 ring-1 ring-sky-300/30" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-sky-200">Delivery System</p>
                  <p className="mt-1 text-sm text-white">Clean engineering-first composition</p>
                </div>
              </div>
            </div>
            <div className="absolute inset-x-6 bottom-6 grid grid-cols-3 gap-3">
              {['Responsive', 'Motion', 'Accessible'].map((label) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-slate-950/40 px-3 py-3 text-center text-xs text-[#E2E8F0] backdrop-blur-sm">
                  {label}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-sky-300">Tech Stack</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span key={tech} className="rounded-full border border-white/10 bg-white/7 px-3 py-1 font-mono text-[11px] text-[#E2E8F0]">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-sky-300">Key Features</p>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-[#CBD5E1]">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sky-300" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:border-violet-400/40 hover:bg-violet-400/10"
              >
                <FiGithub />
                GitHub
              </a>
              <a
                href={live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-500 px-4 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-sky-400"
              >
                {liveLabel}
                <FiArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
