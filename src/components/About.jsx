import { motion } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const points = [
  'Especialistas en electricidad automotriz en Panamá',
  'Diagnóstico honesto antes de cualquier reparación',
  'Precios justos y transparentes — sin sorpresas',
  'Trabajamos con todas las marcas de vehículos',
  'El técnico de confianza al que todos regresan',
]

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-[#0D1B2A] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[40vw] h-[60vh] bg-[#FF6D00]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
              <img
                src={siteConfig.images.about}
                alt="Técnico en taller automotriz"
                className="w-full h-[420px] object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0A0A0F]/60 via-transparent to-[#00E5FF]/10" />
            </div>
            {/* Floating rating card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-4 -right-4 bg-[#0D1B2A] border border-[#00E5FF]/20 rounded-2xl px-5 py-4 shadow-xl"
            >
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <span key={i} className="text-[#FF6D00]">★</span>)}
                </div>
                <span className="font-ui font-bold text-[#F0F4F8]">5.0</span>
              </div>
              <div className="font-body text-xs text-[#8B9CB0] mt-0.5">Calificación Google Maps</div>
            </motion.div>
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#FF6D00]/10 border border-[#FF6D00]/20 rounded-full px-4 py-1.5 mb-5">
              <span className="font-ui text-[#FF6D00] text-xs tracking-widest uppercase">¿Quiénes somos?</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#F0F4F8] mb-5 leading-tight">
              EL TÉCNICO DE{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#40EEFF]">CONFIANZA</span>
              {' '}DEL BARRIO
            </h2>
            <p className="font-body text-[#8B9CB0] mb-4 leading-relaxed">
              En <strong className="text-[#F0F4F8]">Electro Servicio Vasquez</strong>, no somos una cadena corporativa. Somos el especialista de confianza al que los panameños regresan cuando tienen un problema eléctrico en su vehículo.
            </p>
            <p className="font-body text-[#8B9CB0] mb-8 leading-relaxed">
              Nuestro enfoque es simple: diagnóstico preciso, precio justo y trabajo bien hecho. Sin rodeos, sin cobros innecesarios. Porque entendemos que tu carro es tu herramienta de trabajo.
            </p>

            {/* Checklist */}
            <ul className="space-y-3">
              {points.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <FaCheckCircle className="text-[#00E5FF] mt-0.5 flex-shrink-0" />
                  <span className="font-body text-sm text-[#F0F4F8]">{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
