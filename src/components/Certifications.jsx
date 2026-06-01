import { Award, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { certificationsData } from "../data";

export function Certifications({ theme }) {
  return (
    <section id="certifications" className="py-24 px-6 sm:px-8 relative overflow-hidden bg-indigo-50/40">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p
            className={`font-mono text-xs font-semibold tracking-widest uppercase mb-3 ${
              theme === "dark" ? "text-violet-400" : "text-indigo-600"
            }`}
          >
            Certifications
          </p>
          <h2
            className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${
              theme === "dark" ? "text-white" : "text-slate-900"
            }`}
          >
            Certifications
          </h2>
          <div
            className={`h-1 w-12 mx-auto mt-4 rounded-full ${
              theme === "dark" ? "bg-violet-500/50" : "bg-indigo-600/50"
            }`}
          />
        </div>

        {/* Certifications Card Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificationsData.map((cert, idx) => (
            <motion.div
              id={`cert-item-${idx}`}
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -25 : 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className={`rounded-xl p-6 border flex items-center justify-between transition-all duration-300 ${
                theme === "dark"
                  ? "glass-effect-dark border-white/5 hover:border-violet-500/20 hover:bg-slate-900/40"
                  : "glass-effect-light border-black/5 hover:border-indigo-500/20 hover:bg-white hover:shadow-md hover:shadow-indigo-500/5"
              }`}
            >
              <div className="flex items-center space-x-4">
                {/* Visual Icon Badge */}
                <div
                  className={`h-12 w-12 rounded-xl flex items-center justify-center border ${
                    theme === "dark"
                      ? "bg-slate-950 border-slate-800 text-violet-400"
                      : "bg-indigo-50 border-indigo-100 text-indigo-600 shadow-sm"
                  }`}
                >
                  <Award size={22} />
                </div>

                <div>
                  <h3
                    className={`font-display font-semibold text-sm sm:text-base leading-snug ${
                      theme === "dark" ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {cert.title}
                  </h3>
                  <div className="flex items-center space-x-2 mt-1.5 flex-wrap gap-y-1">
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                        theme === "dark" ? "bg-slate-900 text-slate-400" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {cert.provider}
                    </span>
                    <span className="text-[10px] text-slate-400 font-sans">- {cert.date}</span>
                  </div>
                </div>
              </div>

              {/* Click button */}
              <a
                id={`cert-link-btn-${idx}`}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className={`p-2.5 rounded-lg border transition-all cursor-pointer ${
                  theme === "dark"
                    ? "border-slate-800 bg-slate-900/40 text-slate-400 hover:text-white hover:border-slate-700"
                    : "border-slate-200 bg-white text-slate-500 hover:text-indigo-600 hover:border-indigo-300 shadow-sm"
                }`}
                title="Verify Certificate Credentials"
              >
                <ExternalLink size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


