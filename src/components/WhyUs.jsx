import { motion } from 'framer-motion'
import { FaBolt, FaShieldAlt, FaDollarSign } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = { FaBolt, FaShieldAlt, FaDollarSign }

export default function WhyUs() {
  return (
    <section className="py-24 bg-[#0A0A0F] relative overflow-hidden">
      {/* Background circuit overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M60 0 L0 0 0 60" fill="none" stroke="#00E5FF" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#F0F4F8] mb-4">
            ¿POR QUÉ{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6D00] to-[#FF9A45]">ELEGIRNOS?</span>
          </h2>
          <p className="font-body text-[#8B9CB0] max-w-lg mx-auto">
            Hay muchos talleres. Solo uno tiene este nivel de especialización, honestidad y precio.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {siteConfig.whyUs.map((item, i) => {
            const Icon = iconMap[item.icon] || FaBolt
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative text-center p-8 rounded-2xl bg-gradient-to-b from-[#0D1B2A] to-[#0A0A0F] border border-white/5 hover:border-[#00E5FF]/20 transition-all duration-300 group"
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-[#00E5FF]/0 group-hover:bg-[#00E5FF]/2 transition-all duration-300" />

                {/* Icon with neon ring */}
                <div className="relative mx-auto w-20 h-20 mb-6">
                  <div className="absolute inset-0 rounded-full bg-[#00E5FF]/10 group-hover:bg-[#00E5FF]/20 transition-colors" />
                  <div className="absolute inset-2 rounded-full border border-[#00E5FF]/30 group-hover:border-[#00E5FF]/60 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon className="text-[#00E5FF] text-2xl group-hover:drop-shadow-[0_0_8px_rgba(0,229,255,0.8)] transition-all" />
                  </div>
                </div>

                <h3 className="font-ui font-bold text-[#F0F4F8] text-xl mb-3 group-hover:text-[#00E5FF] transition-colors">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-[#8B9CB0] leading-relaxed">
                  {item.description}
                </p>

                {/* Number accent */}
                <div className="absolute top-4 right-5 font-heading text-5xl font-black text-white/[0.03] leading-none select-none">
                  0{i + 1}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
