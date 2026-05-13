import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProfilePanel from "./ProfilePanel";

const navLinks = [
  { label: "Work",     href: "#work"     },
  { label: "About",    href: "#about"    },
  { label: "Services", href: "#services" },
  { label: "Team",     href: "#team"     },
  { label: "Contact",  href: "#contact"  },
];

/* ── Auth helpers ── */
function getCurrentUser() { return localStorage.getItem("yr_current_user") || null; }
function getUsers() {
  try { return JSON.parse(localStorage.getItem("yr_users") || "{}"); } catch { return {}; }
}

/* ── Real YR Creations logo ── */
function Logo() {
  return (
    <a href="#" className="flex items-center gap-3 group select-none">
      {/* Logo image */}
      <div className="relative flex-shrink-0 transition-all duration-300 group-hover:scale-105">
        <img
          src="/yrcreations.png"
          alt="YR Creations"
          className="h-10 w-10 object-contain rounded-full"
          style={{
            filter: "brightness(1.1) drop-shadow(0 0 8px rgba(168,85,247,0.4))",
          }}
        />
        <div
          className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ boxShadow: "0 0 18px rgba(168,85,247,0.6)" }}
        />
      </div>
      {/* Brand name */}
      <div className="leading-none hidden sm:block">
        <span
          className="block text-lg font-black tracking-wide"
          style={{
            background: "linear-gradient(90deg,#a855f7,#3b82f6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          YR Creations
        </span>
        <span className="block text-[8px] font-semibold tracking-[0.3em] uppercase text-gray-500 mt-0.5">
          Yours Vision, Our Creation
        </span>
      </div>
    </a>
  );
}

/* ── User avatar button ── */
function UserButton({ onClick, email, users }) {
  const user = email ? users[email] : null;
  const initials = user?.name
    ? user.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2)
    : email?.[0]?.toUpperCase() || null;

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      title={email ? `Logged in as ${email}` : "Log in"}
      className="relative w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 overflow-hidden"
      style={{
        background: email
          ? user?.avatar
            ? "transparent"
            : "linear-gradient(135deg, #06b6d4, #a855f7)"
          : "rgba(255,255,255,0.08)",
        border: email ? "2px solid rgba(6,182,212,0.6)" : "2px solid rgba(255,255,255,0.15)",
        boxShadow: email ? "0 0 14px rgba(6,182,212,0.35)" : "none",
      }}
    >
      {email ? (
        user?.avatar
          ? <img src={user.avatar} alt="avatar" className="w-full h-full object-cover" />
          : <span className="text-white text-xs font-black">{initials}</span>
      ) : (
        /* Person icon when not logged in */
        <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
        </svg>
      )}
      {/* Online dot when logged in */}
      {email && (
        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-black" />
      )}
    </motion.button>
  );
}

export default function Navbar({ openBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => getCurrentUser());
  const [users, setUsers] = useState(() => getUsers());
  const lastY = useRef(0);

  /* ── Listen for auth changes (from BookingModal / ProfilePanel) ── */
  useEffect(() => {
    const sync = () => {
      setCurrentUser(getCurrentUser());
      setUsers(getUsers());
    };
    window.addEventListener("yr-auth-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("yr-auth-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  /* ── Scroll behaviour ── */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 40);
      if (y > lastY.current && y > 100) setHidden(true);
      else if (y < lastY.current) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Active section ── */
  useEffect(() => {
    const ids = navLinks.map(l => l.href.slice(1));
    const obs = new IntersectionObserver(
      entries => { entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }); },
      { threshold: 0.35 }
    );
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const bg = isScrolled
    ? "bg-black/70 backdrop-blur-xl border-b border-white/5 shadow-lg"
    : "bg-transparent";

  const handleUserClick = () => {
    if (currentUser) {
      setProfileOpen(true);
    } else {
      openBooking(); // open login modal
    }
  };

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 py-4 ${bg}`}
      >
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between relative">
          <Logo />

          {/* Center links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => {
              const isAct = active === link.href.slice(1);
              return (
                <a key={link.label} href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${isAct ? "text-white" : "text-gray-400 hover:text-white"}`}>
                  {isAct && (
                    <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-white/10"
                      transition={{ type:"spring", stiffness:380, damping:30 }}/>
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">

            {/* ── Profile / Login button ── */}
            <UserButton
              onClick={handleUserClick}
              email={currentUser}
              users={users}
            />

            {/* Let's Shoot CTA */}
            <button
              onClick={() => openBooking()}
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white hover:scale-105 hover:shadow-lg transition-all duration-300"
              style={{ background: "linear-gradient(135deg,#a855f7,#3b82f6)" }}
            >
              Let's Shoot
            </button>

            {/* Hamburger */}
            <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu"
              className="md:hidden w-9 h-9 rounded-full flex items-center justify-center bg-white/10">
              <div className="flex flex-col gap-1.5 w-5">
                {[0,1,2].map(i=>(
                  <span key={i} className={`block h-0.5 rounded transition-all duration-300 bg-white ${i===0&&mobileOpen?"rotate-45 translate-y-2":""} ${i===1&&mobileOpen?"opacity-0":""} ${i===2&&mobileOpen?"-rotate-45 -translate-y-2":""}`}/>
                ))}
              </div>
            </button>
          </div>

          {/* Mobile menu */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:0.2}}
                className="absolute top-full left-0 right-0 mt-2 mx-4 rounded-2xl overflow-hidden bg-black/90 border border-white/10 backdrop-blur-xl shadow-2xl">
                <div className="p-5 flex flex-col gap-1">
                  {navLinks.map((link,i)=>(
                    <motion.a key={link.label} href={link.href} onClick={()=>setMobileOpen(false)}
                      initial={{opacity:0,x:-16}} animate={{opacity:1,x:0}} transition={{delay:i*0.05}}
                      className="py-2.5 px-3 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                      {link.label}
                    </motion.a>
                  ))}
                  {/* Mobile: profile row */}
                  <button
                    onClick={() => { setMobileOpen(false); handleUserClick(); }}
                    className="mt-1 py-2.5 px-3 rounded-lg text-sm font-medium text-cyan-400 hover:bg-white/5 text-left transition-colors flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                    </svg>
                    {currentUser ? "My Profile" : "Log In"}
                  </button>
                  <button
                    onClick={() => { setMobileOpen(false); openBooking(); }}
                    className="mt-2 py-3 px-3 rounded-xl text-sm font-bold text-white text-center"
                    style={{ background: "linear-gradient(135deg,#a855f7,#3b82f6)" }}
                  >
                    Let's Shoot 🎬
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>

      {/* Profile Panel */}
      <AnimatePresence>
        {profileOpen && (
          <ProfilePanel
            onClose={() => setProfileOpen(false)}
            openBooking={openBooking}
          />
        )}
      </AnimatePresence>
    </>
  );
}
