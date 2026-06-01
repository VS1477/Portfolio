import { useState } from "react";
import { Github, ExternalLink, Newspaper, Calculator, ChevronDown, ChevronUp, Layers, Fingerprint } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { projectsData } from "../data";

export function Projects({ theme }) {
  const [expandedId, setExpandedId] = useState(null);

  const getCardIcon = (id) => {
    switch (id) {
      case 1:
        return <Fingerprint className="h-10 w-10 text-violet-400" />;
      case 2:
        return <Newspaper className="h-10 w-10 text-indigo-400" />;
      case 3:
        return <Calculator className="h-10 w-10 text-emerald-400" />;
      default:
        return <Layers className="h-10 w-10 text-sky-400" />;
    }
  };

  const getRandomGradient = (id) => {
    switch (id) {
      case 1:
        return "from-violet-600/20 via-fuchsia-600/10 to-indigo-900/10";
      case 2:
        return "from-indigo-600/20 via-sky-600/10 to-violet-900/10";
      case 3:
        return "from-emerald-600/20 via-teal-600/10 to-cyan-900/10";
      default:
        return "from-blue-600/20 via-indigo-600/10 to-slate-900/10";
    }
  };

  const getBorderHover = (id) => {
    switch (id) {
      case 1:
        return "group-hover:border-violet-500/30";
      case 2:
        return "group-hover:border-indigo-500/30";
      case 3:
        return "group-hover:border-emerald-500/30";
      default:
        return "";
    }
  };

  return (
    <section id="projects" className="py-24 px-6 sm:px-8 relative overflow-hidden">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p
            className={`font-mono text-xs font-semibold tracking-widest uppercase mb-3 ${
              theme === "dark" ? "text-violet-400" : "text-indigo-600"
            }`}
          >
            Selected Work
          </p>
          <h2
            className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${
              theme === "dark" ? "text-white" : "text-slate-900"
            }`}
          >
            Featured Projects
          </h2>
          <div
            className={`h-1 w-12 mx-auto mt-4 rounded-full ${
              theme === "dark" ? "bg-violet-500/50" : "bg-indigo-600/50"
            }`}
          />
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {projectsData.map((project) => {
            const isExpanded = expandedId === project.id;
            return (
              <motion.div
                id={`project-card-${project.id}`}
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: project.id * 0.1 }}
                whileHover={{ y: -6 }}
                className={`group rounded-2xl border overflow-hidden flex flex-col transition-all duration-300 ${
                  theme === "dark"
                    ? "glass-effect-dark border-white/5 " + getBorderHover(project.id)
                    : "glass-effect-light border-black/5 shadow-md shadow-slate-100/50 " + getBorderHover(project.id)
                }`}
              >
                {/* Custom Gradient Cover/Thumbnail */}
                <div
                  className={`h-44 w-full relative flex items-center justify-center bg-gradient-to-br ${getRandomGradient(
                    project.id
                  )} overflow-hidden border-b border-white/5`}
                >
                  {/* Backdrop floating glow grid */}
                  <div className="absolute inset-0 bg-grid-slate-700/5 opacity-40" />

                  {/* Decorative Project Icon */}
                  <motion.div
                    className="relative z-10 flex flex-col items-center justify-center space-y-3"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  >
                    <span
                      className={`h-16 w-16 flex items-center justify-center rounded-2xl shadow-xl transition-transform ${
                        theme === "dark"
                          ? "bg-slate-950/80 border border-white/10"
                          : "bg-white shadow-md border border-slate-100"
                      }`}
                    >
                      {getCardIcon(project.id)}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-medium">
                      {project.duration}
                    </span>
                  </motion.div>
                </div>

                {/* Card Content body */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      className={`font-display text-xl font-bold mb-3 transition-colors ${
                        theme === "dark"
                          ? "text-white group-hover:text-violet-300"
                          : "text-slate-900 group-hover:text-indigo-600"
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p className={`text-sm leading-relaxed mb-6 ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tech.map((badge) => (
                        <span
                          id={`project-${project.id}-badge-${badge.replace(/\s+/g, "-").toLowerCase()}`}
                          key={badge}
                          className={`text-[9px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md ${
                            theme === "dark"
                              ? "bg-slate-900 border border-white/5 text-slate-400"
                              : "bg-slate-100 border border-slate-200 text-slate-600"
                          }`}
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bullet expander toggle & CTA Links */}
                  <div className="mt-4 pt-4 border-t border-slate-600/10">
                    <button
                      id={`project-${project.id}-toggle-bullets`}
                      onClick={() => setExpandedId(isExpanded ? null : project.id)}
                      className={`w-full flex items-center justify-between text-xs font-mono uppercase tracking-wide py-2 mb-4 hover:opacity-80 transition-opacity cursor-pointer ${
                        theme === "dark" ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      <span>{isExpanded ? "Hide Details" : "Show Details"}</span>
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          id={`project-${project.id}-details-box`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <ul
                            className={`list-disc list-inside space-y-2 text-xs leading-relaxed mb-6 pl-1 ${
                              theme === "dark" ? "text-slate-400" : "text-slate-600"
                            }`}
                          >
                            {project.details.map((bullet, z) => (
                              <li key={z} className="items-start">
                                <span className="font-sans">{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Icons/Action buttons */}
                    <div className="flex items-center space-x-3">
                      <a
                        id={`project-${project.id}-github-btn`}
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        referrerPolicy="no-referrer"
                        className={`flex-1 flex items-center justify-center space-x-2 text-xs font-mono uppercase tracking-wider px-4 py-2.5 rounded-lg border cursor-pointer hover:scale-[1.01] transition-all ${
                          theme === "dark"
                            ? "border-slate-800 bg-slate-900/40 text-slate-300 hover:text-white hover:border-slate-700"
                            : "border-slate-200 bg-white text-slate-600 hover:text-indigo-600 hover:border-indigo-300 shadow-sm"
                        }`}
                      >
                        <Github size={14} />
                        <span>Source</span>
                      </a>

                      <a
                        id={`project-${project.id}-live-btn`}
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        referrerPolicy="no-referrer"
                        className={`flex-1 flex items-center justify-center space-x-2 text-xs font-mono uppercase tracking-wider px-4 py-2.5 rounded-lg border cursor-pointer hover:scale-[1.01] transition-all ${
                          theme === "dark"
                            ? "border-violet-500/20 bg-violet-950/20 text-violet-300 hover:bg-violet-950/30"
                            : "border-indigo-500/20 bg-indigo-50/50 text-indigo-700 hover:bg-indigo-50"
                        }`}
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
