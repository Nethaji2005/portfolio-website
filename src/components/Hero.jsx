import { personalInfo } from "../data/portfolioData";
import profileImg from "../assets/profile.png";
export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-20 pb-10 relative overflow-hidden">

      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-blue-700/8 blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left — Text */}
        <div className="order-2 lg:order-1">
          {/* Greeting chip */}
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            Available for new projects
          </div>

          {/* Headline */}
          <h1 className="animate-fade-up animate-delay-100 text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
            Hi, I'm{" "}
            <span className="gradient-text text-glow">
              {personalInfo.firstName}
            </span>
            <br />
            <span className="text-slate-300 text-3xl sm:text-4xl lg:text-5xl font-semibold">
              {personalInfo.role.split("|")[0].trim()}
            </span>
          </h1>

          {/* Bio */}
          <p className="animate-fade-up animate-delay-200 text-slate-400 text-lg leading-relaxed mb-8 max-w-lg">
            {personalInfo.bio}
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-up animate-delay-300 flex flex-wrap gap-4 mb-10">
            <a
              href="#work-section"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#work-section")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all duration-200 hover:shadow-[0_0_25px_rgba(59,130,246,0.5)] hover:-translate-y-0.5"
            >
              View My Work →
            </a>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl border border-blue-500/40 hover:border-blue-400/70 text-blue-300 hover:text-blue-200 font-semibold transition-all duration-200 hover:bg-blue-500/10 hover:-translate-y-0.5"
            >
              Download Resume
            </a>
          </div>

          {/* Quick stats */}
          <div className="animate-fade-up animate-delay-400 flex items-center gap-8">
            {[
              { value: "4", label: "Projects Completed" },
              { value: "1", label: "Live Client" },
              { value: "250+", label: "LeetCode Problems" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-2xl font-bold text-white">{value}</div>
                <div className="text-slate-500 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Avatar */}
        <div className="order-1 lg:order-2 flex justify-center">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 animate-float">
            {/* Rotating ring */}
            <div className="absolute inset-[-12px] rounded-full border-2 border-dashed border-blue-500/20 animate-spin-slow" />

            {/* Blob glow */}
            <div className="absolute inset-0 blob bg-gradient-to-br from-blue-600/30 to-blue-800/30 blur-2xl animate-pulse-glow" />

            {/* Avatar container */}
            <div className="relative z-10 w-full h-full rounded-full overflow-hidden border-[4px] border-blue-500 shadow-[0_0_60px_rgba(59,130,246,0.55)]">

              <img
                src={profileImg}
                alt="Nethaji"
                className="w-full h-full object-cover"
              />

            </div>

            {/* Floating tech badges */}
            {[
              { label: "React", pos: "top-0 -left-6" },
              { label: "Node.js", pos: "bottom-8 -left-8" },
              { label: "TypeScript", pos: "top-8 -right-10" },
            ].map(({ label, pos }) => (
              <div
                key={label}
                className={`absolute ${pos} px-3 py-1.5 rounded-full bg-[#111827] border border-blue-500/30 text-blue-300 text-xs font-medium shadow-lg whitespace-nowrap`}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
