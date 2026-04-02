import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

const projects = [
  {
    title: 'Echoes of Tomorrow',
    category: 'Short Film',
    description: 'A cinematic journey through time exploring the human connection to memory.',
    gradient: 'from-blue-600 to-purple-700',
    year: '2025',
  },
  {
    title: 'Urban Pulse',
    category: 'Commercial',
    description: 'High-energy brand campaign for a leading lifestyle brand.',
    gradient: 'from-emerald-600 to-teal-700',
    year: '2024',
  },
  {
    title: 'Silent Waves',
    category: 'Documentary',
    description: 'An intimate look at ocean conservation and marine life.',
    gradient: 'from-cyan-600 to-blue-700',
    year: '2024',
  },
  {
    title: 'Neon Dreams',
    category: 'Music Video',
    description: 'Vibrant visual storytelling for an indie electronic artist.',
    gradient: 'from-pink-600 to-rose-700',
    year: '2023',
  },
  {
    title: 'The Artisan',
    category: 'Brand Film',
    description: 'Craftsmanship meets modernity in this luxury brand narrative.',
    gradient: 'from-amber-600 to-orange-700',
    year: '2023',
  },
  {
    title: 'Velocity',
    category: 'Commercial',
    description: 'Adrenaline-fueled campaign for an automotive giant.',
    gradient: 'from-red-600 to-rose-700',
    year: '2022',
  },
]

export default function Work() {
  const { isDark } = useTheme()

  return (
    <section id="work" className={`relative py-32 px-6 ${isDark ? 'bg-dark' : 'bg-light-bg'}`}>
      {/* Section Header */}
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <span className={`text-sm font-medium tracking-widest uppercase ${
            isDark ? 'text-neon-blue' : 'text-indigo-600'
          }`}>
            Portfolio
          </span>
          <h2 className={`font-outfit font-bold text-4xl sm:text-5xl md:text-6xl mt-4 tracking-tight ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Selected
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent"> Work</span>
          </h2>
          <p className={`mt-4 text-lg max-w-xl ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            A curated collection of our finest productions, each telling a unique story.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-2 ${
                isDark
                  ? 'bg-dark-card border border-dark-border hover:border-white/10'
                  : 'bg-white border border-gray-200 hover:border-gray-300 hover:shadow-xl'
              }`}>
                {/* Project Image Area */}
                <div className={`relative h-64 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-500" />

                  {/* Decorative elements */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                      </svg>
                    </div>
                  </div>

                  {/* Year badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white text-xs font-medium">
                    {project.year}
                  </div>

                  {/* Shine effect on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    style={{
                      background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.1) 45%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.1) 55%, transparent 60%)',
                      transform: 'translateX(-100%)',
                      animation: 'none',
                    }}
                  />
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <span className={`text-xs font-medium tracking-widest uppercase ${
                    isDark ? 'text-neon-purple' : 'text-purple-600'
                  }`}>
                    {project.category}
                  </span>
                  <h3 className={`font-outfit font-semibold text-xl mt-2 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {project.title}
                  </h3>
                  <p className={`text-sm mt-2 leading-relaxed ${
                    isDark ? 'text-gray-500' : 'text-gray-500'
                  }`}>
                    {project.description}
                  </p>

                  {/* View Project Link */}
                  <div className={`mt-4 flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all duration-300 ${
                    isDark ? 'text-neon-blue' : 'text-indigo-600'
                  }`}>
                    View Project
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <a
            href="#"
            className={`inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-medium tracking-wide transition-all duration-500 ${
              isDark
                ? 'border border-white/15 text-white hover:bg-white/5 hover:border-white/30'
                : 'border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'
            }`}
          >
            View All Projects
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
