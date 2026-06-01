import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Terminal } from "lucide-react";

// Sub-components import
import { Navbar } from "./components/Navbar";
import { ParticlesBg } from "./components/ParticlesBg";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Certifications } from "./components/Certifications";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  const theme = "light";
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");

  // Keep the portfolio in light mode.
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.add("light");
    root.classList.remove("dark");
    localStorage.removeItem("portfolio-theme");
  }, []);

  // Short intro preloader
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Set up passive scroll tracking observer for accurate navbar highlighting
  useEffect(() => {
    if (isLoading) return;

    const sections = ["home", "about", "skills", "projects", "certifications", "education", "contact"];
    const observers = [];

    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -50% 0px", // triggers when section dominates viewport
      threshold: 0,
    };

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [isLoading]);

  return (
    <div
      id="portfolio-root"
      className={`min-h-screen relative font-sans transition-colors duration-1000 overflow-x-hidden ${
        theme === "dark" ? "bg-slate-950 text-slate-100" : "bg-slate-50/60 text-slate-800"
      }`}
    >
      <AnimatePresence mode="wait">
        {isLoading ? (
          /* Intro Sequence */
          <motion.div
            id="global-portal-preloader"
            key="preloader"
            className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-colors duration-500 ${
              theme === "dark" ? "bg-slate-950" : "bg-white"
            }`}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          >
            <div className="flex flex-col items-center justify-center space-y-6">
              {/* Spinner wrapper */}
              <motion.div
                initial={{ scale: 0.8, rotate: -30, opacity: 0 }}
                animate={{ scale: [0.8, 1.1, 1], rotate: [0, 360], opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                className={`h-16 w-16 flex items-center justify-center rounded-2xl border ${
                  theme === "dark"
                    ? "bg-slate-900 border-violet-500/30 text-violet-400 shadow-2xl shadow-violet-500/5"
                    : "bg-indigo-50 border-indigo-100 text-indigo-600 shadow-lg"
                }`}
              >
                <Terminal size={28} className="animate-pulse" />
              </motion.div>

              {/* Progress track */}
              <div className="flex flex-col items-center space-y-2">
                <p className="font-display font-medium text-sm uppercase tracking-wider">
                  VISHAL<span className={theme === "dark" ? "text-violet-400" : "text-indigo-600"}>_NEGI</span>
                </p>
                <div
                  className={`h-[2px] w-24 rounded-full overflow-hidden relative ${
                    theme === "dark" ? "bg-white/5" : "bg-indigo-600/5"
                  }`}
                >
                  <motion.div
                    initial={{ left: "-100%" }}
                    animate={{ left: "100%" }}
                    transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                    className={`absolute h-full w-12 rounded-full ${
                      theme === "dark" ? "bg-violet-400" : "bg-indigo-600"
                    }`}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Main Website */
          <motion.div
            id="visible-main-portfolio"
            key="portfolio-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col"
          >
            {/* Background floating nodes */}
            <ParticlesBg theme={theme} />

            {/* Float Navbar */}
            <Navbar theme={theme} activeSection={activeSection} />

            {/* Sections in strict human-logical order */}
            <main className="flex-1 w-full max-w-7xl mx-auto z-10">
              <Hero theme={theme} />
              
              <About theme={theme} />
              
              <Skills theme={theme} />
              
              <Projects theme={theme} />
              
              <Certifications theme={theme} />
              
              <Education theme={theme} />
              
              <Contact theme={theme} />
            </main>

            {/* Footer */}
            <Footer theme={theme} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
