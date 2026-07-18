import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { personalInfo } from "../data/portfolioData";
import { HiMenu, HiX } from "react-icons/hi";
import { HiArrowDownTray } from "react-icons/hi2";

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const location                  = useLocation();

  useEffect(() => { setMenuOpen(false); }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { to: "/",        label: "Home"    },
    { to: "/about",   label: "About"   },
    { to: "/work",    label: "Work"    },
    { to: "/contact", label: "Contact" },
  ];

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-blue-400 font-medium relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-blue-400 after:rounded-full"
      : "text-slate-400 hover:text-blue-300 transition-colors duration-200 relative";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#1e293b]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-500/40 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors duration-200">
            <span className="text-blue-400 font-bold text-sm">
              {personalInfo.firstName.charAt(0)}
            </span>
          </div>
          <span className="text-white font-semibold text-lg tracking-tight">
            {personalInfo.firstName}<span className="text-blue-400">.</span>
          </span>
        </NavLink>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Resume CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all duration-200 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]"
          >
            <HiArrowDownTray className="text-base" />
            Resume
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          id="nav-menu-toggle"
          className="md:hidden text-slate-400 hover:text-white transition-colors"
          onClick={() => setMenuOpen((p) => !p)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <HiX className="text-2xl" /> : <HiMenu className="text-2xl" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#111827]/95 backdrop-blur-md border-b border-[#1e293b] px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                isActive
                  ? "text-blue-400 font-medium py-2"
                  : "text-slate-400 hover:text-blue-300 py-2 transition-colors"
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium justify-center transition-all duration-200 mt-2"
          >
            <HiArrowDownTray className="text-base" />
            Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
