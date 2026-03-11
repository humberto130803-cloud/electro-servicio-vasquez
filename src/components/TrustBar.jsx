import { motion } from 'framer-motion'
import { FaStar, FaBolt, FaTools, FaMapMarkerAlt } from 'react-icons/fa'

const stats = [
  { icon: FaStar, value: '5.0 ★', label: 'Calificación Google' },
  { icon: FaBolt, value: 'Especialistas', label: 'En Electricidad Automotriz' },
  { icon: FaTools, value: 'Todas las Marcas', label: 'Toyota, Hyundai, Honda y más' },
  { icon: FaMapMarkerAlt, value: 'Panamá', label: 'C. 95 Oeste, Ciudad de Panamá' },
]

export default function TrustBar() {
  return (
    <section className="bg-[#0D1B2A] border-y border-[#00E5FF]/10 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/20 flex items-center justify-center flex-shrink-0">
                <stat.icon className="text-[#00E5FF] text-sm" />
              </div>
              <div>
                <div className="font-ui font-semibold text-[#F0F4F8] text-sm leading-tight">{stat.value}</div>
                <div className="font-body text-[#8B9CB0] text-xs">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
