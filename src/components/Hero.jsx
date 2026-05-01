import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

/* ─── Sparkle star SVG ─── */
function Sparkle({ x, y, delay, size = 16 }) {
  return (
    <motion.svg
      width={size} height={size} viewBox="0 0 16 16"
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      initial={{ opacity: 0, scale: 0, rotate: 0 }}
      animate={{ opacity: [0, 1, 0], scale: [0, 1.3, 0], rotate: [0, 180] }}
      transition={{ duration: 0.9, delay, ease: "easeOut" }}
    >
      <path d="M8 0l1.8 6.2L16 8l-6.2 1.8L8 16l-1.8-6.2L0 8l6.2-1.8Z"
        fill="url(#sparkGrad)" />
      <defs>
        <linearGradient id="sparkGrad" x1="0" y1="0" x2="16" y2="16">
          <stop stopColor="#fbbf24" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}

/* ─── Cinema camera ─── */
function CinemaCamera() {
  return (
    <svg width="140" height="90" viewBox="0 0 140 90" fill="none" className="drop-shadow-2xl">
      {/* Body */}
      <rect x="10" y="20" width="80" height="50" rx="8" fill="url(#camBody)" />
      {/* Lens ring */}
      <circle cx="50" cy="45" r="20" fill="none" stroke="url(#lensRing)" strokeWidth="3" />
      <circle cx="50" cy="45" r="14" fill="#0a0a14" />
      <circle cx="50" cy="45" r="8" fill="url(#lensInner)" />
      {/* Lens flare */}
      <ellipse cx="44" cy="39" rx="3.5" ry="2" fill="rgba(255,255,255,0.15)" transform="rotate(-25 44 39)" />
      {/* Film reels */}
      {[28, 62].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="20" r="10" fill="url(#reelGrad)" />
          <circle cx={cx} cy="20" r="4" fill="#0a0a14" />
          {[0, 72, 144, 216, 288].map((a) => {
            const r = (a * Math.PI) / 180;
            return <circle key={a} cx={cx + 7 * Math.cos(r)} cy={20 + 7 * Math.sin(r)} r="1.5" fill="#1a1a2e" />;
          })}
        </g>
      ))}
      {/* Viewfinder */}
      <rect x="90" y="28" width="28" height="16" rx="3" fill="url(#camBody)" />
      <rect x="93" y="31" width="22" height="10" rx="2" fill="#0a0a14" />
      {/* Film strip bottom */}
      <rect x="10" y="70" width="80" height="8" rx="0" fill="#0f0f1a" />
      {[14, 23, 32, 41, 50, 59, 68, 77, 86].map((x) => (
        <rect key={x} x={x} y="72" width="4" height="4" rx="1" fill="#1e1e30" />
      ))}
      <defs>
        <linearGradient id="camBody" x1="10" y1="20" x2="90" y2="70">
          <stop stopColor="#1e1b4b" /><stop offset="1" stopColor="#312e81" />
        </linearGradient>
        <linearGradient id="lensRing" x1="30" y1="25" x2="70" y2="65">
          <stop stopColor="#a855f7" /><stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
        <radialGradient id="lensInner" cx="0.35" cy="0.35" r="0.7">
          <stop stopColor="#7c3aed" /><stop offset="1" stopColor="#1e1b4b" />
        </radialGradient>
        <linearGradient id="reelGrad" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#6d28d9" /><stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ─── Film strip decoration ─── */
function FilmStripBar() {
  return (
    <div className="flex items-center justify-center">
      <div className="flex bg-[#0c0c18] rounded-md overflow-hidden border border-white/5">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="flex flex-col justify-between" style={{ width: 32, height: 48, padding: "3px 2px" }}>
            <div style={{ height: 6, background: "#1a1a30", borderRadius: 1 }} />
            <div style={{ height: 24, background: "rgba(139,92,246,0.06)", borderRadius: 1 }} />
            <div style={{ height: 6, background: "#1a1a30", borderRadius: 1 }} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Background floating dots ─── */
const dots = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  delay: Math.random() * 8,
  dur: 12 + Math.random() * 10,
  size: 1.5 + Math.random() * 2,
  color: ["rgba(168,85,247,0.5)", "rgba(59,130,246,0.5)", "rgba(236,72,153,0.35)"][i % 3],
}));

