import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { personalInfo } from "../data";
import { useState, useEffect } from "react";

export function Footer({ theme }) {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScrollButtonVisibility = () => {
      setShowScroll(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScrollButtonVisibility);
    return () => window.removeEventListener("scroll", handleScrollButtonVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      id="main-app-footer"
      className={`relative z-10 py-12 px-6 sm:px-8 border-t transition-colors duration-300 ${
        theme === "dark"
          ? "bg-slate-950/60 border-white/5 text-slate-400"
          : "bg-white border-black/5 text-slate-600 shadow-inner"
      }`}
    >
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Author signature label */}
        <div className="text-center md:text-left">
          <p className="text-xs sm:text-sm font-display tracking-tight">
            Designed & Developed by{" "}
            <span className={`font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              {personalInfo.name}
            </span>
          </p>
          <p className="text-[9px] font-mono uppercase tracking-widest text-slate-500 mt-1">
            (c) 2026 - Portfolio
          </p>
        </div>

        {/* Small social list */}
        <div className="flex items-center space-x-4">
          <a
            id="footer-github-link"
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className={`p-2 rounded-lg border transition-all hover:scale-105 cursor-pointer ${
              theme === "dark"
                ? "border-slate-800 bg-slate-900/40 text-slate-400 hover:text-white"
                : "border-slate-200 bg-slate-50 text-slate-500 hover:text-slate-950"
            }`}
          >
            <Github size={15} />
          </a>

          <a
            id="footer-linkedin-link"
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className={`p-2 rounded-lg border transition-all hover:scale-105 cursor-pointer ${
              theme === "dark"
                ? "border-slate-800 bg-slate-900/40 text-slate-400 hover:text-white"
                : "border-slate-200 bg-slate-50 text-slate-500 hover:text-slate-950"
            }`}
          >
            <Linkedin size={15} />
          </a>

          <a
            id="footer-mail-link"
            href={`mailto:${personalInfo.email}`}
            className={`p-2 rounded-lg border transition-all hover:scale-105 cursor-pointer ${
              theme === "dark"
                ? "border-slate-800 bg-slate-900/40 text-slate-400 hover:text-white"
                : "border-slate-200 bg-slate-50 text-slate-500 hover:text-slate-950"
            }`}
          >
            <Mail size={15} />
          </a>
        </div>
      </div>

      {/* Floating Scroll to Top Arrow */}
      <AnimatePresence>
        {showScroll && (
          <motion.button
            id="scroll-to-top-floating-btn"
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            transition={{ duration: 0.2 }}
            className={`fixed bottom-6 right-6 z-40 p-3.5 rounded-full border shadow-xl cursor-pointer hover:scale-110 active:scale-95 transition-all ${
              theme === "dark"
                ? "bg-violet-600 border-violet-500 text-white shadow-violet-950/40 hover:bg-violet-500"
                : "bg-indigo-600 border-indigo-500 text-white shadow-indigo-600/30 hover:bg-indigo-500"
            }`}
            aria-label="Scroll to Top"
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}



