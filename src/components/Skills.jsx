import { useState } from "react";
import { Monitor, Server, Database, Sliders, Code2, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { skillsData } from "../data";

export function Skills({ theme }) {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Frontend":
        return <Monitor className="h-5 w-5 text-indigo-400" />;
      case "Backend":
        return <Server className="h-5 w-5 text-violet-400" />;
      case "Database":
        return <Database className="h-5 w-5 text-emerald-400" />;
      case "Tools":
        return <Sliders className="h-5 w-5 text-sky-400" />;
      case "Languages":
        return <Code2 className="h-5 w-5 text-amber-400" />;
      default:
        return <Sparkles className="h-5 w-5 text-fuchsia-400" />;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case "Frontend":
        return theme === "dark" ? "hover:border-indigo-500/30" : "hover:border-indigo-500/30 hover:shadow-indigo-500/5";
      case "Backend":
        return theme === "dark" ? "hover:border-violet-500/30" : "hover:border-violet-500/30 hover:shadow-violet-500/5";
      case "Database":
        return theme === "dark" ? "hover:border-emerald-500/30" : "hover:border-emerald-500/30 hover:shadow-emerald-500/5";
      case "Tools":
        return theme === "dark" ? "hover:border-sky-500/30" : "hover:border-sky-500/30 hover:shadow-sky-500/5";
      case "Languages":
        return theme === "dark" ? "hover:border-amber-500/30" : "hover:border-amber-500/30 hover:shadow-amber-500/5";
      default:
        return "";
    }
  };

  return (
    <section id="skills" className="py-24 px-6 sm:px-8 relative overflow-hidden bg-indigo-50/40">
      <div className="mx-auto max-w-7xl">
        {/* Section Title */}
        <div className="text-center mb-16">
          <p
            className={`font-mono text-xs font-semibold tracking-widest uppercase mb-3 ${
              theme === "dark" ? "text-violet-400" : "text-indigo-600"
            }`}
          >
            What I Work With
          </p>
          <h2
            className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${
              theme === "dark" ? "text-white" : "text-slate-900"
            }`}
          >
            Technical Skills
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-md mx-auto">
            Practical knowledge and tools I use to create production-grade full-stack solutions.
          </p>
          <div
            className={`h-1 w-12 mx-auto mt-4 rounded-full ${
              theme === "dark" ? "bg-violet-500/50" : "bg-indigo-600/50"
            }`}
          />
        </div>

        {/* Quick Filter Pill Row */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            id="skill-filter-all"
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
              selectedCategory === null
                ? theme === "dark"
                  ? "bg-violet-600/20 text-violet-300 border border-violet-500/30"
                  : "bg-indigo-600/15 text-indigo-750 border border-indigo-500/20"
                : theme === "dark"
                ? "bg-slate-900/40 border border-slate-800 text-slate-400 hover:text-white"
                : "bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900"
            }`}
          >
            All Skills
          </button>
          {skillsData.map((cat) => (
            <button
              id={`skill-filter-${cat.category.toLowerCase()}`}
              key={cat.category}
              onClick={() => setSelectedCategory(cat.category)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                selectedCategory === cat.category
                  ? theme === "dark"
                    ? "bg-violet-600/20 text-violet-300 border border-violet-500/30"
                    : "bg-indigo-600/15 text-indigo-750 border border-indigo-500/20"
                  : theme === "dark"
                  ? "bg-slate-900/40 border border-slate-800 text-slate-400 hover:text-white"
                  : "bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900"
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Grid Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData
            .filter((cat) => selectedCategory === null || cat.category === selectedCategory)
            .map((cat, idx) => (
              <motion.div
                id={`skill-card-${cat.category.toLowerCase()}`}
                key={cat.category}
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`rounded-xl p-6 border transition-all duration-300 ${
                  theme === "dark"
                    ? "glass-effect-dark border-white/5 " + getCategoryColor(cat.category)
                    : "glass-effect-light border-black/5 shadow-sm " + getCategoryColor(cat.category)
                }`}
              >
                <div className="flex items-center space-x-3 mb-6">
                  <span
                    className={`p-2.5 rounded-lg flex items-center justify-center ${
                      theme === "dark" ? "bg-slate-950 border border-white/5" : "bg-white shadow-sm border border-slate-100"
                    }`}
                  >
                    {getCategoryIcon(cat.category)}
                  </span>
                  <h3
                    className={`font-display font-semibold text-lg ${
                      theme === "dark" ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {cat.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map((skill) => (
                    <span
                      id={`skill-tag-${skill.replace(/\s+/g, "-").toLowerCase()}`}
                      key={skill}
                      className={`text-xs px-3.5 py-2 rounded-lg font-mono tracking-wide border transition-all duration-300 ${
                        theme === "dark"
                          ? "bg-slate-950/60 border-slate-800 text-slate-300 hover:text-white hover:border-violet-500/20"
                          : "bg-white border-slate-200 text-slate-600 hover:text-indigo-600 hover:border-indigo-500/25 shadow-sm"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
