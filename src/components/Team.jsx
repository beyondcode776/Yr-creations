import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

/* ─── Team data ─── */
const team = [
  {
    name: "Yatin Roa",
    role: "FOUNDER",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&q=80", // Placeholder for portrait
  },
  {
    name: "Kishlay Kumar",
    role: "CO-FOUNDER",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80",
  },
  {
    name: "Ujjwal",
    role: "CREATIVE DIRECTOR",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80",
  },
  {
    name: "Surbhi",
    role: "CINEMATOGRAPHER",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&q=80",
  },
];

export default function Team() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % team.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + team.length) % team.length);

  return (
    <section id="team" className={`relative py-32 overflow-hidden ${isDark ? "bg-[#040404]" : "bg-[#f8f9fa]"}`}>
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header (optional, keeping it minimal as requested) */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl sm:text-5xl font-black tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}>
            Our Team
          </h2>
        </div>

        <div className="relative flex items-center justify-center h-[500px] sm:h-[600px]">
          
          {/* Left Arrow */}
          <button
            onClick={prev}
            className="absolute left-4 sm:left-12 z-20 w-12 h-12 flex items-center justify-center border transition-all duration-300"
            style={{ 
              borderColor: isDark ? "rgba(6, 182, 212, 0.4)" : "rgba(6, 182, 212, 0.6)",
              backgroundColor: isDark ? "rgba(0,0,0,0.5)" : "rgba(255,255,255,0.8)",
              boxShadow: "0 0 10px rgba(6, 182, 212, 0.2)"
            }}
          >
            <svg className={`w-5 h-5 ${isDark ? "text-white" : "text-gray-900"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Carousel Images */}
          <div className="relative w-full max-w-[800px] h-full flex items-center justify-center perspective-1000">
            <AnimatePresence initial={false}>
              {team.map((member, index) => {
                // Calculate relative position
                let offset = index - currentIndex;
                if (offset < -1) offset += team.length;
                if (offset > 1) offset -= team.length;
                
                // Only show current, left, and right (hide others)
                if (Math.abs(offset) > 1) return null;

                const isCenter = offset === 0;
                const isLeft = offset === -1;
                const isRight = offset === 1;

                // Adjust positioning and styles based on state
                let x = 0;
                let zIndex = 10;
                let scale = 1;
                let opacity = 1;
                let filter = "none";
                let brightness = 1;

                if (isLeft) {
                  x = "-55%";
                  zIndex = 5;
                  scale = 0.8;
                  opacity = 0.7;
                  filter = "grayscale(100%)";
                  brightness = 0.5;
                } else if (isRight) {
                  x = "55%";
                  zIndex = 5;
                  scale = 0.8;
                  opacity = 0.7;
                  filter = "grayscale(100%)";
                  brightness = 0.5;
                }

                return (
                  <motion.div
                    key={member.name}
                    initial={false}
                    animate={{
                      x,
                      scale,
                      opacity,
                      zIndex,
                      filter: `${filter} brightness(${brightness})`,
                    }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="absolute top-0 w-[260px] sm:w-[320px] h-[380px] sm:h-[480px] cursor-pointer"
                    onClick={() => {
                      if (isLeft) prev();
                      if (isRight) next();
                    }}
                    style={{
                      boxShadow: isCenter ? "0 0 30px rgba(6, 182, 212, 0.4)" : "none",
                      border: isCenter ? "2px solid #06b6d4" : "none",
                    }}
                  >
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                    {/* Dark overlay for side images */}
                    {!isCenter && (
                      <div className="absolute inset-0 bg-black/40 pointer-events-none" />
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Right Arrow */}
          <button
            onClick={next}
            className="absolute right-4 sm:right-12 z-20 w-12 h-12 flex items-center justify-center border transition-all duration-300"
            style={{ 
              borderColor: isDark ? "rgba(6, 182, 212, 0.4)" : "rgba(6, 182, 212, 0.6)",
              backgroundColor: isDark ? "rgba(0,0,0,0.5)" : "rgba(255,255,255,0.8)",
              boxShadow: "0 0 10px rgba(6, 182, 212, 0.2)"
            }}
          >
            <svg className={`w-5 h-5 ${isDark ? "text-white" : "text-gray-900"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Info (Name and Designation) */}
        <div className="text-center mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center"
            >
              <h3 
                className="text-3xl sm:text-4xl font-bold tracking-wide inline-block pb-1"
                style={{
                  color: "#a5f3fc", // very light cyan
                  textShadow: "0 0 15px rgba(6, 182, 212, 0.8), 0 0 30px rgba(6, 182, 212, 0.4)",
                  borderBottom: "3px solid #06b6d4",
                  boxShadow: "0 10px 10px -10px rgba(6, 182, 212, 0.8)" // Underline glow
                }}
              >
                {team[currentIndex].name}
              </h3>
              <p className="mt-3 text-sm sm:text-base tracking-[0.2em] font-medium text-gray-400">
                {team[currentIndex].role}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
