import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

const projects = [
  {
    title: "Short Film — Title 1",
    category: "Short Film",
    description: "A narrative short film exploring deep human emotions through cinematic visuals and storytelling.",
    gradient: "from-violet-600 via-purple-700 to-indigo-800",
    year: "2025",
  },
  {
    title: "Short Film — Title 2",
    category: "Short Film",
    description: "A thought-provoking short film that captures raw moments and transforms them into visual poetry.",
    gradient: "from-blue-600 via-cyan-600 to-teal-700",
    year: "2024",
  },
  {
    title: "Song — Music Video",
    category: "Song",
    description: "A vibrant music video blending rhythm with visuals — a cinematic experience for the ears and eyes.",
    gradient: "from-pink-600 via-rose-600 to-fuchsia-700",
    year: "2024",
  },
  {
    title: "Reels & Social Content",
    category: "Reels",
    description: "A collection of high-energy reels and social content created for brands and personal projects.",
    gradient: "from-amber-500 via-orange-600 to-red-600",
    year: "2024",
  },
];

function ProjectCard({ project, index, isDark }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group cursor-pointer"
    >
      <div
        className={`relative rounded-2xl overflow-hidden transition-all duration-500 ${
          hovered ? "-translate-y-2 shadow-2xl" : ""
        } ${
          isDark
            ? "bg-[#0a0a14] border border-white/5 hover:border-white/10"
            : "bg-white border border-gray-100 hover:border-gray-200"
        }`}
      >
        {/* Thumbnail */}
        <div className={`relative h-52 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
          {/* Play icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={hovered ? { scale: 1.15 } : { scale: 1 }}
              className="w-14 h-14 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center"
            >
              <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
              </svg>
            </motion.div>
          </div>

          {/* Category + year badges */}
          <div className="absolute top-4 left-4">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-black/30 backdrop-blur-sm text-white/90">
              {project.category}
            </span>
          </div>
          <div className="absolute top-4 right-4">
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white/80">
              {project.year}
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="p-5">
          <h3 className={`font-bold text-base ${isDark ? "text-white" : "text-gray-900"}`}>
            {project.title}
          </h3>
          <p className={`text-sm mt-2 leading-relaxed ${isDark ? "text-gray-500" : "text-gray-500"}`}>
            {project.description}
          </p>
          <div className="mt-4 flex items-center gap-2 text-sm font-semibold" style={{ color: "#a855f7" }}>
            <span>View Project</span>
            <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Work() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section id="work" className={`relative py-32 px-6 overflow-hidden ${isDark ? "bg-[#06060a]" : "bg-gray-50"}`}>
      {/* Bg glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: isDark
          ? "radial-gradient(ellipse 60% 40% at 80% 50%, rgba(59,130,246,0.05), transparent)"
          : "radial-gradient(ellipse 60% 40% at 80% 50%, rgba(59,130,246,0.15), transparent)" }} />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="mb-14"
        >
          <span className="text-xs font-semibold tracking-[0.3em] uppercase block mb-4" style={{ color: "#3b82f6" }}>
            Our Productions
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className={`text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none ${isDark ? "text-white" : "text-gray-900"}`}>
              Our{" "}
              <span style={{ background: "linear-gradient(135deg, #a855f7, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Work
              </span>
            </h2>
            <p className={`text-sm max-w-xs ${isDark ? "text-gray-500" : "text-gray-500"}`}>
              Every project is a story — here are the ones we're most proud of.
            </p>
          </div>
        </motion.div>

        {/* Grid — 2x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} isDark={isDark} />
          ))}
        </div>
      </div>
    </section>
  );
}
