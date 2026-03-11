import { motion } from 'framer-motion'
import { FaWhatsapp, FaBolt, FaPhoneAlt } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section className="py-24 bg-[#0D1B2A] relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Animated background blobs */}
      <div className="absolute -top-1/4 left-1/4 w-[50vw] h-[50vw] rounded-full bg-[#00E5FF]/5 blur-[100px] animate-pulse" />
      <div className="absolute -bottom-1/4 right-1/4 w-[40vw] h-[40vw] rounded-full bg-[#FF6D00]/5 blur-[80px] animate-pulse" style={{ animationDelay: '1.5s' }} />

      {/* Border lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00E5FF]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00E5FF]/30 to-transparent" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Icon */}
          <div className="mx-auto w-16 h-16 rounded-2xl bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,229,255,0.2)]">
            <FaBolt className="text-[#00E5FF] text-2xl" />
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-black text-[#F0F4F8] mb-4 leading-tight">
            ¿PROBLEMA ELÉCTRICO?
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#FF6D00]">
              LO RESOLVEMOS.
            </span>
          </h2>
          <p className="font-body text-[#8B9CB0] mb-10 text-lg leading-relaxed max-w-xl mx-auto">
            No esperes más. Contáctanos hoy y dinos qué le pasa a tu vehículo. Diagnóstico preciso, precio justo.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={siteConfig.business.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20BD5A] text-white font-ui font-bold text-lg px-8 py-4 rounded-xl transition-all shadow-[0_0_40px_rgba(37,211,102,0.3)] hover:shadow-[0_0_60px_rgba(37,211,102,0.5)] hover:scale-[1.02]"
            >
              <FaWhatsapp size={22} />
              ¡Escríbenos Ahora!
            </a>
            <a
              href={`tel:${siteConfig.business.phone}`}
              className="flex items-center justify-center gap-3 bg-transparent border-2 border-[#00E5FF]/30 hover:border-[#00E5FF] text-[#00E5FF] font-ui font-bold text-lg px-8 py-4 rounded-xl transition-all hover:bg-[#00E5FF]/10 hover:scale-[1.02]"
            >
              <FaPhoneAlt size={18} />
              Llamar: {siteConfig.business.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
