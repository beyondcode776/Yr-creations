import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

/* ─── Team data ─── */
const team = [
  { name: "Team Member", role: "ROLE", image: "/team/member1.jpeg" },
  { name: "Team Member", role: "ROLE", image: "/team/member2.jpeg" },
  { name: "Team Member", role: "ROLE", image: "/team/member3.jpeg" },
  { name: "Team Member", role: "ROLE", image: "/team/member4.jpeg" },
  { name: "Team Member", role: "ROLE", image: "/team/member5.jpeg" },
  { name: "Team Member", role: "ROLE", image: "/team/member6.jpeg" },
  { name: "Team Member", role: "ROLE", image: "/team/member7.jpeg" },
  { name: "Team Member", role: "ROLE", image: "/team/member8.jpeg" },
  { name: "Team Member", role: "ROLE", image: "/team/member9.jpeg" },
  { name: "Team Member", role: "ROLE", image: "/team/member10.jpeg" },
  { name: "Team Member", role: "ROLE", image: "/team/member11.jpeg" },
  { name: "Team Member", role: "ROLE", image: "/team/member12.jpeg" },
  { name: "Team Member", role: "ROLE", image: "/team/member13.jpeg" },
  // 6 empty slots — replace image: null with your path when ready
  { name: "Coming Soon", role: "—", image: null },
  { name: "Coming Soon", role: "—", image: null },
  { name: "Coming Soon", role: "—", image: null },
  { name: "Coming Soon", role: "—", image: null },
  { name: "Coming Soon", role: "—", image: null },
  { name: "Coming Soon", role: "—", image: null },
];

export default function Team() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const go = (offset) => {
    setDir(offset);
    setCurrentIndex((prev) => (prev + offset + team.length) % team.length);
  };

  /* Get member at wrapped index */
  const at = (offset) => team[(currentIndex + offset + team.length) % team.length];

  return (
    <section
      id="team"
      className="relative py-20 sm:py-28 overflow-hidden"
      style={{
        backgroundColor: isDark ? "#040404" : "#f0f4f8",
      }}
    >
      {/* ── Diagonal stripe background (visible in both modes) ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: isDark
            ? `repeating-linear-gradient(
                -55deg,
                rgba(6,182,212,0.04) 0px,
                rgba(6,182,212,0.04) 1px,
                transparent 1px,
                transparent 28px
              )`
            : `repeating-linear-gradient(
                -55deg,
                rgba(6,182,212,0.09) 0px,
                rgba(6,182,212,0.09) 1px,
                transparent 1px,
                transparent 28px
              )`,
        }}
      />

      {/* ── Radial centre glow ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 70% 50% at 50% 55%, rgba(6,182,212,0.12) 0%, transparent 70%)"
            : "radial-gradient(ellipse 70% 50% at 50% 55%, rgba(6,182,212,0.18) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4">

        {/* ── Header ── */}
        <div className="text-center mb-10 sm:mb-16">
          <h2
            className="text-4xl sm:text-5xl font-black tracking-tight"
            style={{ color: isDark ? "#ffffff" : "#0f172a" }}
          >
            Our Team
          </h2>
          <p className="mt-2 text-xs tracking-[0.25em] uppercase text-gray-400">
            The people behind the lens
          </p>
        </div>

        {/* ── 3-Card Carousel ── */}
        <div className="relative flex items-center justify-center">

          {/* Left Arrow */}
          <button
            onClick={() => go(-1)}
            aria-label="Previous"
            className="absolute left-0 sm:left-4 z-30 flex items-center justify-center transition-all duration-300"
            style={{
              width: "clamp(36px, 5vw, 52px)",
              height: "clamp(36px, 5vw, 52px)",
              border: `1px solid ${isDark ? "rgba(6,182,212,0.45)" : "rgba(6,182,212,0.65)"}`,
              backgroundColor: isDark ? "rgba(0,0,0,0.55)" : "rgba(255,255,255,0.85)",
              boxShadow: "0 0 14px rgba(6,182,212,0.2)",
              backdropFilter: "blur(6px)",
            }}
          >
            <svg
              style={{ color: isDark ? "#fff" : "#0f172a" }}
              className="w-4 h-4 sm:w-5 sm:h-5"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Cards stage */}
          <div
            className="relative flex items-center justify-center w-full"
            style={{ height: "clamp(300px, 55vw, 520px)" }}
          >
            {/* LEFT card */}
            <SideCard
              member={at(-1)}
              isDark={isDark}
              side="left"
              onClick={() => go(-1)}
            />

            {/* CENTER card */}
            <CenterCard member={at(0)} isDark={isDark} animDir={dir} />

            {/* RIGHT card */}
            <SideCard
              member={at(1)}
              isDark={isDark}
              side="right"
              onClick={() => go(1)}
            />
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => go(1)}
            aria-label="Next"
            className="absolute right-0 sm:right-4 z-30 flex items-center justify-center transition-all duration-300"
            style={{
              width: "clamp(36px, 5vw, 52px)",
              height: "clamp(36px, 5vw, 52px)",
              border: `1px solid ${isDark ? "rgba(6,182,212,0.45)" : "rgba(6,182,212,0.65)"}`,
              backgroundColor: isDark ? "rgba(0,0,0,0.55)" : "rgba(255,255,255,0.85)",
              boxShadow: "0 0 14px rgba(6,182,212,0.2)",
              backdropFilter: "blur(6px)",
            }}
          >
            <svg
              style={{ color: isDark ? "#fff" : "#0f172a" }}
              className="w-4 h-4 sm:w-5 sm:h-5"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* ── Name & Role (below carousel) ── */}
        <div className="text-center mt-8 sm:mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center"
            >
              <h3
                className="text-2xl sm:text-4xl font-bold tracking-wide inline-block pb-1"
                style={{
                  color: "#a5f3fc",
                  textShadow:
                    "0 0 14px rgba(6,182,212,0.85), 0 0 32px rgba(6,182,212,0.4)",
                  borderBottom: "2px solid #06b6d4",
                  boxShadow: "0 8px 12px -10px rgba(6,182,212,0.8)",
                }}
              >
                {team[currentIndex].name}
              </h3>
              <p className="mt-3 text-xs sm:text-sm tracking-[0.25em] font-medium text-gray-400">
                {team[currentIndex].role}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Dot indicators ── */}
        <div className="flex justify-center gap-2 mt-6">
          {team.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDir(i > currentIndex ? 1 : -1); setCurrentIndex(i); }}
              aria-label={`Go to member ${i + 1}`}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === currentIndex ? "20px" : "7px",
                height: "7px",
                backgroundColor:
                  i === currentIndex
                    ? "#06b6d4"
                    : isDark
                    ? "rgba(255,255,255,0.18)"
                    : "rgba(0,0,0,0.18)",
              }}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

