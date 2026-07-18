import { Link } from "react-router-dom";
import { personalInfo } from "../data/portfolioData";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";
import { HiMail, HiLocationMarker } from "react-icons/hi";

// ── Footer component ──────────────────────────────────────────────────────────
export default function Footer() {
  const year = new Date().getFullYear();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/work", label: "Work" },
    { to: "/contact", label: "Contact" },
  ];

  const socialLinks = [
    { href: personalInfo.social.github, icon: <FaGithub />, label: "GitHub" },
    { href: personalInfo.social.linkedin, icon: <FaLinkedin />, label: "LinkedIn" },
    { href: personalInfo.social.twitter, icon: <FaTwitter />, label: "Twitter" },
    { href: personalInfo.social.instagram, icon: <FaInstagram />, label: "Instagram" },
  ];

  return (
    <footer className="border-t border-[#1f1f1f] bg-[#0a0a0a] mt-20">
      <div className="max-w-6xl mx-auto px-6 py-14">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-3 group w-fit">
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/40 flex items-center justify-center">
                <span className="text-purple-400 font-bold text-sm">
                  {personalInfo.firstName.charAt(0)}
                </span>
              </div>
              <span className="text-white font-semibold text-lg">
                {personalInfo.firstName}<span className="text-purple-400">.</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Building clean, fast, and beautiful web experiences. Open to new opportunities.
            </p>
            {/* Availability badge */}
            {personalInfo.availableForWork && (
              <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-xs font-medium">Available for work</span>
              </div>
            )}
          </div>

          {/* Nav Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Navigation</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-500 hover:text-purple-400 text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Get In Touch</h3>
            <div className="space-y-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-gray-500 hover:text-purple-400 text-sm transition-colors duration-200"
              >
                <HiMail className="text-purple-400 flex-shrink-0" />
                {personalInfo.email}
              </a>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <HiLocationMarker className="text-purple-400 flex-shrink-0" />
                {personalInfo.location}
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#1f1f1f] pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">
            © {year} {personalInfo.name}. All rights reserved.
          </p>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {socialLinks.map(({ href, icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg bg-[#161616] border border-[#1f1f1f] flex items-center justify-center text-gray-500 hover:text-purple-400 hover:border-purple-500/40 hover:bg-purple-500/10 transition-all duration-200 text-lg"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
