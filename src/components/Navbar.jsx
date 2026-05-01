import { useContext, useEffect, useState, useRef } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About",     href: "#about"     },
  { label: "Services",  href: "#services"  },
  { label: "Team",      href: "#team"      },
  { label: "Contact",   href: "#contact"   },
];

/* ── SVG Sun icon ── */
function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="w-4 h-4">
      <circle cx="12" cy="12" r="5"/>
      <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
    </svg>
  );
}

/* ── SVG Moon icon ── */
function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="w-4 h-4">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
    </svg>
  );
}

/* ── Film-reel logo ── */
function Logo({ isDark }) {
  return (
    <a href="#" className="flex items-center gap-2.5 group select-none">
      <div className="relative w-9 h-9 flex-shrink-0">
        <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
          <circle cx="18" cy="18" r="16" stroke="url(#ng)" strokeWidth="2"/>
          <circle cx="18" cy="18" r="5" fill="url(#ng)"/>
          {[0,60,120,180,240,300].map((a,i)=>{
            const r=(a*Math.PI)/180;
            return <circle key={i} cx={18+10.5*Math.cos(r)} cy={18+10.5*Math.sin(r)} r="2.5" fill="url(#ng)"/>;
          })}
          <defs>
            <linearGradient id="ng" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#a855f7"/><stop offset="1" stopColor="#3b82f6"/>
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{boxShadow:"0 0 16px rgba(168,85,247,0.7)"}}/>
      </div>
      <div className="leading-none">
        <span className="block text-xl font-black tracking-wider"
          style={{background:"linear-gradient(90deg,#a855f7,#3b82f6)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
          YR
        </span>
        <span className={`block text-[8px] font-bold tracking-[0.32em] uppercase ${isDark?"text-gray-500":"text-gray-400"}`}>
          CREATIONS
        </span>
      </div>
    </a>
  );
}

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDark = theme === "dark";
  const [isScrolled, setIsScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("");
  const lastY = useRef(0);

  /* ── Scroll-aware hide/show ── */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 40);
      if (y > lastY.current && y > 100) setHidden(true);   // scrolling down → hide
      else if (y < lastY.current) setHidden(false);         // scrolling up  → show
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Active section tracker ── */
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
    ? isDark ? "bg-black/70 backdrop-blur-xl border-b border-white/5 shadow-lg"
              : "bg-white/75 backdrop-blur-xl border-b border-gray-200/60 shadow-sm"
    : "bg-transparent";

  return (
    <motion.header
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 py-4 ${bg}`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between relative">
        {/* Logo */}
        <Logo isDark={isDark}/>

        {/* Center links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(link => {
            const isAct = active === link.href.slice(1);
            return (
              <a key={link.label} href={link.href}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${isAct ? (isDark?"text-white":"text-gray-900") : (isDark?"text-gray-400 hover:text-white":"text-gray-500 hover:text-gray-900")}`}>
                {isAct && (
                  <motion.span layoutId="pill" className={`absolute inset-0 rounded-full ${isDark?"bg-white/10":"bg-gray-100"}`}
                    transition={{ type:"spring", stiffness:380, damping:30 }}/>
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Theme toggle — SVG icons */}
          <button onClick={toggleTheme} aria-label="Toggle theme"
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 ${isDark?"bg-white/10 text-yellow-300 hover:bg-white/20":"bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
            {isDark ? <SunIcon/> : <MoonIcon/>}
          </button>

          {/* CTA */}
          <a href="#contact"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white hover:scale-105 hover:shadow-lg transition-all duration-300"
            style={{background:"linear-gradient(135deg,#a855f7,#3b82f6)"}}>
            Let's Shoot
          </a>

          {/* Hamburger */}
          <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu"
            className={`md:hidden w-9 h-9 rounded-full flex items-center justify-center ${isDark?"bg-white/10":"bg-gray-100"}`}>
            <div className="flex flex-col gap-1.5 w-5">
              {[0,1,2].map(i=>(
                <span key={i} className={`block h-0.5 rounded transition-all duration-300 ${isDark?"bg-white":"bg-black"} ${i===0&&mobileOpen?"rotate-45 translate-y-2":""} ${i===1&&mobileOpen?"opacity-0":""} ${i===2&&mobileOpen?"-rotate-45 -translate-y-2":""}`}/>
              ))}
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:0.2}}
              className={`absolute top-full left-0 right-0 mt-2 mx-4 rounded-2xl overflow-hidden ${isDark?"bg-black/90 border border-white/10":"bg-white/95 border border-gray-200"} backdrop-blur-xl shadow-2xl`}>
              <div className="p-5 flex flex-col gap-1">
                {navLinks.map((link,i)=>(
                  <motion.a key={link.label} href={link.href} onClick={()=>setMobileOpen(false)}
                    initial={{opacity:0,x:-16}} animate={{opacity:1,x:0}} transition={{delay:i*0.05}}
                    className={`py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${isDark?"text-gray-300 hover:text-white hover:bg-white/5":"text-gray-600 hover:text-black hover:bg-gray-50"}`}>
                    {link.label}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
