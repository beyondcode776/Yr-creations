import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

export default function Contact() {
  const { isDark } = useTheme()
  const [formData, setFormData] = useState({ name: '', email: '', project: '', message: '' })
  const [focused, setFocused] = useState(null)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Frontend only — just show a visual confirmation
    alert('Thank you! We will get back to you soon.')
    setFormData({ name: '', email: '', project: '', message: '' })
  }

  const contactInfo = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
      ),
      label: 'Email',
      value: 'hello@wirecreation.com',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
        </svg>
      ),
      label: 'Phone',
      value: '+91 98765 43210',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
      ),
      label: 'Location',
      value: 'Mumbai, India',
    },
  ]

  const inputClasses = (field) => `w-full px-5 py-4 rounded-xl text-sm transition-all duration-300 outline-none ${
    isDark
      ? `bg-white/[0.03] border ${focused === field ? 'border-neon-blue/50 bg-white/[0.05]' : 'border-white/10'} text-white placeholder-gray-600 focus:shadow-[0_0_20px_rgba(59,130,246,0.1)]`
      : `bg-gray-50 border ${focused === field ? 'border-indigo-400 bg-white' : 'border-gray-200'} text-gray-900 placeholder-gray-400 focus:shadow-lg`
  }`

  return (
    <section id="contact" className={`relative py-32 px-6 overflow-hidden ${
      isDark ? 'bg-[#080808]' : 'bg-white'
    }`}>
      {/* Ambient glow */}
      <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-[200px] pointer-events-none ${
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
            Get In Touch
          </span>
          <h2 className={`font-outfit font-bold text-4xl sm:text-5xl md:text-6xl mt-4 tracking-tight ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Let's Create
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent"> Together</span>
          </h2>
          <p className={`mt-4 text-lg max-w-2xl mx-auto ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            Have a project in mind? We'd love to hear about it. Drop us a message and let's bring your vision to reality.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={`block text-xs font-medium tracking-wider uppercase mb-2 ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused(null)}
                    className={inputClasses('name')}
                    required
                  />
                </div>
                <div>
                  <label className={`block text-xs font-medium tracking-wider uppercase mb-2 ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused(null)}
                    className={inputClasses('email')}
                    required
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-medium tracking-wider uppercase mb-2 ${
                  isDark ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  Project Type
                </label>
                <select
                  name="project"
                  value={formData.project}
                  onChange={handleChange}
                  onFocus={() => setFocused('project')}
                  onBlur={() => setFocused(null)}
                  className={inputClasses('project')}
                  required
                >
                  <option value="">Select a project type</option>
                  <option value="film">Film Production</option>
                  <option value="commercial">Commercial / Ad</option>
                  <option value="music">Music Video</option>
                  <option value="documentary">Documentary</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className={`block text-xs font-medium tracking-wider uppercase mb-2 ${
                  isDark ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  Message
                </label>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  className={`${inputClasses('message')} resize-none`}
                  required
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-4 rounded-xl font-medium text-sm tracking-wide transition-all duration-500 ${
                  isDark
                    ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white hover:shadow-[0_0_30px_rgba(99,102,241,0.3)]'
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-xl'
                }`}
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-6 rounded-2xl transition-all duration-300 ${
                  isDark
                    ? 'bg-white/[0.02] border border-white/5 hover:border-white/10'
                    : 'bg-gray-50 border border-gray-100 hover:border-gray-200'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                  isDark
                    ? 'bg-neon-blue/10 text-neon-blue'
                    : 'bg-indigo-50 text-indigo-600'
                }`}>
                  {info.icon}
                </div>
                <div className={`text-xs font-medium tracking-wider uppercase ${
                  isDark ? 'text-gray-500' : 'text-gray-400'
                }`}>
                  {info.label}
                </div>
                <div className={`mt-1 font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {info.value}
                </div>
              </motion.div>
            ))}

            {/* Social Links */}
            <div className={`p-6 rounded-2xl ${
              isDark
                ? 'bg-white/[0.02] border border-white/5'
                : 'bg-gray-50 border border-gray-100'
            }`}>
              <div className={`text-xs font-medium tracking-wider uppercase mb-4 ${
                isDark ? 'text-gray-500' : 'text-gray-400'
              }`}>
                Follow Us
              </div>
              <div className="flex gap-3">
                {['Instagram', 'YouTube', 'Twitter', 'LinkedIn'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                      isDark
                        ? 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-900'
                    }`}
                    title={social}
                  >
                    {social[0]}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <div className={`max-w-7xl mx-auto mt-32 pt-8 border-t ${
        isDark ? 'border-white/5' : 'border-gray-200'
      }`}>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className={`text-sm ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
            © 2025 Wire Creation. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span className={`text-sm ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
              Crafted with
            </span>
            <span className="text-red-500 animate-pulse">♥</span>
            <span className={`text-sm ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
              by Wire Creation
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
