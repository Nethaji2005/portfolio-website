import { personalInfo, experience } from "../data/portfolioData";
import Skills from "../components/Skills";
import {
  HiBriefcase,
  HiAcademicCap,
  HiArrowDownTray,
} from "react-icons/hi2";
import { Link } from "react-router-dom";

// ── About page ────────────────────────────────────────────────────────────────
export default function About() {
  return (
    <main className="pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* ── Page header ── */}
        <div className="text-center mb-16">
          <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Who am I?
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            About <span className="gradient-text">Me</span>
          </h1>
          <div className="w-16 h-1 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto" />
        </div>

        {/* ── Bio section ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center mb-24">
          {/* Photo placeholder */}
          <div className="flex justify-center">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80">
              {/* Decorative border rings */}
              <div className="absolute inset-[-8px] rounded-3xl border-2 border-dashed border-purple-500/20 animate-spin-slow" />
              <div className="absolute inset-[-20px] rounded-3xl border border-purple-500/10" />

              {/* Photo / Avatar container */}
              <div className="relative w-full h-full rounded-3xl bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f0f1a] border border-purple-500/30 overflow-hidden shadow-[0_0_40px_rgba(168,85,247,0.2)] flex items-center justify-center">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(168,85,247,0.15)_0%,_transparent_60%)]" />
                {/* Placeholder avatar */}
                <div className="relative flex flex-col items-center gap-3">
                  <div className="w-24 h-24 rounded-full bg-purple-500/20 border-2 border-purple-400/40 flex items-center justify-center">
                    <span className="text-purple-300 text-5xl font-bold">{personalInfo.firstName.charAt(0)}</span>
                  </div>
                  <div className="text-center">
                    <div className="text-white font-semibold">{personalInfo.name}</div>
                    <div className="text-gray-400 text-sm">{personalInfo.role}</div>
                    <div className="text-purple-400 text-xs mt-1 flex items-center gap-1 justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      {personalInfo.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bio text */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">
              Building <span className="text-purple-400">ideas</span> into products
            </h2>
            <div className="space-y-4">
              {personalInfo.longBio.map((para, i) => (
                <p key={i} className="text-gray-400 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            {/* Quick facts */}
            <div className="grid grid-cols-2 gap-4 mt-8 mb-8">
              {[
                { label: "Name", value: personalInfo.name },
                { label: "Role", value: personalInfo.role },
                { label: "Email", value: personalInfo.email },
                { label: "Location", value: personalInfo.location },
              ].map(({ label, value }) => (
                <div key={label} className="rounded-xl bg-[#111111] border border-[#1f1f1f] p-4">
                  <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">{label}</div>
                  <div className="text-white text-sm font-medium truncate">{value}</div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-3">
              <a
                href={personalInfo.resumeUrl}
                download
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold transition-all duration-200 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]"
              >
                <HiArrowDownTray />
                Download Resume
              </a>
              <Link
                to="/contact"
                className="px-6 py-3 rounded-xl border border-purple-500/40 hover:border-purple-400 text-purple-300 hover:text-purple-200 font-semibold transition-all duration-200 hover:bg-purple-500/10"
              >
                Hire Me
              </Link>
            </div>
          </div>
        </div>

        {/* ── Experience & Education Timeline ── */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-2">My Journey</p>
            <h2 className="text-3xl font-bold text-white">Experience & Education</h2>
          </div>

          <div className="relative">
            {/* Timeline vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/50 via-purple-500/20 to-transparent" />

            <div className="space-y-8">
              {experience.map((item, i) => (
                <TimelineItem key={i} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>

        {/* ── Skills ── */}
        <div className="border-t border-[#1f1f1f] pt-8">
          <Skills />
        </div>
      </div>
    </main>
  );
}

function TimelineItem({ item, index }) {
  const isLeft = index % 2 === 0;
  const isWork = item.type === "work";

  return (
    <div className={`relative flex flex-col md:flex-row gap-4 md:gap-8 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}>
      {/* Content card */}
      <div className={`flex-1 ml-12 md:ml-0 ${isLeft ? "md:text-right md:pr-8" : "md:text-left md:pl-8"}`}>
        <div className="card-hover rounded-2xl bg-[#111111] p-6 inline-block w-full text-left">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-300 text-xs font-medium border border-purple-500/20">
              {item.year}
            </span>
          </div>
          <h3 className="text-white font-semibold text-lg mb-1">{item.role}</h3>
          <div className="text-purple-400 text-sm font-medium mb-3">{item.company}</div>
          <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
        </div>
      </div>

      {/* Centre dot */}
      <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-6 flex items-center justify-center">
        <div
          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm ${
            isWork
              ? "bg-purple-500/20 border-purple-500 text-purple-300"
              : "bg-blue-500/20 border-blue-500 text-blue-300"
          }`}
        >
          {isWork ? <HiBriefcase /> : <HiAcademicCap />}
        </div>
      </div>

      {/* Empty spacer for opposite side on desktop */}
      <div className="hidden md:block flex-1" />
    </div>
  );
}
