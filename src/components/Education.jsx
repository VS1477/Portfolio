import { BookOpen, MapPin, Calendar, CheckCircle } from "lucide-react";
import { motion } from "motion/react";
import { educationData } from "../data";

export function Education({ theme }) {
  return (
    <section id="education" className="py-24 px-6 sm:px-8 relative overflow-hidden">
      <div className="mx-auto max-w-4xl">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p
            className={`font-mono text-xs font-semibold tracking-widest uppercase mb-3 ${
              theme === "dark" ? "text-violet-400" : "text-indigo-600"
            }`}
          >
            Academic Background
          </p>
          <h2
            className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${
              theme === "dark" ? "text-white" : "text-slate-900"
            }`}
          >
            Education
          </h2>
          <div
            className={`h-1 w-12 mx-auto mt-4 rounded-full ${
              theme === "dark" ? "bg-violet-500/50" : "bg-indigo-600/50"
            }`}
          />
        </div>

        {/* Vertical Timeline Design */}
        <div className="relative border-l-2 pl-6 sm:pl-10 ml-4 border-slate-600/10 space-y-12">
          {educationData.map((item, idx) => (
            <motion.div
              id={`edu-timeline-node-${idx}`}
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Animated node dot with ring outer overlay */}
              <span
                className={`absolute -left-[35px] sm:-left-[51px] top-1.5 h-6 w-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                  theme === "dark"
                    ? "bg-slate-950 border-violet-500 text-violet-400 group-hover:scale-110 group-hover:bg-violet-600 group-hover:text-white"
                    : "bg-white border-indigo-600 text-indigo-600 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white"
                }`}
              >
                <BookOpen size={10} />
              </span>

              {/* Box Info */}
              <div
                className={`rounded-2xl p-6 sm:p-8 border transition-all duration-300 ${
                  theme === "dark"
                    ? "glass-effect-dark border-white/5 hover:border-violet-500/10"
                    : "glass-effect-light border-black/5 hover:border-indigo-500/10 hover:shadow-lg hover:shadow-indigo-500/5 shadow-sm"
                }`}
              >
                {/* Meta details header info */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                  <span
                    className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-[10px] font-mono font-medium tracking-wide ${
                      theme === "dark"
                        ? "bg-violet-500/10 text-violet-300 border border-violet-500/10"
                        : "bg-indigo-50 text-indigo-700 border border-indigo-100"
                    }`}
                  >
                    <CheckCircle size={10} />
                    <span>{item.score}</span>
                  </span>

                  <div className="flex items-center space-x-4 text-xs font-medium text-slate-400">
                    <span className="flex items-center space-x-1">
                      <Calendar size={12} />
                      <span>{item.duration}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <MapPin size={12} />
                      <span>{item.location}</span>
                    </span>
                  </div>
                </div>

                {/* Degree / Title */}
                <h3
                  className={`font-display text-lg sm:text-xl font-bold mb-2 ${
                    theme === "dark" ? "text-white" : "text-slate-900"
                  }`}
                >
                  {item.degree}
                </h3>

                {/* Institution Name */}
                <h4
                  className={`font-sans font-medium text-sm sm:text-base leading-snug ${
                    theme === "dark" ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  {item.institution}
                </h4>

                {/* Details context based on node */}
                <p className="text-xs sm:text-sm text-slate-400 mt-4 leading-relaxed">
                  {idx === 0
                    ? "Currently studying computer science fundamentals while building full-stack web development projects."
                    : idx === 1
                    ? "Completed Class XII under CBSE with a focus on science and mathematics."
                    : "Primary standard secondary schooling with broad exposure to computer basics and engineering disciplines."}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