/* ═══════════════════════════════════════════════════════════════
   HERO COMPONENT
   Animation sequence:
   1. Camera drops in (0.5s)
   2. Shutter flash (2s)
   3. "YR" reveals with sparkles (2.5s)
   4. Film strip + "CREATIONS" types (3.5s)
   5. Camera exits (5.5s)
   6. Final combined logo + CTAs (6s)
   ═══════════════════════════════════════════════════════════════ */

export default function Hero() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");
  const WORD = "CREATIONS";

  // Timeline
  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 500),   // camera appears
      setTimeout(() => setStep(2), 2000),  // flash
      setTimeout(() => setStep(3), 2500),  // YR + sparkles
      setTimeout(() => setStep(4), 3800),  // film strip + start typing
      setTimeout(() => setStep(5), 5800),  // camera exits
      setTimeout(() => setStep(6), 6400),  // final state
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  // Typewriter for CREATIONS
  useEffect(() => {
    if (step < 4) return;
    if (typed.length >= WORD.length) return;
    const t = setTimeout(() => setTyped(WORD.slice(0, typed.length + 1)), 110);
    return () => clearTimeout(t);
  }, [step, typed]);

  // Flash effect
  const [flash, setFlash] = useState(false);
  useEffect(() => {
    if (step === 2) {
      setFlash(true);
      setTimeout(() => setFlash(false), 250);
    }
  }, [step]);

  // Sparkle positions around "YR"
  const sparkles = [
    { x: -30, y: -30, delay: 0 }, { x: 50, y: -40, delay: 0.08 },
    { x: 110, y: -25, delay: 0.15 }, { x: 130, y: 20, delay: 0.22 },
    { x: 100, y: 60, delay: 0.1 }, { x: -20, y: 55, delay: 0.18 },
    { x: -40, y: 15, delay: 0.05 }, { x: 60, y: -50, delay: 0.12 },
  ];

  // Mouse parallax
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const handleMouse = useCallback((e) => {
    setMouse({
      x: (e.clientX / window.innerWidth - 0.5) * 2,
      y: (e.clientY / window.innerHeight - 0.5) * 2,
    });
  }, []);
  useEffect(() => {
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [handleMouse]);

  return (
    <section
      id="hero"
      className={`relative min-h-screen flex items-center justify-center overflow-hidden ${
        isDark ? "bg-[#04040a]" : "bg-[#f5f3ff]"
      }`}
    >
      {/* ── Film strips on both edges ── */}
      {["left-0", "right-0"].map((side) => (
        <div
          key={side}
          className={`absolute top-0 ${side} h-full flex flex-col items-center pointer-events-none z-0 overflow-hidden`}
          style={{ opacity: isDark ? 0.15 : 0.07, width: 32 }}
        >
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} style={{ width: 28, height: 22, background: "white", borderRadius: 2, margin: "3px 0", flexShrink: 0 }} />
          ))}
        </div>
      ))}

      {/* ── Flash overlay ── */}
      <AnimatePresence>
        {flash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.95, 0] }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200] bg-white pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* ── Background glow orbs ── */}
      <motion.div
        animate={{ x: mouse.x * 30, y: mouse.y * 30 }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ top: "5%", left: "10%", background: "radial-gradient(circle, rgba(139,92,246,0.15), transparent 70%)", filter: "blur(40px)" }}
      />
      <motion.div
        animate={{ x: mouse.x * -25, y: mouse.y * -25 }}
        transition={{ type: "spring", stiffness: 40, damping: 20 }}
        className="absolute w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ bottom: "10%", right: "10%", background: "radial-gradient(circle, rgba(59,130,246,0.12), transparent 70%)", filter: "blur(40px)" }}
      />

      {/* ── Grid pattern ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: isDark
            ? "linear-gradient(rgba(255,255,255,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.02) 1px,transparent 1px)"
            : "linear-gradient(rgba(0,0,0,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,0.03) 1px,transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      {/* ── Floating dots ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {dots.map((d) => (
          <motion.div
            key={d.id}
            className="absolute rounded-full"
            style={{ left: `${d.x}%`, bottom: -10, width: d.size, height: d.size, background: d.color }}
            animate={{ y: [0, -(typeof window !== "undefined" ? window.innerHeight + 50 : 900)], opacity: [0, 0.7, 0.7, 0] }}
            transition={{ duration: d.dur, delay: d.delay, repeat: Infinity, ease: "easeOut" }}
          />
        ))}
      </div>

      {/* ═══ ANIMATION STAGE ═══ */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 w-full max-w-4xl">

        {/* ── Step 1–4: Camera comes in ── */}
        <AnimatePresence>
          {step >= 1 && step < 5 && (
            <motion.div
              initial={{ y: -250, opacity: 0, scale: 0.5, rotate: -10 }}
              animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }}
              exit={{ y: -300, opacity: 0, scale: 0.4, transition: { duration: 0.6, ease: "easeIn" } }}
              transition={{ type: "spring", stiffness: 80, damping: 12 }}
              className="relative mb-8"
            >
              <CinemaCamera />
              {/* Lens glow pulse */}
              <motion.div
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute pointer-events-none"
                style={{ left: "26%", top: "38%", width: 40, height: 40, borderRadius: "50%", background: "radial-gradient(circle, rgba(168,85,247,0.5), transparent)", filter: "blur(8px)" }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Step 3+: "YR" with sparkles ── */}
        <AnimatePresence>
          {step >= 3 && (
            <motion.div
              className="relative flex items-center justify-center mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {/* Sparkles — only on step 3 */}
              {step === 3 &&
                sparkles.map((s, i) => (
                  <Sparkle key={i} x={s.x} y={s.y} delay={s.delay} size={18} />
                ))}
              {/* Letters */}
              {"YR".split("").map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40, scale: 0.3 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 160, damping: 14, delay: i * 0.15 }}
                  className="font-black text-8xl md:text-[10rem] leading-none"
                  style={{
                    background: "linear-gradient(135deg, #a855f7, #3b82f6, #ec4899)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    filter: isDark ? "drop-shadow(0 0 40px rgba(168,85,247,0.35))" : "none",
                  }}
                >
                  {ch}
                </motion.span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Step 4+: Film strip with typed CREATIONS ── */}
        <AnimatePresence>
          {step >= 4 && (
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "center" }}
              className="relative mb-4"
            >
              <FilmStripBar />
              {/* Typed text overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-bold text-lg md:text-2xl tracking-[0.45em] text-white/90">
                  {typed}
                  {typed.length < WORD.length && (
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="text-purple-400"
                    >
                      |
                    </motion.span>
                  )}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Step 6: Final combined state ── */}
        <AnimatePresence>
          {step >= 6 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className={`text-lg md:text-xl max-w-lg text-center leading-relaxed mt-4 ${isDark ? "text-gray-400" : "text-gray-500"}`}
              >
                We don't just shoot —{" "}
                <span className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
                  we craft cinematic experiences
                </span>{" "}
                that last forever.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-8 flex flex-wrap gap-4 justify-center"
              >
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white font-semibold text-sm tracking-wide hover:scale-105 transition-transform duration-300"
                  style={{ background: "linear-gradient(135deg, #a855f7, #3b82f6)", boxShadow: "0 0 30px rgba(168,85,247,0.4)" }}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                  </svg>
                  View Our Work
                </a>
                <a
                  href="#contact"
                  className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm border-2 hover:scale-105 transition-all duration-300 ${
                    isDark ? "border-white/20 text-white hover:bg-white/5" : "border-gray-300 text-gray-800 hover:bg-gray-50"
                  }`}
                >
                  Get In Touch
                </a>
              </motion.div>

              {/* Mini stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className={`mt-12 flex gap-10 pt-8 border-t ${isDark ? "border-white/10" : "border-gray-200"}`}
              >
                {[
                  ["4+", "Projects"],
                  ["2+", "Years"],
                  ["Happy", "Clients"],
                ].map(([n, l]) => (
                  <div key={l} className="text-center">
                    <div
                      className="text-2xl font-black"
                      style={{
                        background: "linear-gradient(135deg, #a855f7, #3b82f6)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {n}
                    </div>
                    <div className={`text-xs tracking-widest uppercase mt-0.5 ${isDark ? "text-gray-500" : "text-gray-400"}`}>{l}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>


    </section>
  );
}