/* ─── Center card ─── */
function CenterCard({ member, isDark, animDir }) {
  return (
    <AnimatePresence mode="wait" custom={animDir}>
      <motion.div
        key={member.image ?? member.name + "-center"}
        custom={animDir}
        initial={{ opacity: 0, x: animDir * 60, scale: 0.92 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: animDir * -60, scale: 0.92 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="absolute z-20 overflow-hidden"
        style={{
          width: "clamp(160px, 28vw, 320px)",
          height: "clamp(220px, 40vw, 480px)",
          border: "2px solid #06b6d4",
          boxShadow:
            "0 0 30px rgba(6,182,212,0.45), 0 0 60px rgba(6,182,212,0.15)",
        }}
      >
        {member.image ? (
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <EmptySlot isDark={isDark} />
        )}
      </motion.div>
    </AnimatePresence>
  );
}

/* ─── Side cards (left / right) ─── */
function SideCard({ member, isDark, side, onClick }) {
  const isLeft = side === "left";
  return (
    <div
      onClick={onClick}
      className="absolute z-10 overflow-hidden cursor-pointer"
      style={{
        width: "clamp(100px, 18vw, 220px)",
        height: "clamp(150px, 26vw, 360px)",
        [isLeft ? "right" : "left"]: "50%",
        [isLeft ? "marginRight" : "marginLeft"]: "clamp(90px, 15vw, 170px)",
        filter: "grayscale(100%) brightness(0.45)",
        opacity: 0.75,
        transition: "filter 0.3s, opacity 0.3s",
        border: `1px solid ${isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.08)"}`,
      }}
    >
      {member.image ? (
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <EmptySlot isDark={isDark} side />
      )}
    </div>
  );
}

/* ─── Empty placeholder ─── */
function EmptySlot({ isDark, side }) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center gap-2"
      style={{
        backgroundColor: isDark ? "#0a0a0a" : "#e5eaf0",
        border: `2px dashed ${isDark ? "rgba(6,182,212,0.25)" : "rgba(6,182,212,0.4)"}`,
      }}
    >
      {!side && (
        <>
          <svg className="w-8 h-8" style={{ color: "#06b6d4" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          <span className="text-xs tracking-widest" style={{ color: "#06b6d4" }}>
            COMING SOON
          </span>
        </>
      )}
    </div>
  );
}
