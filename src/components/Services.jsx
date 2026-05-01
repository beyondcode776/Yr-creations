import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

const services = [
  {
    number: '01',
    title: 'Film Production',
    description: 'End-to-end film production services from pre-production to final delivery. We handle scripting, casting, shooting, and post-production.',
    features: ['Script Development', 'Casting & Crew', 'On-Set Production', 'Post-Production'],
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    number: '02',
    title: 'Commercial & Ads',
    description: 'High-impact commercial content that captures attention and drives results for brands across all platforms.',
    features: ['Brand Strategy', 'Creative Direction', 'Storyboarding', 'Multi-Platform'],
    gradient: 'from-purple-500 to-pink-600',
  },
  {
    number: '03',
    title: 'Music Videos',
    description: 'Visually stunning music videos that complement the artist\'s vision and create memorable experiences.',
    features: ['Concept Design', 'Visual Effects', 'Color Grading', 'Motion Graphics'],
    gradient: 'from-emerald-500 to-cyan-600',
  },
  {
    number: '04',
    title: 'Post-Production',
    description: 'State-of-the-art editing, color grading, VFX, and sound design to polish every frame to perfection.',
    features: ['Video Editing', 'Color Grading', 'VFX & CGI', 'Sound Design'],
    gradient: 'from-amber-500 to-orange-600',
  },
]

export default function Services() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <section id="services" className={`relative py-32 px-6 ${isDark ? 'bg-dark' : 'bg-light-bg'}`}>
      {/* Background decoration */}
      <div className={`absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[200px] pointer-events-none ${
        isDark ? 'bg-neon-blue/5' : 'bg-indigo-100/30'
      }`} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <span className={`text-sm font-medium tracking-widest uppercase ${
            isDark ? 'text-neon-blue' : 'text-indigo-600'
          }`}>
            What We Do
          </span>
          <h2 className={`font-outfit font-bold text-4xl sm:text-5xl md:text-6xl mt-4 tracking-tight ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Our
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent"> Services</span>
          </h2>
          <p className={`mt-4 text-lg max-w-2xl mx-auto ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            From concept to screen, we offer comprehensive production services tailored to bring your vision to life.
          </p>
        </motion.div>

        {/* Services List */}
        <div className="space-y-6">
          {services.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className={`group relative rounded-2xl p-8 md:p-10 transition-all duration-500 hover:-translate-y-1 overflow-hidden ${
                isDark
                  ? 'bg-white/[0.02] border border-white/5 hover:border-white/10'
                  : 'bg-white border border-gray-200 hover:border-gray-300 hover:shadow-xl'
              }`}>
                {/* Gradient accent on hover */}
                <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-l-2xl`} />

                <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
                  {/* Number */}
                  <div className={`font-outfit text-5xl md:text-6xl font-bold bg-gradient-to-b ${service.gradient} bg-clip-text text-transparent opacity-30 group-hover:opacity-60 transition-opacity duration-500 shrink-0`}>
                    {service.number}
                  </div>

                  {/* Content */}
                  <div className="flex-grow">
                    <h3 className={`font-outfit font-bold text-2xl md:text-3xl ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                      {service.title}
                    </h3>
                    <p className={`mt-3 text-sm md:text-base leading-relaxed max-w-2xl ${
                      isDark ? 'text-gray-500' : 'text-gray-500'
                    }`}>
                      {service.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap md:flex-col gap-2 shrink-0">
                    {service.features.map((feature) => (
                      <span
                        key={feature}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                          isDark
                            ? 'bg-white/5 text-gray-400'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Arrow */}
                  <div className={`hidden md:flex items-center justify-center w-12 h-12 rounded-full shrink-0 transition-all duration-500 ${
                    isDark
                      ? 'bg-white/5 text-gray-600 group-hover:bg-white/10 group-hover:text-white'
                      : 'bg-gray-100 text-gray-400 group-hover:bg-gray-200 group-hover:text-gray-900'
                  }`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
