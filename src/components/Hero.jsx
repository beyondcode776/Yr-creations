import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

function Particles({ count = 30, isDark }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 10,
    duration: 8 + Math.random() * 12,
    size: 1 + Math.random() * 3,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            bottom: '-10px',
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            background: isDark
              ? `rgba(99, 102, 241, ${0.3 + Math.random() * 0.4})`
              : `rgba(99, 102, 241, ${0.15 + Math.random() * 0.2})`,
          }}
        />
      ))}
    </div>
  )
}

export default function Hero() {
  const { isDark } = useTheme()
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback((e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2
    const y = (e.clientY / window.innerHeight - 0.5) * 2
    setMousePos({ x, y })
  }, [])

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [handleMouseMove])

  return (
    <section
      id="hero"
      className={`relative min-h-screen flex items-center justify-center overflow-hidden ${
        isDark ? 'animated-gradient' : ''
      }`}
      style={!isDark ? { background: 'linear-gradient(-45deg, #f8f9fa, #e8edf5, #f0f4f8, #f8f9fa)', backgroundSize: '400% 400%', animation: 'gradient-shift 15s ease infinite' } : {}}
    >
      {/* Ambient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: mousePos.x * 30,
            y: mousePos.y * 30,
          }}
          transition={{ type: 'spring', stiffness: 50, damping: 30 }}
          className={`absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] ${
            isDark ? 'bg-neon-blue/10' : 'bg-indigo-300/20'
          }`}
        />
        <motion.div
          animate={{
            x: mousePos.x * -20,
            y: mousePos.y * -20,
          }}
          transition={{ type: 'spring', stiffness: 50, damping: 30 }}
          className={`absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[120px] ${
            isDark ? 'bg-neon-purple/10' : 'bg-purple-300/15'
          }`}
        />
        <motion.div
          animate={{
            x: mousePos.x * 15,
            y: mousePos.y * -15,
          }}
          transition={{ type: 'spring', stiffness: 50, damping: 30 }}
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px] ${
            isDark ? 'bg-accent-glow/5' : 'bg-indigo-200/10'
          }`}
        />
      </div>

      {/* Particles */}
      <Particles isDark={isDark} />

      {/* Grid overlay */}
      <div
        className={`absolute inset-0 pointer-events-none ${isDark ? 'opacity-[0.03]' : 'opacity-[0.02]'}`}
        style={{
          backgroundImage: `linear-gradient(${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'} 1px, transparent 1px), linear-gradient(90deg, ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'} 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Noise overlay */}
      <div className="noise-overlay absolute inset-0 pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <span className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-medium tracking-widest uppercase ${
            isDark
              ? 'bg-white/5 text-gray-400 border border-white/10'
              : 'bg-gray-100 text-gray-500 border border-gray-200'
          }`}>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Production House
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className={`font-outfit font-black text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tighter leading-[0.9] mb-6 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}
        >
          <span className="block">WIRE</span>
          <span className={`block ${isDark ? 'text-glow' : ''}`}>
            <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan bg-clip-text text-transparent">
              CREATION
            </span>
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className={`text-lg sm:text-xl md:text-2xl font-light tracking-wide max-w-2xl mx-auto mb-12 ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}
        >
          Crafting Visual Stories That Move
          <span className={`${isDark ? 'text-neon-blue' : 'text-indigo-600'}`}> Hearts</span> &
          <span className={`${isDark ? 'text-neon-purple' : 'text-purple-600'}`}> Minds</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#work"
            className={`group relative px-8 py-4 rounded-full font-medium text-sm tracking-wide overflow-hidden transition-all duration-500 ${
              isDark
                ? 'bg-white text-black hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]'
                : 'bg-gray-900 text-white hover:shadow-[0_0_30px_rgba(0,0,0,0.2)]'
            }`}
          >
            <span className="relative z-10 flex items-center gap-2">
              View Work
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <div className={`absolute inset-0 ${isDark ? 'bg-gradient-to-r from-neon-blue to-neon-purple' : 'bg-gradient-to-r from-indigo-600 to-purple-600'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
            <span className="absolute inset-0 z-10 flex items-center justify-center gap-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              View Work
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </a>

          <a
            href="#contact"
            className={`group px-8 py-4 rounded-full font-medium text-sm tracking-wide border transition-all duration-500 ${
              isDark
                ? 'border-white/20 text-white hover:bg-white/5 hover:border-white/40 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)]'
                : 'border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'
            }`}
          >
            <span className="flex items-center gap-2">
              Contact Us
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:rotate-45 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </span>
          </a>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className={`mt-20 flex flex-wrap justify-center gap-8 sm:gap-16 ${
            isDark ? 'text-gray-500' : 'text-gray-400'
          }`}
        >
          {[
            { value: '150+', label: 'Projects' },
            { value: '8+', label: 'Years' },
            { value: '50+', label: 'Clients' },
            { value: '12', label: 'Awards' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.7 + i * 0.1 }}
              className="text-center"
            >
              <div className={`text-2xl sm:text-3xl font-outfit font-bold ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                {stat.value}
              </div>
              <div className="text-xs tracking-widest uppercase mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className={`text-xs tracking-widest uppercase ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
          Scroll
        </span>
        <div className="scroll-indicator">
          <div className={`w-6 h-10 rounded-full border-2 ${isDark ? 'border-gray-700' : 'border-gray-300'} flex justify-center pt-2`}>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className={`w-1 h-2 rounded-full ${isDark ? 'bg-white' : 'bg-gray-900'}`}
            />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
