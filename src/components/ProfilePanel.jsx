import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ── localStorage helpers ── */
function getCurrentUser() { return localStorage.getItem("yr_current_user") || null; }
function getUsers() {
  try { return JSON.parse(localStorage.getItem("yr_users") || "{}"); } catch { return {}; }
}
function saveUsers(u) { localStorage.setItem("yr_users", JSON.stringify(u)); }
function logout() {
  localStorage.removeItem("yr_current_user");
  window.dispatchEvent(new Event("yr-auth-change"));
}

const INPUT = "w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 bg-white/[0.06] border border-white/10 focus:border-cyan-500/60 focus:bg-white/[0.09] text-white placeholder-gray-600";

export default function ProfilePanel({ onClose, openBooking }) {
  const email = getCurrentUser();
  const users = getUsers();
  const user = email ? users[email] || {} : null;

  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [address, setAddress] = useState(user?.address || "");
  const [avatar, setAvatar] = useState(user?.avatar || null);
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState("profile"); // "profile" | "settings"
  const fileRef = useRef();

  /* ── Save profile ── */
  const save = () => {
    if (!email) return;
    const users = getUsers();
    users[email] = { ...users[email], name, phone, address, avatar };
    saveUsers(users);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    window.dispatchEvent(new Event("yr-auth-change"));
  };

  /* ── Avatar upload ── */
  const handleAvatar = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setAvatar(ev.target.result);
    reader.readAsDataURL(file);
  };

  /* ── Initials fallback ── */
  const initials = name
    ? name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2)
    : email?.[0]?.toUpperCase() || "?";

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[998]"
        style={{ backgroundColor: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
      />

      {/* Drawer */}
      <motion.div
        key="drawer"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 32 }}
        className="fixed top-0 right-0 h-full z-[999] flex flex-col"
        style={{
          width: "clamp(300px, 90vw, 400px)",
          background: "linear-gradient(160deg, #07071a 0%, #0a0a1e 100%)",
          borderLeft: "1px solid rgba(6,182,212,0.2)",
          boxShadow: "-20px 0 60px rgba(0,0,0,0.6), -4px 0 20px rgba(6,182,212,0.08)",
        }}
      >
        {/* Top accent line */}
        <div className="h-1 w-full" style={{ background: "linear-gradient(90deg, #06b6d4, #a855f7)" }} />

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
          <div className="flex items-center gap-3">
            <img
              src="/yrcreations.png"
              alt="YR Creations"
              className="h-8 w-8 object-contain rounded-full"
              style={{ filter: "brightness(1.1) drop-shadow(0 0 6px rgba(168,85,247,0.45))" }}
            />
            <div className="leading-none">
              <span
                className="block text-sm font-black tracking-wide"
                style={{
                  background: "linear-gradient(90deg,#a855f7,#3b82f6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                YR Creations
              </span>
              <span className="block text-[8px] tracking-[0.22em] uppercase text-gray-600 mt-0.5">My Account</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:text-white transition-colors"
            style={{ background: "rgba(255,255,255,0.05)" }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* ── Not logged in state ── */}
        {!user ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 gap-6 text-center">
            <div className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{ background: "rgba(6,182,212,0.1)", border: "2px solid rgba(6,182,212,0.3)" }}>
              <svg className="w-9 h-9 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </div>
            <div>
              <h3 className="text-white font-bold text-xl mb-2">You're not logged in</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Log in or create an account to manage your profile and bookings.</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              onClick={() => { onClose(); openBooking(); }}
              className="w-full py-3.5 rounded-xl font-bold text-sm text-white"
              style={{ background: "linear-gradient(135deg, #06b6d4, #a855f7)", boxShadow: "0 0 30px rgba(6,182,212,0.25)" }}
            >
              Log In / Sign Up
            </motion.button>
          </div>
        ) : (
          <>
            {/* Avatar section */}
            <div className="flex flex-col items-center pt-8 pb-5 px-6 border-b border-white/5">
              <div className="relative group cursor-pointer" onClick={() => fileRef.current?.click()}>
                <div
                  className="w-24 h-24 rounded-full overflow-hidden flex items-center justify-center text-2xl font-black"
                  style={{
                    background: avatar ? "transparent" : "linear-gradient(135deg,#06b6d4,#a855f7)",
                    border: "3px solid rgba(6,182,212,0.4)",
                    boxShadow: "0 0 20px rgba(6,182,212,0.2)",
                  }}
                >
                  {avatar
                    ? <img src={avatar} alt="avatar" className="w-full h-full object-cover" />
                    : <span className="text-white">{initials}</span>
                  }
                </div>
                {/* Camera overlay */}
                <div className="absolute inset-0 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "rgba(0,0,0,0.55)" }}>
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
                  </svg>
                </div>
              </div>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatar} />
              <p className="text-white font-bold text-lg mt-3">{name || "Set your name"}</p>
              <p className="text-gray-500 text-xs mt-0.5">{email}</p>
              <p className="text-gray-600 text-[10px] mt-1 tracking-wide">Tap photo to change</p>
            </div>

            {/* Tab bar */}
            <div className="flex mx-6 mt-4 mb-1 p-1 rounded-xl" style={{ background: "rgba(255,255,255,0.04)" }}>
              {[["profile", "Profile"], ["settings", "Settings"]].map(([key, label]) => (
                <button key={key} onClick={() => setTab(key)}
                  className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all duration-300"
                  style={{
                    background: tab === key ? "rgba(6,182,212,0.18)" : "transparent",
                    color: tab === key ? "#06b6d4" : "#6b7280",
                    border: tab === key ? "1px solid rgba(6,182,212,0.3)" : "1px solid transparent",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {tab === "profile" && (
                <>
                  <div>
                    <label className="block text-[10px] font-bold tracking-[0.2em] uppercase mb-1.5 text-gray-500">Display Name</label>
                    <input value={name} onChange={e => setName(e.target.value)}
                      placeholder="Your full name" className={INPUT} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold tracking-[0.2em] uppercase mb-1.5 text-gray-500">Phone</label>
                    <input value={phone} onChange={e => setPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX" className={INPUT} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold tracking-[0.2em] uppercase mb-1.5 text-gray-500">Address</label>
                    <textarea value={address} onChange={e => setAddress(e.target.value)}
                      rows={3} placeholder="Your city, state…"
                      className={`${INPUT} resize-none`} />
                  </div>
                  <div className="p-4 rounded-xl" style={{ background: "rgba(6,182,212,0.06)", border: "1px solid rgba(6,182,212,0.15)" }}>
                    <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-cyan-500 mb-1">Email</p>
                    <p className="text-white text-sm">{email}</p>
                    <p className="text-gray-600 text-[10px] mt-0.5">Cannot be changed</p>
                  </div>
                </>
              )}

              {tab === "settings" && (
                <>
                  {/* Notification preference */}
                  <div className="p-4 rounded-xl flex items-center justify-between"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <div>
                      <p className="text-white text-sm font-semibold">WhatsApp Updates</p>
                      <p className="text-gray-500 text-xs mt-0.5">Receive booking confirmations</p>
                    </div>
                    <div className="w-10 h-6 rounded-full flex items-center px-1 cursor-pointer"
                      style={{ background: "linear-gradient(135deg,#06b6d4,#a855f7)" }}>
                      <div className="w-4 h-4 rounded-full bg-white ml-auto" />
                    </div>
                  </div>

                  {/* App version */}
                  <div className="p-4 rounded-xl"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <p className="text-gray-500 text-xs">App Version</p>
                    <p className="text-white text-sm font-semibold mt-0.5">YR Creations v1.0</p>
                  </div>

                  {/* Change password placeholder */}
                  <div className="p-4 rounded-xl"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <p className="text-gray-500 text-xs">Account</p>
                    <p className="text-white text-sm font-semibold mt-0.5">Password & Security</p>
                    <p className="text-gray-600 text-xs mt-1">Contact us to change your password</p>
                  </div>
                </>
              )}
            </div>

            {/* Bottom actions */}
            <div className="px-6 py-5 border-t border-white/5 space-y-3">
              {tab === "profile" && (
                <motion.button
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={save}
                  className="w-full py-3 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2"
                  style={{ background: "linear-gradient(135deg,#06b6d4,#a855f7)", boxShadow: "0 0 20px rgba(6,182,212,0.2)" }}
                >
                  {saved ? (
                    <>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      Saved!
                    </>
                  ) : "Save Changes"}
                </motion.button>
              )}
              <button
                onClick={() => { logout(); onClose(); }}
                className="w-full py-3 rounded-xl font-semibold text-sm text-red-400 hover:text-red-300 transition-colors flex items-center justify-center gap-2"
                style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)" }}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
                </svg>
                Log Out
              </button>
            </div>
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
