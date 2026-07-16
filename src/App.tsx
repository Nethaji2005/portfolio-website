import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi';
import {
  heroMetrics,
  expertise,
  skillGroups,
  education,
  internships,
  projects,
  certifications,
  interestAreas,
  whyHireMe,
  objective,
  contactLinks,
  profile,
  summary,
} from './data';
import Reveal from './components/Reveal';
import SectionHeading from './components/SectionHeading';
import ProjectCard from './components/ProjectCard';
import { lazy, Suspense, useEffect, useMemo, useState } from 'react';

const ThreeBackdrop = lazy(() => import('./components/ThreeBackdrop'));

const roles = ['Java & Full Stack Developer', 'Software Engineering Undergraduate', 'MERN Stack Builder'];

const sectionIds = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
  { id: 'why-hire-me', label: 'Why Hire Me' },
];

export default function App() {
  const [activeRole, setActiveRole] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveRole((current) => (current + 1) % roles.length);
    }, 2600);

    return () => window.clearInterval(interval);
  }, []);

  const currentRole = useMemo(() => roles[activeRole], [activeRole]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0F172A] text-white">
      <div className="pointer-events-none absolute inset-0 bg-hero-radial opacity-100" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:88px_88px] opacity-12" aria-hidden="true" />

      <header className="sticky top-0 z-40 border-b border-white/8 bg-[#0F172A]/70 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
          <a href="#hero" className="font-heading text-lg font-semibold tracking-[0.28em] text-white">
            NETHAJI M
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {sectionIds.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="text-sm text-[#CBD5E1] transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={profile.resume}
            download="Nethaji_M_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:border-sky-400/45 hover:bg-sky-400/15"
          >
            <FiDownload />
            Resume
          </a>
        </div>
      </header>

      <main>
        <section id="hero" className="relative">
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <Suspense fallback={null}>
              <ThreeBackdrop />
            </Suspense>
            <div className="absolute -left-20 top-24 h-72 w-72 rounded-full bg-sky-400/18 blur-3xl" />
            <div className="absolute right-0 top-28 h-64 w-64 rounded-full bg-violet-500/14 blur-3xl" />
          </div>

          <div className="relative mx-auto grid min-h-[calc(100vh-76px)] w-full max-w-7xl items-center gap-14 px-5 py-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-24">
            <div className="max-w-4xl">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-[#E2E8F0] backdrop-blur-md">
                  <FiMapPin className="text-sky-300" />
                  <span>{profile.location}</span>
                  <span className="h-1 w-1 rounded-full bg-sky-300" />
                  <span>Available for software engineering and full stack roles</span>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <h1 className="mt-8 max-w-5xl font-heading text-5xl font-bold leading-[0.96] tracking-[-0.04em] text-white sm:text-6xl md:text-7xl lg:text-[72px]">
                  Nethaji M
                </h1>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="mt-5 flex flex-wrap items-center gap-3 text-lg text-[#CBD5E1] md:text-xl">
                  <span className="rounded-full border border-sky-400/25 bg-sky-400/10 px-4 py-2 font-heading font-semibold text-white">
                    {currentRole}
                  </span>
                  <span>·</span>
                  <span>{profile.title}</span>
                </div>
              </Reveal>

              <Reveal delay={0.24}>
                <p className="mt-7 max-w-2xl text-lg leading-8 text-[#CBD5E1] md:text-xl md:leading-9">
                  {profile.intro}
                </p>
              </Reveal>

              <Reveal delay={0.32}>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                  <a
                    href={profile.resume}
                    download="Nethaji_M_Resume.pdf"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-500 px-6 py-4 text-sm font-semibold text-white shadow-[0_0_32px_rgba(56,189,248,0.22)] transition duration-300 hover:-translate-y-1 hover:bg-sky-400"
                  >
                    Download Resume
                    <FiDownload />
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm font-medium text-white transition duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-sky-400/10"
                  >
                    Contact Me
                    <FiMail />
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm font-medium text-white transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-400/10"
                  >
                    GitHub
                    <FiGithub />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm font-medium text-white transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-cyan-400/10"
                  >
                    LinkedIn
                    <FiLinkedin />
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.38}>
                <div className="mt-12 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {heroMetrics.map((metric) => (
                    <div key={metric.label} className="rounded-3xl border border-white/10 bg-[#1E293B]/70 p-4 shadow-premium backdrop-blur-xl">
                      <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-sky-300">{metric.label}</p>
                      <p className="mt-3 font-heading text-2xl font-semibold text-white">{metric.value}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.18} className="lg:justify-self-end">
              <div className="relative max-w-[520px] overflow-hidden rounded-[32px] border border-white/10 bg-white/8 p-5 shadow-premium backdrop-blur-2xl">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300 to-transparent opacity-80" />
                <div className="grid gap-4 sm:grid-cols-2">
                  {expertise.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="rounded-[24px] border border-white/10 bg-white/6 p-4">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-400/12 text-sky-300">
                          <Icon className="text-xl" />
                        </div>
                        <h3 className="mt-4 font-heading text-lg font-semibold text-white">{item.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-[#CBD5E1]">{item.text}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="about" className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="About Me"
            title="A software engineering undergraduate with practical full stack experience and strong fundamentals."
            description="The portfolio keeps the original single-page structure, but the language now signals real engineering depth, product judgment, and delivery experience immediately."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="rounded-[28px] border border-white/10 bg-[#1E293B]/70 p-8 shadow-premium backdrop-blur-xl">
                <p className="font-mono text-xs uppercase tracking-[0.45em] text-sky-300">Professional Summary</p>
                <p className="mt-5 text-lg leading-8 text-[#CBD5E1]">
                  {summary}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-[28px] border border-white/10 bg-[#1E293B]/70 p-8 shadow-premium backdrop-blur-xl">
                <p className="font-mono text-xs uppercase tracking-[0.45em] text-violet-300">What I deliver</p>
                <p className="mt-5 text-lg leading-8 text-[#CBD5E1]">
                  Full stack applications, business workflows, AI-assisted tools, and polished interfaces with strong architecture, responsiveness, and release readiness.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="skills" className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Skills"
            title="A balanced technical stack spanning programming, frontend, backend, databases, and core CS concepts."
            description="The skill layout keeps the information dense but easy to scan, which is better for recruiters than a long wall of repeated buzzwords."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {skillGroups.map((group, index) => (
              <Reveal key={group.title} delay={index * 0.05}>
                <div className="rounded-[28px] border border-white/10 bg-[#1E293B]/70 p-7 shadow-premium backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-heading text-2xl font-semibold text-white">{group.title}</h3>
                    <span className="font-mono text-xs uppercase tracking-[0.35em] text-sky-300">0{index + 1}</span>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {group.items.map((item) => (
                      <span key={item} className="rounded-full border border-white/10 bg-white/6 px-4 py-2 font-mono text-sm text-[#E2E8F0]">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="education" className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Education"
            title="Formal engineering training with a clear software foundation."
            description="Recruiters get the essential signal here: degree, college, CGPA, and a technical baseline that supports the rest of the portfolio."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {education.map((item, index) => (
              <Reveal key={item.school} delay={index * 0.06}>
                <div className="rounded-[28px] border border-white/10 bg-[#1E293B]/70 p-7 shadow-premium backdrop-blur-xl">
                  <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-sky-300">{item.meta}</p>
                  <h3 className="mt-4 font-heading text-2xl font-semibold text-white">{item.school}</h3>
                  <p className="mt-4 text-base leading-7 text-[#CBD5E1]">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="internship" className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Internship Experience"
            title="Experience that demonstrates real delivery, collaboration, and software implementation discipline."
            description="The internship section now tells the story of applied AI work, testing, deployment exposure, and client-facing project delivery."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {internships.map((item, index) => (
              <Reveal key={item.role} delay={index * 0.06}>
                <div className="rounded-[28px] border border-white/10 bg-[#1E293B]/70 p-7 shadow-premium backdrop-blur-xl">
                  <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-violet-300">{item.meta}</p>
                  <h3 className="mt-4 font-heading text-2xl font-semibold text-white">{item.role}</h3>
                  <ul className="mt-5 space-y-3 text-base leading-7 text-[#CBD5E1]">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sky-300" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="projects" className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Projects presented with a product-style layout that highlights delivery, stack, and impact."
            description="Each card keeps the same motion and structure, but the content now reflects the actual work you delivered for clients and learning projects."
          />
          <div className="mt-12 grid gap-7 xl:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.name} delay={index * 0.07}>
                <ProjectCard {...project} />
              </Reveal>
            ))}
          </div>
        </section>

        <section id="certifications" className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Certifications"
            title="Compact proof of continued learning and technical curiosity."
            description="The section stays restrained so it reinforces credibility without competing with the projects or experience blocks."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {certifications.map((item, index) => (
              <Reveal key={item} delay={index * 0.05}>
                <div className="rounded-[24px] border border-white/10 bg-[#1E293B]/70 px-5 py-6 shadow-premium backdrop-blur-xl">
                  <div className="h-2 w-12 rounded-full bg-sky-300" />
                  <p className="mt-5 text-base font-medium text-white">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="interests" className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Areas of Interest"
            title="The spaces where I want to keep growing as an engineer."
            description="This section helps recruiters quickly see the kinds of problems and teams I am aiming toward."
          />
          <div className="mt-12 flex flex-wrap gap-3">
            {interestAreas.map((item, index) => (
              <Reveal key={item} delay={index * 0.04}>
                <span className="inline-flex rounded-full border border-white/10 bg-white/6 px-4 py-2 font-mono text-sm text-[#E2E8F0] backdrop-blur-xl">
                  {item}
                </span>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="why-hire-me" className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Hire Me"
            title="A portfolio should create confidence, not just interest."
            description="This section makes the case directly: solid fundamentals, real project delivery, clear communication, and a professional presentation."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {whyHireMe.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="rounded-[28px] border border-white/10 bg-[#1E293B]/70 p-7 shadow-premium backdrop-blur-xl">
                  <h3 className="font-heading text-2xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-4 text-base leading-7 text-[#CBD5E1]">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="objective" className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(56,189,248,0.16),rgba(30,41,59,0.92)_45%,rgba(30,41,59,1)_100%)] p-8 shadow-premium md:p-12 backdrop-blur-xl">
              <p className="font-mono text-xs uppercase tracking-[0.45em] text-sky-300">Career Objective</p>
              <h2 className="mt-5 max-w-4xl font-heading text-3xl font-semibold leading-tight text-white md:text-5xl">
                Build scalable software systems and polished interfaces that feel useful, trustworthy, and modern.
              </h2>
              <p className="mt-6 max-w-4xl text-lg leading-8 text-[#CBD5E1]">{objective}</p>
            </div>
          </Reveal>
        </section>

        <section id="contact" className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Contact"
            title="Make it easy for recruiters to reach you in one click."
            description="The contact block keeps the important actions close together and uses the exact mailto link requested."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <Reveal>
              <div className="rounded-[28px] border border-white/10 bg-[#1E293B]/70 p-7 shadow-premium backdrop-blur-xl">
                <p className="font-mono text-xs uppercase tracking-[0.45em] text-sky-300">Direct Contact</p>
                <h3 className="mt-4 font-heading text-2xl font-semibold text-white">{profile.email}</h3>
                <p className="mt-4 text-base leading-7 text-[#CBD5E1]">
                  If you want a software engineer who can build polished full stack experiences with strong fundamentals, reach out directly.
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-sky-400"
                >
                  Send Email
                  <FiArrowRight />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="grid gap-4 sm:grid-cols-2">
                {contactLinks.map((item, index) => {
                  const Icon = item.icon;
                  const isMail = item.label === 'Email';
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      {...(!isMail ? { target: '_blank', rel: 'noreferrer' } : {})}
                      className="rounded-[24px] border border-white/10 bg-[#1E293B]/70 p-6 shadow-premium transition hover:-translate-y-1 hover:border-sky-400/35 hover:bg-[#223148] backdrop-blur-xl"
                    >
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-400/12 text-sky-300">
                        <Icon className="text-xl" />
                      </div>
                      <p className="mt-4 font-heading text-xl font-semibold text-white">{item.label}</p>
                      <p className="mt-2 text-sm text-[#CBD5E1]">{index === 0 ? 'Open the default mail app' : 'Visit profile'}</p>
                    </a>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/8 bg-[#0F172A]">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-[#9F9F9F] sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>© 2026 Nethaji M. Built as a premium recruiter-focused software engineering portfolio.</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-sky-300">
            React · Vite · Tailwind · Framer Motion · Three.js
          </p>
        </div>
      </footer>
    </div>
  );
}
