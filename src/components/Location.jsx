import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp, FaClock } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="py-24 bg-[#0A0A0F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#F0F4F8] mb-3">
            ENCUÉNTRANOS{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#40EEFF]">AQUÍ</span>
          </h2>
          <p className="font-body text-[#8B9CB0]">
            Estamos en Panamá y listos para atenderte.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            {/* Address */}
            <div className="bg-[rgba(255,255,255,0.04)] border border-white/5 rounded-2xl p-5 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/20 flex items-center justify-center flex-shrink-0">
                <FaMapMarkerAlt className="text-[#00E5FF]" />
              </div>
              <div>
                <div className="font-ui font-semibold text-[#F0F4F8] mb-1">Dirección</div>
                <div className="font-body text-sm text-[#8B9CB0]">{siteConfig.business.address}</div>
                <a
                  href="https://maps.google.com/?q=2G82+7GG+Panama"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-ui text-xs text-[#00E5FF] hover:underline mt-1 inline-block"
                >
                  Ver en Google Maps →
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-[rgba(255,255,255,0.04)] border border-white/5 rounded-2xl p-5 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/20 flex items-center justify-center flex-shrink-0">
                <FaPhoneAlt className="text-[#00E5FF]" />
              </div>
              <div>
                <div className="font-ui font-semibold text-[#F0F4F8] mb-1">Teléfono</div>
                <a
                  href={`tel:${siteConfig.business.phone}`}
                  className="font-heading text-xl font-bold text-[#00E5FF] hover:text-[#40EEFF] transition-colors"
                >
                  {siteConfig.business.phone}
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href={siteConfig.business.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 bg-[#25D366]/10 border border-[#25D366]/20 rounded-2xl p-5 hover:bg-[#25D366]/15 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-[#25D366]/20 flex items-center justify-center flex-shrink-0">
                <FaWhatsapp className="text-[#25D366] text-lg" />
              </div>
              <div>
                <div className="font-ui font-semibold text-[#F0F4F8] mb-1">WhatsApp</div>
                <div className="font-body text-sm text-[#8B9CB0]">Escríbenos directo — te respondemos pronto.</div>
                <div className="font-ui text-xs text-[#25D366] mt-1">Toca para abrir WhatsApp →</div>
              </div>
            </a>

            {/* Hours notice */}
            <div className="bg-[rgba(255,107,0,0.05)] border border-[#FF6D00]/15 rounded-2xl p-5 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#FF6D00]/10 flex items-center justify-center flex-shrink-0">
                <FaClock className="text-[#FF6D00]" />
              </div>
              <div>
                <div className="font-ui font-semibold text-[#F0F4F8] mb-1">Horarios de Atención</div>
                <div className="font-body text-sm text-[#8B9CB0]">
                  Contáctanos para confirmar nuestro horario actualizado.
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden border border-white/5 h-[420px] lg:h-auto"
          >
            <iframe
              title="Electro Servicio Vasquez - Ubicación"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.25!2d-79.5167!3d8.9936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca84e5b84a041%3A0x0!2sC.+95+Oeste%2C+Panam%C3%A1!5e0!3m2!1ses!2spa!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
