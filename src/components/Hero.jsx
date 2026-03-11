import { motion } from 'framer-motion'
import { FaBolt, FaWhatsapp, FaPhoneAlt } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${siteConfig.images.hero})` }}
      />
      {/* Dark gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0F]/95 via-[#0D1B2A]/85 to-[#0A0A0F]/90" />
      {/* Animated gradient mesh */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/4 w-[80vw] h-[80vw] rounded-full bg-[#00E5FF]/5 blur-[120px] animate-pulse" />
        <div className="absolute -bottom-1/4 -right-1/4 w-[60vw] h-[60vw] rounded-full bg-[#FF6D00]/5 blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/3 left-1/2 w-[40vw] h-[40vw] rounded-full bg-[#00E5FF]/3 blur-[80px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
      {/* Circuit lines decoration */}
      <CircuitLines />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-[#00E5FF]/10 border border-[#00E5FF]/30 rounded-full px-4 py-1.5 mb-6"
        >
          <FaBolt className="text-[#00E5FF] text-xs" />
          <span className="font-ui text-[#00E5FF] text-xs tracking-widest uppercase">Especialistas en Electricidad Automotriz</span>
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight mb-4 leading-[1.05]"
        >
          <span className="block text-[#F0F4F8]">ELECTRO</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#40EEFF]">SERVICIO</span>
          <span className="block text-[#F0F4F8]">VASQUEZ</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-ui text-lg sm:text-xl text-[#8B9CB0] mb-2 max-w-2xl mx-auto"
        >
          Diagnóstico Preciso
          <span className="text-[#FF6D00] mx-3">·</span>
          Precio Justo
          <span className="text-[#FF6D00] mx-3">·</span>
          Resultados Reales
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-body text-base text-[#8B9CB0]/70 mb-10 max-w-xl mx-auto"
        >
          Tu taller de confianza en Panamá para todas las fallas eléctricas de tu vehículo.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={siteConfig.business.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20BD5A] text-white font-ui font-semibold text-base px-8 py-4 rounded-xl transition-all duration-200 shadow-[0_0_30px_rgba(37,211,102,0.3)] hover:shadow-[0_0_40px_rgba(37,211,102,0.5)]"
          >
            <FaWhatsapp size={20} />
            Escribir por WhatsApp
          </a>
          <a
            href={`tel:${siteConfig.business.phone}`}
            className="flex items-center justify-center gap-3 bg-transparent border border-[#00E5FF]/40 hover:border-[#00E5FF] text-[#00E5FF] font-ui font-semibold text-base px-8 py-4 rounded-xl transition-all duration-200 hover:bg-[#00E5FF]/10"
          >
            <FaPhoneAlt size={16} />
            {siteConfig.business.phone}
          </a>
        </motion.div>

        {/* Rating badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 flex items-center justify-center gap-3"
        >
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-[#FF6D00] text-lg">★</span>
            ))}
          </div>
          <span className="font-ui text-sm text-[#8B9CB0]">
            <span className="text-[#F0F4F8] font-semibold">5.0</span> en Google Maps
          </span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-[#00E5FF]/30 rounded-full flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-2 bg-[#00E5FF] rounded-full"
          />
        </div>
      </motion.div>
    </section>
  )
}

function CircuitLines() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
          <path d="M10 50 H40 V20 H70" stroke="#00E5FF" strokeWidth="1" fill="none"/>
          <path d="M70 80 H50 V60 H90" stroke="#00E5FF" strokeWidth="1" fill="none"/>
          <circle cx="40" cy="50" r="3" fill="#00E5FF"/>
          <circle cx="70" cy="20" r="2" fill="#FF6D00"/>
          <circle cx="50" cy="80" r="2" fill="#00E5FF"/>
          <path d="M0 30 H20 V70 H10" stroke="#00E5FF" strokeWidth="0.5" fill="none"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#circuit)"/>
    </svg>
  )
}
