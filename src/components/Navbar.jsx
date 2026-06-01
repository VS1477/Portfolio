import { useState, useEffect } from "react";
import { Menu, X, Terminal, FileText } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { personalInfo } from "../data";

export function Navbar({ theme, activeSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll to style the Navbar dynamically
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Certifications", id: "certifications" },
    { label: "Education", id: "education" },
    { label: "Contact", id: "contact" }
  ];

  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? theme === "dark"
            ? "bg-slate-950/70 shadow-lg shadow-violet-950/10 backdrop-blur-md border-b border-white/5 py-4"
            : "bg-white/70 shadow-md shadow-slate-100/50 backdrop-blur-md border-b border-black/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            id="nav-logo-btn"
            onClick={() => scrollToSection("home")}
            className="group flex items-center space-x-2 font-display text-xl font-bold tracking-tight cursor-pointer"
          >
            <span
              className={`flex items-center justify-center h-9 w-9 rounded-lg transition-transform group-hover:rotate-12 ${
                theme === "dark"
                  ? "bg-violet-600/25 text-violet-400 border border-violet-500/20"
                  : "bg-indigo-600/10 text-indigo-600 border border-indigo-500/10"
              }`}
            >
              <Terminal size={18} />
            </span>
            <span
              className={`transition-colors duration-300 ${
                theme === "dark"
                  ? "text-white group-hover:text-violet-400"
                  : "text-slate-900 group-hover:text-indigo-600"
              }`}
            >
              VISHAL<span className={theme === "dark" ? "text-violet-500" : "text-indigo-600"}>.DEV</span>
            </span>
          </button>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  id={`nav-item-${item.id}`}
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors cursor-pointer rounded-full ${
                    isActive
                      ? theme === "dark"
                        ? "text-violet-400 font-semibold"
                        : "text-indigo-600 font-semibold"
                      : theme === "dark"
                      ? "text-slate-300 hover:text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeTabOverlay"
                      className={`absolute inset-0 rounded-full -z-0 ${
                        theme === "dark"
                          ? "bg-violet-500/10 border border-violet-500/20"
                          : "bg-indigo-500/10 border border-indigo-500/10"
                      }`}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}

            {/* Resume download CTA */}
            <a
              id="desktop-cv-btn"
              href={personalInfo.resumeLink}
              download="VishalSinghNegiResume.pdf"
              className={`ml-3 px-4 py-2 text-xs font-mono font-semibold uppercase tracking-wider rounded-full border cursor-pointer transition-all duration-300 flex items-center space-x-1.5 ${
                theme === "dark"
                  ? "bg-violet-600/10 border-violet-500/30 text-violet-400 hover:bg-violet-600/20 hover:text-white"
                  : "bg-indigo-600/10 border-indigo-500/20 text-indigo-600 hover:bg-indigo-600/20"
              }`}
            >
              <FileText size={13} />
              <span>Download Resume</span>
            </a>

          </div>

          {/* Mobile Right Bar */}
          <div className="flex items-center md:hidden space-x-3">
            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-btn"
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2.5 rounded-lg border transition-all duration-300 cursor-pointer ${
                theme === "dark"
                  ? "bg-slate-900/40 border-slate-800 text-slate-300 hover:text-white"
                  : "bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900"
              }`}
              aria-label="Menu Toggle"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className={`md:hidden border-t mt-4 transition-colors duration-300 overflow-hidden ${
              theme === "dark"
                ? "bg-slate-950/95 border-white/5 shadow-2xl shadow-black/80"
                : "bg-white/95 border-black/5 shadow-xl"
            }`}
          >
            <div className="flex flex-col space-y-1 py-4 px-6">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    id={`mobile-nav-item-${item.id}`}
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center justify-between w-full px-4 py-3 text-sm font-medium transition-all rounded-lg cursor-pointer ${
                      isActive
                        ? theme === "dark"
                          ? "bg-violet-600/10 text-violet-400 font-semibold"
                          : "bg-indigo-600/10 text-indigo-600 font-semibold"
                        : theme === "dark"
                        ? "text-slate-300 hover:bg-slate-900 hover:text-white"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full opacity-60 transition-all ${
                        isActive
                          ? theme === "dark"
                            ? "bg-violet-400 scale-125"
                            : "bg-indigo-600 scale-125"
                          : "bg-transparent scale-0"
                      }`}
                    />
                  </button>
                );
              })}

              {/* Mobile Resume CTA */}
              <a
                id="mobile-nav-item-resume"
                href={personalInfo.resumeLink}
                download="VishalSinghNegiResume.pdf"
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between w-full px-4 py-3 mt-2 text-sm font-semibold transition-all rounded-lg cursor-pointer ${
                  theme === "dark"
                    ? "bg-violet-600/20 text-violet-400 border border-violet-500/20"
                    : "bg-indigo-600/10 text-indigo-750 border border-indigo-500/20"
                }`}
              >
                <span className="flex items-center space-x-2">
                  <FileText size={16} />
                  <span>Download Resume</span>
                </span>
                <span
                  className={`px-2 py-0.5 text-[10px] uppercase tracking-wider font-mono rounded ${
                    theme === "dark" ? "bg-violet-950/50 text-violet-300" : "bg-indigo-50 text-indigo-700"
                  }`}
                >
                  PDF
                </span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
