import { Code2, GraduationCap, Heart, Terminal } from "lucide-react";
import { motion } from "motion/react";
import { personalInfo } from "../data";

export function About({ theme }) {
  const cards = [
    {
      icon: <GraduationCap className="h-5 w-5 text-violet-500" />,
      title: "Academic Background",
      text: "Currently pursuing B.Tech in Computer Science and Engineering at Lovely Professional University, keeping an active CGPA of 7.76."
    },
    {
      icon: <Terminal className="h-5 w-5 text-indigo-500" />,
      title: "Full Stack Passion",
      text: "Interested in connecting responsive React frontends with secure, well-structured Node.js and Express.js APIs."
    },
    {
      icon: <Code2 className="h-5 w-5 text-emerald-500" />,
      title: "Practical Builder",
      text: "I focus on projects that demonstrate authentication, API integration, database handling, and usable dashboards."
    }
  ];

  return (
    <section id="about" className="py-24 px-6 sm:px-8 relative overflow-hidden">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p
            className={`font-mono text-xs font-semibold tracking-widest uppercase mb-3 ${
              theme === "dark" ? "text-violet-400" : "text-indigo-600"
            }`}
          >
            Who I Am
          </p>
          <h2
            className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${
              theme === "dark" ? "text-white" : "text-slate-900"
            }`}
          >
            About Me
          </h2>
          <div
            className={`h-1 w-12 mx-auto mt-4 rounded-full ${
              theme === "dark" ? "bg-violet-500/50" : "bg-indigo-600/50"
            }`}
          />
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Story Text Left */}
          <motion.div
            id="about-bio-card"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className={`lg:col-span-7 rounded-2xl p-8 sm:p-10 ${
              theme === "dark" ? "glass-effect-dark" : "glass-effect-light"
            } flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    theme === "dark"
                      ? "bg-violet-600/10 text-violet-400 border border-violet-500/15"
                      : "bg-indigo-600/10 text-indigo-600"
                  }`}
                >
                  <Heart size={20} className="fill-current" />
                </span>
                <h3
                  className={`text-xl font-display font-semibold ${
                    theme === "dark" ? "text-white" : "text-slate-900"
                  }`}
                >
                  How I Build
                </h3>
              </div>

              <div
                className={`space-y-4 text-sm sm:text-base leading-relaxed ${
                  theme === "dark" ? "text-slate-300" : "text-slate-600"
                }`}
              >
                <p>{personalInfo.bio}</p>
                <p>
                  I like building applications that feel clear from both sides: simple for users to navigate and organized for developers to extend. My usual process starts with understanding the flow, shaping the data, then building the UI and API around that structure.
                </p>
                <p>
                  I care about clean interfaces, reliable authentication, readable code, and steady improvement through real projects. Right now, I am focused on strengthening my MERN stack skills while learning how to make full-stack products more secure, responsive, and practical.
                </p>
              </div>
            </div>

            {/* Micro details row */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-600/10 text-center">
              <div>
                <p
                  className={`font-display text-2xl font-bold ${
                    theme === "dark" ? "text-violet-400" : "text-indigo-600"
                  }`}
                >
                  LPU
                </p>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-mono">B.Tech CSE</p>
              </div>
              <div>
                <p
                  className={`font-display text-2xl font-bold ${
                    theme === "dark" ? "text-violet-400" : "text-indigo-600"
                  }`}
                >
                  7.76
                </p>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-mono">Current CGPA</p>
              </div>
            </div>
          </motion.div>

          {/* Cards Stack Right */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {cards.map((card, idx) => (
              <motion.div
                id={`about-stack-card-${idx}`}
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className={`rounded-xl p-6 flex items-start space-x-4 transition-all duration-300 ${
                  theme === "dark"
                    ? "glass-effect-dark hover:bg-slate-900/60 hover:border-violet-500/20"
                    : "glass-effect-light hover:bg-white hover:border-indigo-500/20 hover:shadow-lg hover:shadow-indigo-500/5"
                }`}
              >
                <span
                  className={`mt-1 p-2 rounded-lg flex items-center justify-center ${
                    theme === "dark" ? "bg-slate-900 border border-white/5" : "bg-white shadow-sm border border-slate-100"
                  }`}
                >
                  {card.icon}
                </span>
                <div className="flex-1 text-left">
                  <h4
                    className={`font-display font-medium text-base mb-1.5 ${
                      theme === "dark" ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {card.title}
                  </h4>
                  <p className={`text-xs sm:text-sm leading-relaxed ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                    {card.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
