import { useState } from "react";
import { personalInfo } from "../data/portfolioData";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { HiMail, HiLocationMarker, HiCheckCircle, HiExclamationCircle } from "react-icons/hi";

// ── Contact page ──────────────────────────────────────────────────────────────
const initialForm = { name: "", email: "", subject: "", message: "" };
const initialErrors = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState(initialErrors);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  const socialLinks = [
    { href: personalInfo.social.github,    icon: <FaGithub />,   label: "GitHub"   },
    { href: personalInfo.social.linkedin,  icon: <FaLinkedin />, label: "LinkedIn" },
    { href: personalInfo.social.leetcode,  icon: <SiLeetcode />, label: "LeetCode" },
    { href: personalInfo.social.instagram, icon: <FaInstagram />,label: "Instagram"},
  ];

  // Live validation
  const validate = (name, value) => {
    if (name === "name") return value.trim().length < 2 ? "Name must be at least 2 characters." : "";
    if (name === "email") return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "Enter a valid email address." : "";
    if (name === "message") return value.trim().length < 10 ? "Message must be at least 10 characters." : "";
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Only show errors after first blur or submit attempt
    if (errors[name] !== undefined && errors[name] !== "") {
      setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (errors[name] !== undefined) {
      setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate all fields
    const newErrors = {
      name: validate("name", form.name),
      email: validate("email", form.email),
      message: validate("message", form.message),
    };
    setErrors(newErrors);

    if (Object.values(newErrors).some(Boolean)) return;

    // Simulate form submission (replace with actual API call)
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
      setForm(initialForm);
    }, 1500);
  };

  return (
    <main className="pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* ── Page header ── */}
        <div className="text-center mb-16">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Get In Touch
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Let's <span className="gradient-text">Talk</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Have a project in mind? Want to collaborate? Or just want to say hi? My inbox is always open.
          </p>
          <div className="w-16 h-1 rounded-full bg-gradient-to-r from-blue-500 to-blue-300 mx-auto mt-6" />
        </div>

        {/* ── Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Contact info panel */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="rounded-2xl bg-[#111827] border border-[#1e293b] p-6">
              <h2 className="text-white font-bold text-xl mb-6">Contact Info</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0 mt-0.5">
                    <HiMail className="text-lg" />
                  </div>
                  <div>
                    <div className="text-slate-500 text-xs uppercase tracking-wider mb-1">Email</div>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-white text-sm hover:text-blue-400 transition-colors"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0 mt-0.5">
                    <HiLocationMarker className="text-lg" />
                  </div>
                  <div>
                    <div className="text-slate-500 text-xs uppercase tracking-wider mb-1">Location</div>
                    <div className="text-white text-sm">{personalInfo.location}</div>
                  </div>
                </div>
              </div>

              {/* Availability */}
              {personalInfo.availableForWork && (
                <div className="mt-6 p-4 rounded-xl bg-green-500/5 border border-green-500/20">
                  <div className="flex items-center gap-2 text-green-400">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-sm font-medium">Currently Available</span>
                  </div>
                  <p className="text-slate-500 text-xs mt-1">
                    Open to freelance projects and full-time roles.
                  </p>
                </div>
              )}
            </div>

            {/* Social links */}
            <div className="rounded-2xl bg-[#111827] border border-[#1e293b] p-6">
              <h3 className="text-white font-semibold mb-4">Find Me Online</h3>
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map(({ href, icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#111827] border border-[#1e293b] text-slate-400 hover:text-blue-300 hover:border-blue-500/40 transition-all duration-200 text-sm"
                  >
                    <span className="text-lg">{icon}</span>
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl bg-[#111827] border border-[#1e293b] p-8">
              <h2 className="text-white font-bold text-xl mb-6">Send a Message</h2>

              {/* Success state */}
              {status === "success" && (
                <div className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400">
                  <HiCheckCircle className="text-2xl flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold">Message sent successfully!</div>
                    <div className="text-green-400/70 text-sm">I'll get back to you within 24 hours.</div>
                  </div>
                </div>
              )}

              <form id="contact-form" onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Name + Email row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    id="name"
                    label="Your Name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    value={form.name}
                    error={errors.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <FormField
                    id="email"
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    error={errors.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>

                {/* Subject (optional) */}
                <FormField
                  id="subject"
                  label="Subject (optional)"
                  name="subject"
                  type="text"
                  placeholder="Project inquiry, collaboration, etc."
                  value={form.subject}
                  onChange={handleChange}
                />

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-sm text-slate-400 font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project or idea..."
                    value={form.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`w-full px-4 py-3 rounded-xl bg-[#111827] border text-white placeholder-[#1e293b]/70 text-sm resize-none outline-none transition-all duration-200 focus:ring-2 focus:ring-blue-500/30 ${
                      errors.message
                        ? "border-red-500/50 focus:border-red-500"
                        : "border-[#1e293b] focus:border-blue-500/60"
                    }`}
                  />
                  {errors.message && (
                    <span className="flex items-center gap-1 text-red-400 text-xs">
                      <HiExclamationCircle />
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit */}
                <button
                  id="submit-contact"
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-blue-900 disabled:cursor-not-allowed text-white font-semibold transition-all duration-200 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] flex items-center justify-center gap-2"
                >
                  {status === "submitting" ? (
                    <>
                      <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    "Send Message →"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

// ── Reusable form field component ─────────────────────────────────────────────
function FormField({ id, label, name, type, placeholder, value, error, onChange, onBlur }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm text-slate-400 font-medium">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={`w-full px-4 py-3 rounded-xl bg-[#111827] border text-white placeholder-[#1e293b]/70 text-sm outline-none transition-all duration-200 focus:ring-2 focus:ring-blue-500/30 ${
          error
            ? "border-red-500/50 focus:border-red-500"
            : "border-[#1e293b] focus:border-blue-500/60"
        }`}
      />
      {error && (
        <span className="flex items-center gap-1 text-red-400 text-xs">
          <HiExclamationCircle />
          {error}
        </span>
      )}
    </div>
  );
}
