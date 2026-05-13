import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WHATSAPP = "918178940931";

/* ── Simple localStorage auth ── */
function getUsers() {
  try { return JSON.parse(localStorage.getItem("yr_users") || "{}"); } catch { return {}; }
}
function saveUsers(u) { localStorage.setItem("yr_users", JSON.stringify(u)); }
function getCurrentUser() { return localStorage.getItem("yr_current_user") || null; }
function setCurrentUser(email) { localStorage.setItem("yr_current_user", email); }

const serviceOptions = [
  "Film Production",
  "Commercial & Ads",
  "Music Videos",
  "Post-Production",
  "Reels / Social Content",
  "Photography",
  "Other",
];

export default function BookingModal({ onClose, preselectedService }) {
  const [step, setStep] = useState(getCurrentUser() ? 2 : 1); // skip login if already logged in
  const [authTab, setAuthTab] = useState("login");
  const [authForm, setAuthForm] = useState({ name: "", email: "", password: "" });
  const [authError, setAuthError] = useState("");

  const [bookingForm, setBookingForm] = useState({
    name: "", phone: "", service: preselectedService || "", address: "", details: "", budget: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(null);

  /* ── Auth handlers ── */
  const handleLogin = (e) => {
    e.preventDefault();
    setAuthError("");
    const users = getUsers();
    const user = users[authForm.email];
    if (!user) return setAuthError("No account found. Please sign up.");
    if (user.password !== authForm.password) return setAuthError("Wrong password.");
    setCurrentUser(authForm.email);
    window.dispatchEvent(new Event("yr-auth-change"));
    setBookingForm(f => ({ ...f, name: user.name }));
    setStep(2);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setAuthError("");
    const users = getUsers();
    if (users[authForm.email]) return setAuthError("Account already exists. Please log in.");
    if (authForm.password.length < 6) return setAuthError("Password must be at least 6 characters.");
    users[authForm.email] = { name: authForm.name, password: authForm.password };
    saveUsers(users);
    setCurrentUser(authForm.email);
    window.dispatchEvent(new Event("yr-auth-change"));
    setBookingForm(f => ({ ...f, name: authForm.name }));
    setStep(2);
  };

  const handleBooking = (e) => {
    e.preventDefault();
    // Send to WhatsApp
    const msg = encodeURIComponent(
      `Hi YR Creations! 🎬\n\nNew Booking Request:\n• Name: ${bookingForm.name}\n• Phone: ${bookingForm.phone}\n• Service: ${bookingForm.service}\n• Address: ${bookingForm.address}\n• Budget: ${bookingForm.budget}\n• Details: ${bookingForm.details}`
    );
    window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank");
    setSubmitted(true);
  };

  const inputCls = (field) =>
    `w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 bg-white/[0.06] border ${
      focused === field ? "border-cyan-500/60 bg-white/[0.09]" : "border-white/10"
    } text-white placeholder-gray-600`;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[999] flex items-center justify-center p-4"
        style={{ backgroundColor: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)" }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        {/* Glow */}
        <div className="pointer-events-none absolute inset-0" style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(6,182,212,0.08), transparent 70%)"
        }} />

        <motion.div
          initial={{ scale: 0.92, y: 40, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.92, y: 40, opacity: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          className="relative w-full max-w-lg rounded-3xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #060610 0%, #0a0a18 100%)",
            border: "1px solid rgba(6,182,212,0.25)",
            boxShadow: "0 0 60px rgba(6,182,212,0.12), 0 40px 80px rgba(0,0,0,0.6)",
            maxHeight: "90vh",
            overflowY: "auto",
          }}
        >
          {/* Header */}
          <div className="relative px-8 pt-8 pb-6 border-b border-white/5">
            {/* Logo at top */}
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/yrcreations.png"
                alt="YR Creations"
                className="h-10 w-10 object-contain rounded-full"
                style={{ filter: "brightness(1.1) drop-shadow(0 0 8px rgba(168,85,247,0.5))" }}
              />
              <div>
                <span
                  className="block text-base font-black tracking-wide"
                  style={{
                    background: "linear-gradient(90deg,#a855f7,#3b82f6)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  YR Creations
                </span>
                <span className="block text-[9px] tracking-[0.25em] uppercase text-gray-600 mt-0.5">
                  Yours Vision, Our Creation
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-1.5 h-8 rounded-full" style={{ background: "linear-gradient(180deg,#06b6d4,#a855f7)" }} />
              <div>
                <h2 className="text-xl font-black text-white tracking-tight">
                  {step === 1 ? "Welcome Back" : submitted ? "Booking Confirmed!" : "Book a Session"}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5 tracking-wide">
                  {step === 1 ? "Log in or create an account to continue" : submitted ? "We'll be in touch soon!" : "Fill in the details below"}
                </p>
              </div>
            </div>
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:text-white transition-colors"
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="px-8 py-7">

            {/* ── STEP 1: Auth ── */}
            {step === 1 && (
              <>
                {/* Tab toggle */}
                <div className="flex mb-6 p-1 rounded-xl" style={{ background: "rgba(255,255,255,0.05)" }}>
                  {["login", "signup"].map(tab => (
                    <button
                      key={tab}
                      onClick={() => { setAuthTab(tab); setAuthError(""); }}
                      className="flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-300"
                      style={{
                        background: authTab === tab ? "rgba(6,182,212,0.2)" : "transparent",
                        color: authTab === tab ? "#06b6d4" : "#6b7280",
                        border: authTab === tab ? "1px solid rgba(6,182,212,0.3)" : "1px solid transparent",
                      }}
                    >
                      {tab === "login" ? "Log In" : "Create Account"}
                    </button>
                  ))}
                </div>

                <form onSubmit={authTab === "login" ? handleLogin : handleSignup} className="space-y-4">
                  {authTab === "signup" && (
                    <div>
                      <label className="block text-xs font-medium tracking-wider uppercase mb-1.5 text-gray-500">Full Name</label>
                      <input
                        type="text" placeholder="Yatin Rao" required
                        value={authForm.name}
                        onChange={e => setAuthForm(f => ({ ...f, name: e.target.value }))}
                        onFocus={() => setFocused("auth-name")} onBlur={() => setFocused(null)}
                        className={inputCls("auth-name")}
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-xs font-medium tracking-wider uppercase mb-1.5 text-gray-500">Email</label>
                    <input
                      type="email" placeholder="you@example.com" required
                      value={authForm.email}
                      onChange={e => setAuthForm(f => ({ ...f, email: e.target.value }))}
                      onFocus={() => setFocused("auth-email")} onBlur={() => setFocused(null)}
                      className={inputCls("auth-email")}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium tracking-wider uppercase mb-1.5 text-gray-500">Password</label>
                    <input
                      type="password" placeholder="••••••••" required
                      value={authForm.password}
                      onChange={e => setAuthForm(f => ({ ...f, password: e.target.value }))}
                      onFocus={() => setFocused("auth-pass")} onBlur={() => setFocused(null)}
                      className={inputCls("auth-pass")}
                    />
                  </div>

                  {authError && (
                    <p className="text-xs text-red-400 py-2 px-3 rounded-lg" style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)" }}>
                      {authError}
                    </p>
                  )}

                  <motion.button
                    type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className="w-full py-3.5 rounded-xl font-bold text-sm text-white tracking-wide mt-2"
                    style={{ background: "linear-gradient(135deg, #06b6d4, #a855f7)", boxShadow: "0 0 30px rgba(6,182,212,0.25)" }}
                  >
                    {authTab === "login" ? "Log In & Continue →" : "Create Account & Continue →"}
                  </motion.button>
                </form>
              </>
            )}

            {/* ── STEP 2: Booking form ── */}
            {step === 2 && !submitted && (
              <form onSubmit={handleBooking} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium tracking-wider uppercase mb-1.5 text-gray-500">Your Name</label>
                    <input
                      type="text" placeholder="Full name" required
                      value={bookingForm.name}
                      onChange={e => setBookingForm(f => ({ ...f, name: e.target.value }))}
                      onFocus={() => setFocused("b-name")} onBlur={() => setFocused(null)}
                      className={inputCls("b-name")}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium tracking-wider uppercase mb-1.5 text-gray-500">Phone</label>
                    <input
                      type="tel" placeholder="+91 XXXXX XXXXX" required
                      value={bookingForm.phone}
                      onChange={e => setBookingForm(f => ({ ...f, phone: e.target.value }))}
                      onFocus={() => setFocused("b-phone")} onBlur={() => setFocused(null)}
                      className={inputCls("b-phone")}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium tracking-wider uppercase mb-1.5 text-gray-500">Type of Work</label>
                  <select
                    required value={bookingForm.service}
                    onChange={e => setBookingForm(f => ({ ...f, service: e.target.value }))}
                    onFocus={() => setFocused("b-service")} onBlur={() => setFocused(null)}
                    className={inputCls("b-service")}
                    style={{ appearance: "none" }}
                  >
                    <option value="" style={{ background: "#0a0a18" }}>Select a service…</option>
                    {serviceOptions.map(s => (
                      <option key={s} value={s} style={{ background: "#0a0a18" }}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium tracking-wider uppercase mb-1.5 text-gray-500">Address / Location</label>
                  <input
                    type="text" placeholder="City, State" required
                    value={bookingForm.address}
                    onChange={e => setBookingForm(f => ({ ...f, address: e.target.value }))}
                    onFocus={() => setFocused("b-addr")} onBlur={() => setFocused(null)}
                    className={inputCls("b-addr")}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium tracking-wider uppercase mb-1.5 text-gray-500">Budget Range</label>
                  <select
                    value={bookingForm.budget}
                    onChange={e => setBookingForm(f => ({ ...f, budget: e.target.value }))}
                    onFocus={() => setFocused("b-budget")} onBlur={() => setFocused(null)}
                    className={inputCls("b-budget")}
                    style={{ appearance: "none" }}
                  >
                    <option value="" style={{ background: "#0a0a18" }}>Select budget…</option>
                    <option style={{ background: "#0a0a18" }}>Under ₹10,000</option>
                    <option style={{ background: "#0a0a18" }}>₹10,000 – ₹25,000</option>
                    <option style={{ background: "#0a0a18" }}>₹25,000 – ₹50,000</option>
                    <option style={{ background: "#0a0a18" }}>₹50,000 – ₹1,00,000</option>
                    <option style={{ background: "#0a0a18" }}>₹1,00,000+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium tracking-wider uppercase mb-1.5 text-gray-500">Project Details</label>
                  <textarea
                    rows={3} placeholder="Tell us about your vision…" required
                    value={bookingForm.details}
                    onChange={e => setBookingForm(f => ({ ...f, details: e.target.value }))}
                    onFocus={() => setFocused("b-details")} onBlur={() => setFocused(null)}
                    className={`${inputCls("b-details")} resize-none`}
                  />
                </div>

                {/* QR Payment Section */}
                <div
                  className="rounded-2xl p-5 text-center"
                  style={{ background: "rgba(6,182,212,0.06)", border: "1px solid rgba(6,182,212,0.2)" }}
                >
                  <p className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-400 mb-3">
                    Advance Payment — Scan QR
                  </p>
                  <div className="flex justify-center mb-3">
                    <img
                      src="/qrcode.jpeg"
                      alt="Payment QR Code"
                      className="w-40 h-40 object-contain rounded-xl"
                      style={{ border: "2px solid rgba(6,182,212,0.3)" }}
                    />
                  </div>
                  <p className="text-xs text-gray-500">
                    Scan to pay the advance amount. Include your name as the payment note.
                  </p>
                </div>

                <motion.button
                  type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-xl font-bold text-sm text-white tracking-wide"
                  style={{ background: "linear-gradient(135deg, #06b6d4, #a855f7)", boxShadow: "0 0 30px rgba(6,182,212,0.3)" }}
                >
                  Confirm Booking via WhatsApp 🚀
                </motion.button>

                <p className="text-center text-xs text-gray-600">
                  Logged in as <span className="text-cyan-500">{getCurrentUser()}</span>
                  {" · "}
                  <button
                    type="button"
                    className="text-gray-500 hover:text-white transition-colors"
                    onClick={() => { localStorage.removeItem("yr_current_user"); setStep(1); }}
                  >
                    Log out
                  </button>
                </p>
              </form>
            )}

            {/* ── STEP 3: Thank you ── */}
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-6"
              >
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{ background: "rgba(6,182,212,0.15)", border: "2px solid rgba(6,182,212,0.4)" }}>
                  <svg className="w-8 h-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-white mb-2">Booking Sent!</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Your booking details were sent via WhatsApp. We'll confirm your session within 24 hours.
                </p>
                <motion.button
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  onClick={onClose}
                  className="px-8 py-3 rounded-full font-semibold text-sm text-white"
                  style={{ background: "linear-gradient(135deg, #06b6d4, #a855f7)" }}
                >
                  Close
                </motion.button>
              </motion.div>
            )}

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
