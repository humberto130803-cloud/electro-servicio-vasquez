import { motion } from 'framer-motion'
import { FaWhatsapp, FaBolt, FaTag } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Promo() {
  return (
    <section className="py-16 bg-[#0D1B2A] relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url(${siteConfig.images.workshop})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D1B2A]/95 via-[#0D1B2A]/80 to-[#0D1B2A]/95" />

      {/* Neon horizontal line top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF6D00]/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF6D00]/50 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 bg-[#FF6D00]/15 border border-[#FF6D00]/30 rounded-full px-4 py-1.5 mb-5">
            <FaTag className="text-[#FF6D00] text-xs" />
            <span className="font-ui text-[#FF6D00] text-xs tracking-widest uppercase">Ofertas del Mes</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#F0F4F8] mb-4">
            CONSULTA NUESTRAS{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6D00] to-[#FF9A45]">PROMOCIONES</span>
          </h2>
          <p className="font-body text-[#8B9CB0] mb-8 max-w-lg mx-auto leading-relaxed">
            Cada mes tenemos ofertas especiales en diagnósticos, reparaciones de alternadores y más. Contáctanos para conocer las promociones actuales.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={siteConfig.business.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#25D366] hover:bg-[#20BD5A] text-white font-ui font-semibold px-8 py-4 rounded-xl transition-all shadow-[0_0_25px_rgba(37,211,102,0.25)] hover:shadow-[0_0_35px_rgba(37,211,102,0.4)]"
            >
              <FaWhatsapp size={18} />
              Pregunta por WhatsApp
            </a>
            <div className="flex items-center gap-3 border border-[#FF6D00]/30 rounded-xl px-6 py-4">
              <FaBolt className="text-[#FF6D00]" />
              <span className="font-ui text-[#F0F4F8] text-sm font-medium">
                ¡Presupuesto <span className="text-[#FF6D00]">SIN COSTO</span>!
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
