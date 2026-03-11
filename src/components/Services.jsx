import { motion } from 'framer-motion'
import { FaBolt, FaCogs, FaKey, FaSearch, FaWrench, FaDollarSign } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = { FaBolt, FaCogs, FaKey, FaSearch, FaWrench, FaDollarSign }

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-[#0A0A0F] relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[30vw] bg-[#00E5FF]/3 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#00E5FF]/10 border border-[#00E5FF]/20 rounded-full px-4 py-1.5 mb-4">
            <FaBolt className="text-[#00E5FF] text-xs" />
            <span className="font-ui text-[#00E5FF] text-xs tracking-widest uppercase">Lo que hacemos</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#F0F4F8] mb-4">
            NUESTROS <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#40EEFF]">SERVICIOS</span>
          </h2>
          <p className="font-body text-[#8B9CB0] max-w-xl mx-auto">
            Más de una especialidad, un solo objetivo: que tu vehículo funcione perfecto.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon] || FaBolt
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative bg-[rgba(255,255,255,0.04)] backdrop-blur-sm border border-white/5 rounded-2xl p-6 hover:border-[#00E5FF]/30 hover:bg-[rgba(0,229,255,0.04)] transition-all duration-300"
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#00E5FF]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/20 flex items-center justify-center mb-4 group-hover:bg-[#00E5FF]/20 group-hover:shadow-[0_0_20px_rgba(0,229,255,0.2)] transition-all duration-300">
                  <Icon className="text-[#00E5FF] text-xl" />
                </div>

                <h3 className="font-ui font-bold text-[#F0F4F8] text-lg mb-2 group-hover:text-[#00E5FF] transition-colors">
                  {service.title}
                </h3>
                <p className="font-body text-sm text-[#8B9CB0] leading-relaxed">
                  {service.description}
                </p>

                {/* Bottom orange accent */}
                <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-6 h-px bg-[#FF6D00]" />
                  <span className="font-ui text-xs text-[#FF6D00]">Ver más</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
