import { personalInfo } from "../data/portfolioData";

// ── Hero component ─────────────────────────────────────────────────────────────
// Rendered at the top of the Home page
export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-20 pb-10 relative overflow-hidden">

      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-purple-600/10 blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-indigo-600/8 blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left — Text content */}
        <div className="order-2 lg:order-1">
          {/* Greeting chip */}
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            Available for new projects
          </div>

          {/* Main headline */}
          <h1 className="animate-fade-up animate-delay-100 text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
            Hi, I'm{" "}
            <span className="gradient-text text-glow">
              {personalInfo.firstName}
            </span>
            <br />
            <span className="text-gray-300 text-3xl sm:text-4xl lg:text-5xl font-semibold">
              {personalInfo.role}
            </span>
          </h1>

          {/* Bio */}
          <p className="animate-fade-up animate-delay-200 text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
            {personalInfo.bio}
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-up animate-delay-300 flex flex-wrap gap-4 mb-10">
            <a
              href="#work"
              onClick={(e) => { e.preventDefault(); document.querySelector("#work-section")?.scrollIntoView({ behavior: "smooth" }); }}
              className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold transition-all duration-200 hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:-translate-y-0.5"
            >
              View My Work →
            </a>
            <a
              href={personalInfo.resumeUrl}
              download
              className="px-6 py-3 rounded-xl border border-purple-500/40 hover:border-purple-400/70 text-purple-300 hover:text-purple-200 font-semibold transition-all duration-200 hover:bg-purple-500/10 hover:-translate-y-0.5"
            >
              Download Resume
            </a>
          </div>

          {/* Quick stats */}
          <div className="animate-fade-up animate-delay-400 flex items-center gap-8">
            {[
              { value: "3+", label: "Years Exp." },
              { value: "20+", label: "Projects" },
              { value: "15+", label: "Happy Clients" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-2xl font-bold text-white">{value}</div>
                <div className="text-gray-500 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Avatar / Illustration */}
        <div className="order-1 lg:order-2 flex justify-center">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 animate-float">
            {/* Rotating ring */}
            <div className="absolute inset-[-12px] rounded-full border-2 border-dashed border-purple-500/20 animate-spin-slow" />

            {/* Blob glow background */}
            <div className="absolute inset-0 blob bg-gradient-to-br from-purple-600/30 to-indigo-600/30 blur-2xl animate-pulse-glow" />

            {/* Avatar container */}
            <div className="relative z-10 w-full h-full rounded-full bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] border-2 border-purple-500/30 flex items-center justify-center overflow-hidden shadow-[0_0_40px_rgba(168,85,247,0.3)]">
              {/* Placeholder avatar illustration */}
              <div className="flex flex-col items-center justify-center gap-4">
                <div className="w-20 h-20 rounded-full bg-purple-500/20 border-2 border-purple-400/40 flex items-center justify-center">
                  <span className="text-purple-300 font-bold text-4xl">
                    {personalInfo.firstName.charAt(0)}
                  </span>
                </div>
                <div className="text-center">
                  <div className="text-purple-300 text-sm font-medium">{personalInfo.firstName}</div>
                  <div className="text-gray-500 text-xs">Web Developer</div>
                </div>
                {/* Decorative code lines */}
                <div className="space-y-1.5 px-4 w-full">
                  {["const build = () => {", "  return magic;", "};"].map((line, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className={`h-1.5 rounded-full bg-purple-400/40`} style={{ width: `${60 + i * 10}%` }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating tech badges */}
            {[
              { label: "React", pos: "top-0 -left-6" },
              { label: "Node.js", pos: "bottom-8 -left-8" },
              { label: "TypeScript", pos: "top-8 -right-10" },
            ].map(({ label, pos }) => (
              <div
                key={label}
                className={`absolute ${pos} px-3 py-1.5 rounded-full bg-[#161616] border border-purple-500/30 text-purple-300 text-xs font-medium shadow-lg whitespace-nowrap`}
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
