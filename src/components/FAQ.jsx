import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronDown, FaBolt } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section className="py-24 bg-[#0D1B2A] relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-[#00E5FF]/10 border border-[#00E5FF]/20 rounded-full px-4 py-1.5 mb-4">
            <FaBolt className="text-[#00E5FF] text-xs" />
            <span className="font-ui text-[#00E5FF] text-xs tracking-widest uppercase">Preguntas Frecuentes</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#F0F4F8]">
            RESOLVEMOS TUS{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#40EEFF]">DUDAS</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {siteConfig.faq.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="bg-[rgba(255,255,255,0.04)] border border-white/5 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-[rgba(0,229,255,0.04)] transition-colors"
              >
                <span className="font-ui font-medium text-[#F0F4F8] text-sm pr-4">{item.q}</span>
                <motion.div
                  animate={{ rotate: open === i ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <FaChevronDown className="text-[#00E5FF] text-sm" />
                </motion.div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-4 pt-0 border-t border-white/5">
                      <p className="font-body text-sm text-[#8B9CB0] leading-relaxed pt-3">{item.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
