import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, Github, Linkedin } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { personalInfo } from "../data";

export function Contact({ theme }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please complete all inputs before sending.");
      return;
    }

    setSubmitting(true);
    setError("");

    const subject = encodeURIComponent(`Portfolio contact from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );

    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSuccess(true);
    setName("");
    setEmail("");
    setMessage("");
    setSubmitting(false);
  };

  return (
    <section id="contact" className="py-24 px-6 sm:px-8 relative overflow-hidden">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p
            className={`font-mono text-xs font-semibold tracking-widest uppercase mb-3 ${
              theme === "dark" ? "text-violet-400" : "text-indigo-600"
            }`}
          >
            Get In Touch
          </p>
          <h2
            className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${
              theme === "dark" ? "text-white" : "text-slate-900"
            }`}
          >
            Contact Me
          </h2>
          <div
            className={`h-1 w-12 mx-auto mt-4 rounded-full ${
              theme === "dark" ? "bg-violet-500/50" : "bg-indigo-600/50"
            }`}
          />
        </div>

        {/* Contact Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Card Left: Contact details */}
          <motion.div
            id="contact-info-card"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className={`lg:col-span-5 rounded-2xl p-8 sm:p-10 flex flex-col justify-between ${
              theme === "dark" ? "glass-effect-dark" : "glass-effect-light"
            }`}
          >
            <div>
              <h3
                className={`font-display text-xl font-bold mb-4 ${
                  theme === "dark" ? "text-white" : "text-slate-900"
                }`}
              >
                Let's discuss.
              </h3>
              <p className={`text-sm leading-relaxed mb-8 ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                I am open to developer and engineering opportunities. If you are a recruiter, engineering lead, or would like to connect, please message me.
              </p>

              {/* Direct Info list */}
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <span
                    className={`h-10 w-10 flex items-center justify-center rounded-xl ${
                      theme === "dark" ? "bg-slate-950 text-violet-400 border border-white/5" : "bg-indigo-50 text-indigo-600"
                    }`}
                  >
                    <Mail size={18} />
                  </span>
                  <div>
                    <p className="text-[9px] uppercase font-mono tracking-widest text-slate-400">Email Direct</p>
                    <a
                      id="contact-email-val"
                      href={`mailto:${personalInfo.email}`}
                      className={`text-sm font-medium transition-colors ${
                        theme === "dark" ? "text-white hover:text-violet-300" : "text-slate-900 hover:text-indigo-600"
                      }`}
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <span
                    className={`h-10 w-10 flex items-center justify-center rounded-xl ${
                      theme === "dark" ? "bg-slate-950 text-violet-400 border border-white/5" : "bg-indigo-50 text-indigo-600"
                    }`}
                  >
                    <Phone size={18} />
                  </span>
                  <div>
                    <p className="text-[9px] uppercase font-mono tracking-widest text-slate-400">Mobile Phone</p>
                    <a
                      id="contact-phone-val"
                      href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                      className={`text-sm font-medium transition-colors ${
                        theme === "dark" ? "text-white hover:text-violet-300" : "text-slate-900 hover:text-indigo-600"
                      }`}
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <span
                    className={`h-10 w-10 flex items-center justify-center rounded-xl ${
                      theme === "dark" ? "bg-slate-950 text-violet-400 border border-white/5" : "bg-indigo-50 text-indigo-600"
                    }`}
                  >
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="text-[9px] uppercase font-mono tracking-widest text-slate-400">Location</p>
                    <p className={`text-sm font-medium ${theme === "dark" ? "text-slate-200" : "text-slate-800"}`}>
                      {personalInfo.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Micro Social icons footer in Left Card */}
            <div className="pt-6 mt-8 border-t border-slate-600/10 flex items-center space-x-4">
              <a
                id="contact-left-card-github"
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className={`p-2.5 rounded-lg border transition-all cursor-pointer ${
                  theme === "dark"
                    ? "border-slate-800 bg-slate-950 text-slate-400 hover:text-white hover:border-slate-700"
                    : "border-slate-200 bg-white shadow-sm text-slate-500 hover:text-indigo-600 hover:border-indigo-300"
                }`}
                title="Github link"
              >
                <Github size={16} />
              </a>

              <a
                id="contact-left-card-linkedin"
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className={`p-2.5 rounded-lg border transition-all cursor-pointer ${
                  theme === "dark"
                    ? "border-slate-800 bg-slate-950 text-slate-400 hover:text-white hover:border-slate-700"
                    : "border-slate-200 bg-white shadow-sm text-slate-500 hover:text-indigo-600 hover:border-indigo-300"
                }`}
                title="LinkedIn link"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </motion.div>

          {/* Form Card Right */}
          <motion.div
            id="contact-form-card"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className={`lg:col-span-7 rounded-2xl p-8 sm:p-10 flex flex-col justify-center relative overflow-hidden ${
              theme === "dark" ? "glass-effect-dark" : "glass-effect-light"
            }`}
          >
            <AnimatePresence mode="wait">
              {success ? (
                /* Success visual state */
                <motion.div
                  id="contact-form-success-alert"
                  key="success-state"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-10"
                >
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.1 }}
                    className="h-16 w-16 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-6 text-emerald-400"
                  >
                    <CheckCircle size={32} />
                  </motion.div>
                  <h3
                    className={`font-display text-2xl font-bold mb-3 ${
                      theme === "dark" ? "text-white" : "text-slate-900"
                    }`}
                  >
                    Email Draft Opened
                  </h3>
                  <p className={`text-sm max-w-md mx-auto mb-8 ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                    Your email app should open with the message filled in. Please review it and press send there.
                  </p>
                  <button
                    id="contact-form-reset-btn"
                    onClick={() => setSuccess(false)}
                    className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider font-mono uppercase border transition-all duration-300 cursor-pointer ${
                      theme === "dark"
                        ? "border-slate-800 bg-slate-950 text-slate-300 hover:bg-slate-900 hover:text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                /* Standard Contact input items */
                <motion.form
                  id="contact-actual-form-el"
                  key="standard-form-state"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name Input */}
                    <div className="flex flex-col space-y-2">
                      <label
                        className={`text-[10px] font-mono uppercase tracking-widest ${
                          theme === "dark" ? "text-slate-400" : "text-slate-500"
                        }`}
                        htmlFor="name"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-input-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className={`rounded-xl px-4 py-3 text-sm font-medium border outline-none transition-all ${
                          theme === "dark"
                            ? "bg-slate-950/50 border-slate-800 text-white focus:border-violet-500/50 focus:bg-slate-950"
                            : "bg-white border-slate-200 text-slate-900 focus:border-indigo-600/50"
                        }`}
                      />
                    </div>

                    {/* Email Input */}
                    <div className="flex flex-col space-y-2">
                      <label
                        className={`text-[10px] font-mono uppercase tracking-widest ${
                          theme === "dark" ? "text-slate-400" : "text-slate-500"
                        }`}
                        htmlFor="email"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-input-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className={`rounded-xl px-4 py-3 text-sm font-medium border outline-none transition-all ${
                          theme === "dark"
                            ? "bg-slate-950/50 border-slate-800 text-white focus:border-violet-500/50 focus:bg-slate-950"
                            : "bg-white border-slate-200 text-slate-900 focus:border-indigo-600/50"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Message body input */}
                  <div className="flex flex-col space-y-2">
                    <label
                      className={`text-[10px] font-mono uppercase tracking-widest ${
                        theme === "dark" ? "text-slate-400" : "text-slate-500"
                      }`}
                      htmlFor="message"
                    >
                      Message Body
                    </label>
                    <textarea
                      id="contact-input-message"
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={5}
                      placeholder="Hi Vishal, I would like to connect"
                      className={`rounded-xl px-4 py-3 text-sm font-medium border outline-none transition-all resize-none ${
                        theme === "dark"
                          ? "bg-slate-950/50 border-slate-800 text-white focus:border-violet-500/50 focus:bg-slate-950"
                          : "bg-white border-slate-200 text-slate-900 focus:border-indigo-600/50"
                      }`}
                    />
                  </div>

                  {error && (
                    <motion.p
                      id="contact-form-error-msg"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-xs text-rose-500 font-medium"
                    >
                      {error}
                    </motion.p>
                  )}

                  {/* Submit Button */}
                  <button
                    id="contact-submit-btn"
                    type="submit"
                    disabled={submitting}
                    className={`w-full py-3.5 rounded-full font-medium flex items-center justify-center space-x-2 transition-all cursor-pointer group shadow-lg ${
                      submitting ? "opacity-70 cursor-not-allowed" : "hover:scale-[1.01]"
                    } ${
                      theme === "dark"
                        ? "bg-violet-600 hover:bg-violet-500 text-white shadow-violet-950/25"
                        : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/15"
                    }`}
                  >
                    <span>{submitting ? "Sending..." : "Send Message"}</span>
                    {!submitting && (
                      <Send size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}



