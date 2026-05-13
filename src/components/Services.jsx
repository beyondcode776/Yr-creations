import { motion } from 'framer-motion'

const WHATSAPP = "918178940931"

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

export default function Services({ openBooking }) {
  return (
    <section id="services" className="relative py-32 px-6 bg-dark">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[200px] pointer-events-none bg-neon-blue/5" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <span className="text-sm font-medium tracking-widest uppercase text-neon-blue">
            What We Do
          </span>
          <h2 className="font-outfit font-bold text-4xl sm:text-5xl md:text-6xl mt-4 tracking-tight text-white">
            Our
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent"> Services</span>
          </h2>
          <p className="mt-4 text-lg max-w-2xl mx-auto text-gray-500">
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
              <div className="group relative rounded-2xl p-8 md:p-10 transition-all duration-500 hover:-translate-y-1 overflow-hidden bg-white/[0.02] border border-white/5 hover:border-white/10">
                {/* Gradient accent on hover */}
                <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-l-2xl`} />

                <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
                  {/* Number */}
                  <div className={`font-outfit text-5xl md:text-6xl font-bold bg-gradient-to-b ${service.gradient} bg-clip-text text-transparent opacity-30 group-hover:opacity-60 transition-opacity duration-500 shrink-0`}>
                    {service.number}
                  </div>

                  {/* Content */}
                  <div className="flex-grow">
                    <h3 className="font-outfit font-bold text-2xl md:text-3xl text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm md:text-base leading-relaxed max-w-2xl text-gray-500">
                      {service.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap md:flex-col gap-2 shrink-0">
                    {service.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 text-gray-400"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Book Now button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => openBooking(service.title)}
                    className="shrink-0 px-6 py-3 rounded-full text-sm font-bold text-white transition-all duration-300"
                    style={{
                      background: "linear-gradient(135deg, #a855f7, #3b82f6)",
                      boxShadow: "0 0 20px rgba(168,85,247,0.25)",
                    }}
                  >
                    Book Now
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
