import { useState, useEffect } from "react";
import { Github, Linkedin, Mail, ArrowRight, Download } from "lucide-react";
import { motion } from "motion/react";
import { personalInfo } from "../data";

export function Hero({ theme }) {
  const [typedText, setTypedText] = useState("");
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentRoleString = personalInfo.taglines[taglineIndex];

  // Animated typing effect
  useEffect(() => {
    let timer;
    const typingSpeed = isDeleting ? 30 : 80;

    const handleType = () => {
      if (!isDeleting) {
        setTypedText(currentRoleString.substring(0, typedText.length + 1));
        if (typedText === currentRoleString) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        setTypedText(currentRoleString.substring(0, typedText.length - 1));
        if (typedText === "") {
          setIsDeleting(false);
          setTaglineIndex((prev) => (prev + 1) % personalInfo.taglines.length);
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, taglineIndex, currentRoleString]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6 sm:px-8 overflow-hidden"
    >
      {/* Visual accents */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div
          className={`absolute top-1/4 left-1/4 w-72 h-72 rounded-full blur-3xl opacity-30 animate-pulse-slow-1 ${
            theme === "dark" ? "bg-teal-600/20" : "bg-sky-200"
          }`}
        />
        <div
          className={`absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-30 animate-pulse-slow-2 ${
            theme === "dark" ? "bg-indigo-600/15" : "bg-emerald-100"
          }`}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Display Title */}
        <motion.h1
          id="hero-main-title"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={`font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6`}
        >
          <span className={theme === "dark" ? "text-zinc-400" : "text-slate-500"}>Hi, I'm </span>
          <span
            className={`bg-clip-text text-transparent bg-gradient-to-r ${
              theme === "dark"
                ? "from-white via-teal-200 to-sky-300"
                : "from-slate-950 via-indigo-700 to-teal-700"
            }`}
          >
            {personalInfo.name}
          </span>
        </motion.h1>

        {/* Typing Tagline Subtitle */}
        <motion.div
          id="hero-typing-subtitle"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="h-10 sm:h-12 flex items-center justify-center mb-8"
        >
          <p
            className={`text-lg sm:text-2xl font-display font-medium flex items-center ${
              theme === "dark" ? "text-slate-300" : "text-slate-700"
            }`}
          >
            <span className="mr-2 text-teal-500 font-bold">&#8250;</span>
            <span>{typedText}</span>
            <span
              className={`inline-block w-1.5 h-6 ml-1.5 animate-pulse ${
                theme === "dark" ? "bg-teal-400" : "bg-indigo-600"
              }`}
            />
          </p>
        </motion.div>

        {/* Short contextual blurb */}
        <motion.p
          id="hero-bio-short"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className={`max-w-2xl mx-auto text-sm sm:text-base leading-relaxed mb-10 ${
            theme === "dark" ? "text-slate-400" : "text-slate-600"
          }`}
        >
          Computer Science student building practical full-stack projects with React.js, Node.js, Express.js, and MongoDB. Currently pursuing B.Tech at LPU.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          id="hero-cta-buttons"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <button
            id="hero-view-projects-btn"
            onClick={() => scrollToSection("projects")}
            className={`w-full sm:w-auto px-6 py-3.5 rounded-full font-medium flex items-center justify-center space-x-2 transition-all cursor-pointer group hover:scale-[1.02] shadow-lg ${
              theme === "dark"
                ? "bg-teal-600 hover:bg-teal-500 text-white shadow-teal-950/25"
                : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/15"
            }`}
          >
            <span>View Projects</span>
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>

          <button
            id="hero-contact-btn"
            onClick={() => scrollToSection("contact")}
            className={`w-full sm:w-auto px-6 py-3.5 rounded-full font-medium border transition-all cursor-pointer hover:scale-[1.02] ${
              theme === "dark"
                ? "border-slate-800 bg-slate-900/40 text-slate-200 hover:bg-slate-800/80 hover:border-slate-700"
                : "border-slate-200 bg-white/80 text-slate-700 hover:bg-slate-50 hover:border-slate-300"
            }`}
          >
            Contact Me
          </button>

          {/* Resume / CV action */}
          <a
            id="hero-resume-btn"
            href={personalInfo.resumeLink}
            download="VishalSinghNegiResume.pdf"
            className={`w-full sm:w-auto px-6 py-3.5 rounded-full font-medium border transition-all cursor-pointer hover:scale-[1.02] flex items-center justify-center space-x-2 ${
              theme === "dark"
                ? "border-teal-500/20 bg-teal-950/10 text-teal-300 hover:bg-teal-950/20"
                : "border-indigo-500/20 bg-indigo-50/50 text-indigo-700 hover:bg-indigo-50"
            }`}
          >
            <Download size={14} />
            <span>Download Resume</span>
          </a>
        </motion.div>

        {/* Social Link Badges */}
        <motion.div
          id="hero-social-links"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex justify-center items-center space-x-5"
        >
          <a
            id="hero-github-link"
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className={`p-3 rounded-full border transition-all cursor-pointer hover:scale-110 ${
              theme === "dark"
                ? "border-slate-800 bg-slate-900/40 text-slate-400 hover:text-white hover:border-slate-700"
                : "border-slate-200 bg-white shadow-sm text-slate-600 hover:text-indigo-600 hover:border-indigo-200"
            }`}
            title="GitHub Portfolio"
          >
            <Github size={18} />
          </a>

          <a
            id="hero-linkedin-link"
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className={`p-3 rounded-full border transition-all cursor-pointer hover:scale-110 ${
              theme === "dark"
                ? "border-slate-800 bg-slate-900/40 text-slate-400 hover:text-white hover:border-slate-700"
                : "border-slate-200 bg-white shadow-sm text-slate-600 hover:text-indigo-600 hover:border-indigo-200"
            }`}
            title="LinkedIn Profile"
          >
            <Linkedin size={18} />
          </a>

          <a
            id="hero-email-link"
            href={`mailto:${personalInfo.email}`}
            className={`p-3 rounded-full border transition-all cursor-pointer hover:scale-110 ${
              theme === "dark"
                ? "border-slate-800 bg-slate-900/40 text-slate-400 hover:text-white hover:border-slate-700"
                : "border-slate-200 bg-white shadow-sm text-slate-600 hover:text-indigo-600 hover:border-indigo-200"
            }`}
            title="Email Direct"
          >
            <Mail size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
