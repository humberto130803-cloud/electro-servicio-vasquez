import { motion } from 'framer-motion'
import { FaQuoteLeft, FaGoogle } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Reviews() {
  return (
    <section id="resenas" className="py-24 bg-[#0A0A0F] relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[50vw] h-[25vw] bg-[#00E5FF]/3 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#00E5FF]/10 border border-[#00E5FF]/20 rounded-full px-4 py-1.5 mb-4">
            <FaGoogle className="text-[#00E5FF] text-xs" />
            <span className="font-ui text-[#00E5FF] text-xs tracking-widest uppercase">Lo que dicen nuestros clientes</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#F0F4F8] mb-4">
            RESEÑAS{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#40EEFF]">VERIFICADAS</span>
          </h2>
          {/* Overall rating display */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="font-heading text-5xl font-black text-[#F0F4F8]">5.0</span>
            <div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#FF6D00] text-xl">★</span>
                ))}
              </div>
              <span className="font-body text-xs text-[#8B9CB0]">Google Maps</span>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative bg-[rgba(255,255,255,0.04)] backdrop-blur-sm border border-white/5 rounded-2xl p-6 hover:border-[#00E5FF]/20 transition-all duration-300"
            >
              {/* Quote icon */}
              <FaQuoteLeft className="text-[#00E5FF]/20 text-3xl mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <span key={j} className="text-[#FF6D00]">★</span>
                ))}
              </div>

              {/* Review text */}
              <p className="font-body text-sm text-[#F0F4F8] leading-relaxed mb-5 italic">
                "{review.text}"
              </p>

              {/* Reviewer */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#00E5FF]/30 to-[#FF6D00]/30 flex items-center justify-center font-heading font-bold text-sm text-[#F0F4F8]">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="font-ui font-semibold text-sm text-[#F0F4F8]">{review.name}</div>
                  <div className="font-body text-xs text-[#8B9CB0]">{review.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center font-body text-xs text-[#8B9CB0]/60 mt-8"
        >
          * Calificación basada en reseñas de Google Maps. ¡Ayúdanos a crecer dejando tu reseña!
        </motion.p>
      </div>
    </section>
  )
}
