import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

const values = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Vision',
    description: 'We see beyond the frame, finding stories in every moment that deserve to be told.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
    title: 'Craft',
    description: 'Every detail matters. We obsess over quality to deliver cinematic excellence.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
      </svg>
    ),
    title: 'Innovation',
    description: 'Pushing creative boundaries with cutting-edge technology and bold ideas.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
    title: 'Passion',
    description: 'Filmmaking is not just our profession — it is our deepest passion and purpose.',
  },
]

export default function About() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <section id="about" className={`relative py-32 px-6 overflow-hidden ${
      isDark ? 'bg-[#080808]' : 'bg-white'
    }`}>
      {/* Ambient glow */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[200px] pointer-events-none ${
        isDark ? 'bg-neon-purple/5' : 'bg-indigo-100/40'
      }`} />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <span className={`text-sm font-medium tracking-widest uppercase ${
              isDark ? 'text-neon-blue' : 'text-indigo-600'
            }`}>
              About Us
            </span>
            <h2 className={`font-outfit font-bold text-4xl sm:text-5xl md:text-6xl mt-4 tracking-tight leading-tight ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              We Live &
              <br />
              <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                Breathe Film
              </span>
            </h2>
            <p className={`mt-6 text-lg leading-relaxed max-w-lg ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Wire Creation is a premium production house that blends artistry with technology.
              From concept to final frame, we craft visual narratives that resonate with audiences
              and leave lasting impressions.
            </p>
            <p className={`mt-4 text-lg leading-relaxed max-w-lg ${
              isDark ? 'text-gray-500' : 'text-gray-500'
            }`}>
              Founded with a vision to redefine visual storytelling, our team of passionate
              filmmakers, editors, and creative minds work together to bring extraordinary
              stories to life.
            </p>

            {/* Experience badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className={`mt-8 inline-flex items-center gap-4 px-6 py-4 rounded-2xl ${
                isDark
                  ? 'bg-white/5 border border-white/10'
                  : 'bg-gray-50 border border-gray-200'
              }`}
            >
              <div className="text-4xl font-outfit font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                8+
              </div>
              <div>
                <div className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Years of Experience</div>
                <div className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>In Visual Storytelling</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`group p-6 rounded-2xl transition-all duration-500 hover:-translate-y-1 ${
                  isDark
                    ? 'bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04]'
                    : 'bg-gray-50 border border-gray-100 hover:border-gray-200 hover:shadow-lg'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-500 ${
                  isDark
                    ? 'bg-neon-blue/10 text-neon-blue group-hover:bg-neon-blue/20'
                    : 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100'
                }`}>
                  {value.icon}
                </div>
                <h3 className={`font-outfit font-semibold text-lg ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {value.title}
                </h3>
                <p className={`text-sm mt-2 leading-relaxed ${
                  isDark ? 'text-gray-500' : 'text-gray-500'
                }`}>
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
