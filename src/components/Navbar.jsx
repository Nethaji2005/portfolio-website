import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { personalInfo } from "../data/portfolioData";
import {
  HiMenu,
  HiX,
} from "react-icons/hi";
import { HiArrowDownTray } from "react-icons/hi2";

// ── Navbar component ─────────────────────────────────────────────────────────
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  // Add solid background when user scrolls down
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/work", label: "Work" },
    { to: "/contact", label: "Contact" },
  ];

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-purple-400 font-medium relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-purple-400 after:rounded-full"
      : "text-gray-400 hover:text-purple-300 transition-colors duration-200 relative";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#1f1f1f]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo / Brand */}
        <NavLink
          to="/"
          className="flex items-center gap-2 group"
        >
          {/* Neon dot logo */}
          <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/40 flex items-center justify-center group-hover:bg-purple-500/30 transition-colors duration-200">
            <span className="text-purple-400 font-bold text-sm">
              {personalInfo.firstName.charAt(0)}
            </span>
          </div>
          <span className="text-white font-semibold text-lg tracking-tight">
            {personalInfo.firstName}
            <span className="text-purple-400">.</span>
          </span>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={personalInfo.resumeUrl}
            download
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium transition-all duration-200 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]"
          >
            <HiArrowDownTray className="text-base" />
            Resume
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          id="nav-menu-toggle"
          className="md:hidden text-gray-400 hover:text-white transition-colors"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <HiX className="text-2xl" /> : <HiMenu className="text-2xl" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#111111]/95 backdrop-blur-md border-b border-[#1f1f1f] px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                isActive
                  ? "text-purple-400 font-medium py-2"
                  : "text-gray-400 hover:text-purple-300 py-2 transition-colors"
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={personalInfo.resumeUrl}
            download
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium text-center justify-center transition-all duration-200 mt-2"
          >
            <HiArrowDownTray className="text-base" />
            Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
