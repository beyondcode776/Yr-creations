import { useState } from "react";
import { motion } from "framer-motion";

const WHATSAPP = "918178940931";

const projects = [
  {
    title: "Short Film — Title 1",
    category: "Short Film",
    description: "A narrative short film exploring deep human emotions through cinematic visuals and storytelling.",
    gradient: "from-violet-600 via-purple-700 to-indigo-800",
    year: "2025",
    poster: null, // add poster path e.g. "/posters/film1.jpg"
    youtubeUrl: "https://www.youtube.com/@Yr.cinemas.shorts/featured",
  },
  {
    title: "Short Film — Title 2",
    category: "Short Film",
    description: "A thought-provoking short film that captures raw moments and transforms them into visual poetry.",
    gradient: "from-blue-600 via-cyan-600 to-teal-700",
    year: "2024",
    poster: null,
    youtubeUrl: "https://www.youtube.com/@Yr.cinemas.shorts/featured",
  },
  {
    title: "Song — Music Video",
    category: "Music Video",
    description: "A vibrant music video blending rhythm with visuals — a cinematic experience for the ears and eyes.",
    gradient: "from-pink-600 via-rose-600 to-fuchsia-700",
    year: "2024",
    poster: null,
    youtubeUrl: "https://www.youtube.com/@Yr.cinemas.shorts/featured",
  },
  {
    title: "Reels & Social Content",
    category: "Reels",
    description: "A collection of high-energy reels and social content created for brands and personal projects.",
    gradient: "from-amber-500 via-orange-600 to-red-600",
    year: "2024",
    poster: null,
    youtubeUrl: "https://www.youtube.com/@Yr.cinemas.shorts/featured",
  },
];

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  const waMsg = encodeURIComponent(
    `Hi YR Creations! 🎬 I just watched "${project.title}" and I'm interested in working with you. Can we connect?`
  );
  const waUrl = `https://wa.me/${WHATSAPP}?text=${waMsg}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group"
    >
      <div
        className={`relative rounded-2xl overflow-hidden transition-all duration-500 bg-[#0a0a14] border border-white/5 hover:border-white/10 ${
          hovered ? "-translate-y-2 shadow-2xl" : ""
        }`}
      >
        {/* Thumbnail / Poster */}
        <div className={`relative h-52 overflow-hidden`}>
          {project.poster ? (
            <img
              src={project.poster}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${project.gradient}`} />
          )}

          {/* Category + year badges */}
          <div className="absolute top-4 left-4">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm text-white/90">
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
          <h3 className="font-bold text-base text-white">{project.title}</h3>
          <p className="text-sm mt-2 leading-relaxed text-gray-500">{project.description}</p>

          {/* Action row: YouTube + WhatsApp */}
          <div className="mt-4 flex items-center gap-4">
            {/* YouTube link */}
            <a
              href={project.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-semibold transition-all duration-300 hover:scale-105"
              style={{ color: "#FF0000" }}
              title="Watch on YouTube"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <span>Watch</span>
            </a>

            {/* Divider */}
            <div className="h-4 w-px bg-white/10" />

            {/* WhatsApp link */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-semibold transition-all duration-300 hover:scale-105"
              style={{ color: "#25D366" }}
              title="Chat on WhatsApp"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span>Enquire</span>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative py-32 px-6 overflow-hidden bg-[#06060a]">
      {/* Bg glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 40% at 80% 50%, rgba(59,130,246,0.05), transparent)" }} />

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
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none text-white">
              Our{" "}
              <span style={{ background: "linear-gradient(135deg, #a855f7, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Work
              </span>
            </h2>
            <p className="text-sm max-w-xs text-gray-500">
              Every project is a story — here are the ones we're most proud of.
            </p>
          </div>
        </motion.div>

        {/* Grid — 2x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
