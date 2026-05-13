import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WHATSAPP = "918178940931";

const waGreeting = encodeURIComponent(
  "Hi YR Creations! 👋 I found you through your website and would love to discuss a project. Can we connect?"
);

/* ── Social icons — Instagram, YouTube, WhatsApp only ── */
const socials = [
  {
    name: "Instagram",
    color: "#E1306C",
    href: "https://www.instagram.com/yr_.creations_/?hl=en",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
  },
  {
    name: "YouTube",
    color: "#FF0000",
    href: "https://www.youtube.com/@Yr.cinemas.shorts/featured",
    path: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    name: "WhatsApp",
    color: "#25D366",
    href: `https://wa.me/${WHATSAPP}?text=${waGreeting}`,
    path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
  },
];

/* ── Photographer Boy SVG ── */
function PhotographerBoy() {
  return (
    <motion.div
      className="relative mb-8 flex justify-start"
      initial={{ x: -50, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 50, damping: 15 }}
    >
      <svg width="180" height="180" viewBox="0 0 180 180" fill="none">
        <path d="M50 180 L50 120 C50 90, 110 90, 110 120 L110 180 Z" fill="#1e1b4b" />
        <circle cx="80" cy="65" r="25" fill="#fcd6b2" />
        <path d="M50 65 Q50 35 80 35 Q110 35 110 65 Q110 50 80 45 Q50 50 50 65 Z" fill="#111827" />
        <rect x="85" y="55" width="45" height="30" rx="4" fill="#1f2937" />
        <circle cx="107" cy="70" r="10" fill="#374151" stroke="#9ca3af" strokeWidth="2" />
        <circle cx="107" cy="70" r="4" fill="#000" />
        <rect x="95" y="45" width="15" height="10" rx="2" fill="#d1d5db" />
        <path d="M60 125 Q50 90 85 75" fill="none" stroke="#fcd6b2" strokeWidth="12" strokeLinecap="round" />
        <path d="M100 125 Q110 100 115 80" fill="none" stroke="#fcd6b2" strokeWidth="12" strokeLinecap="round" />
        <motion.circle
          cx="102" cy="50" r="40"
          fill="url(#flashGrad)"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 2] }}
          transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 3 }}
        />
        <defs>
          <radialGradient id="flashGrad" cx="0.5" cy="0.5" r="0.5">
            <stop stopColor="#ffffff" offset="0%"/>
            <stop stopColor="rgba(255,255,255,0)" offset="100%"/>
          </radialGradient>
        </defs>
      </svg>
    </motion.div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", project: "", message: "" });
  const [focused, setFocused] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hi YR Creations! 🎬\n\nContact Form Message:\n• Name: ${formData.name}\n• Email: ${formData.email}\n• Project: ${formData.project}\n• Message: ${formData.message}`
    );
    window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank");
    setFormData({ name: "", email: "", project: "", message: "" });
  };

  const inputCls = (field) =>
    `w-full px-5 py-4 rounded-xl text-sm transition-all duration-300 outline-none bg-white/[0.04] border ${
      focused === field ? "border-purple-500/50 bg-white/[0.06]" : "border-white/10"
    } text-white placeholder-gray-600`;

  return (
    <section id="contact" className="relative pt-32 pb-28 px-6 overflow-hidden bg-[#060608]">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(168,85,247,0.1), transparent)" }}
      />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <div className="mb-16 text-center lg:text-left">
          <span className="text-xs font-semibold tracking-[0.3em] uppercase block mb-3" style={{ color: "#a855f7" }}>Get In Touch</span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
            Let's Create{" "}
            <span style={{ background: "linear-gradient(135deg, #a855f7, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Together
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">

          {/* ── Left: Photographer + Form ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3"
          >
            <PhotographerBoy />

            <div className="p-8 sm:p-10 rounded-3xl border shadow-xl bg-[#0a0a14]/90 backdrop-blur-xl border-white/10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-medium tracking-wider uppercase mb-2 text-gray-400">Name</label>
                    <input type="text" name="name" placeholder="Your name" value={formData.name} onChange={handleChange}
                      onFocus={() => setFocused("name")} onBlur={() => setFocused(null)} className={inputCls("name")} required />
                  </div>
                  <div>
                    <label className="block text-xs font-medium tracking-wider uppercase mb-2 text-gray-400">Email</label>
                    <input type="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange}
                      onFocus={() => setFocused("email")} onBlur={() => setFocused(null)} className={inputCls("email")} required />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium tracking-wider uppercase mb-2 text-gray-400">Project Type</label>
                  <select name="project" value={formData.project} onChange={handleChange}
                    onFocus={() => setFocused("project")} onBlur={() => setFocused(null)} className={inputCls("project")} required>
                    <option value="">Select a project type</option>
                    <option value="film">Short Film</option>
                    <option value="song">Song / Music Video</option>
                    <option value="reels">Reels / Social Content</option>
                    <option value="commercial">Commercial / Ad</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium tracking-wider uppercase mb-2 text-gray-400">Message</label>
                  <textarea name="message" rows={4} placeholder="Tell us about your project..." value={formData.message} onChange={handleChange}
                    onFocus={() => setFocused("message")} onBlur={() => setFocused(null)} className={`${inputCls("message")} resize-none`} required />
                </div>

                <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-xl font-semibold text-sm tracking-wide text-white transition-shadow duration-300 flex items-center justify-center gap-2"
                  style={{ background: "linear-gradient(135deg, #a855f7, #3b82f6)", boxShadow: "0 0 30px rgba(168,85,247,0.3)" }}>
                  {/* WhatsApp icon */}
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  Send via WhatsApp
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* ── Right: Contact Info + Socials ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col gap-8 lg:mt-32"
          >
            {/* Contact info cards */}
            {[
              { icon: "M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75", label: "Email", value: "yr.creations.flims@gmail.com" },
              { icon: "M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z", label: "Phone", value: "+91 8178940931" },
            ].map((info) => (
              <div key={info.label} className="w-full p-6 rounded-2xl border flex items-center gap-5 bg-[#0a0a14]/80 backdrop-blur-md border-white/5">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(168,85,247,0.15)", color: "#a855f7" }}>
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={info.icon}/>
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-bold tracking-widest uppercase text-gray-500">{info.label}</div>
                  <div className="font-semibold text-base mt-1 text-white">{info.value}</div>
                </div>
              </div>
            ))}

            {/* Follow Us — Instagram, YouTube, WhatsApp */}
            <div className="w-full p-8 rounded-3xl border text-center bg-[#0a0a14]/80 backdrop-blur-md border-white/5">
              <p className="text-xs font-bold tracking-[0.25em] uppercase mb-5 text-gray-500">
                Connect With Us
              </p>
              <div className="flex justify-center gap-4">
                {socials.map((s) => (
                  <motion.a
                    key={s.name} href={s.href}
                    target="_blank" rel="noopener noreferrer"
                    aria-label={s.name}
                    whileHover={{ scale: 1.15, y: -4 }} whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300 shadow-md"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      color: "#ccc",
                      border: "1px solid rgba(255,255,255,0.1)"
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = s.color + "22"; e.currentTarget.style.color = s.color; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "#ccc"; }}
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d={s.path} />
                    </svg>
                  </motion.a>
                ))}
              </div>
              {/* WhatsApp CTA text */}
              <p className="mt-4 text-xs text-gray-600">
                Tap <span style={{ color: "#25D366" }}>WhatsApp</span> to message us directly
              </p>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 border-white/5 text-gray-600">
          <div className="text-sm">© 2025 YR Creations. All rights reserved.</div>
          <div className="flex items-center gap-1 text-sm">
            <span>Crafted with</span>
            <span className="text-red-500 animate-pulse">♥</span>
            <span>by YR Creations</span>
          </div>
        </div>
      </div>
    </section>
  );
}
