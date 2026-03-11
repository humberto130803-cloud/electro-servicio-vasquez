import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBolt, FaBars, FaTimes } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0A0F]/95 backdrop-blur-md shadow-[0_2px_30px_rgba(0,229,255,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center group-hover:bg-[#00E5FF]/20 transition-colors">
            <FaBolt className="text-[#00E5FF] text-sm" />
          </div>
          <div className="font-heading font-bold text-sm leading-tight">
            <span className="text-[#00E5FF]">ELECTRO</span>
            <span className="text-white block text-xs font-normal tracking-widest">SERVICIO VASQUEZ</span>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-ui text-sm text-[#8B9CB0] hover:text-[#00E5FF] transition-colors tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href={siteConfig.business.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-[#00E5FF] text-[#0A0A0F] font-ui font-semibold text-sm px-4 py-2 rounded-lg hover:bg-[#40EEFF] transition-colors"
        >
          <FaBolt className="text-xs" />
          WhatsApp
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-[#00E5FF] p-2"
          aria-label="Menú"
        >
          {open ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0D1B2A]/98 backdrop-blur-md border-t border-[#00E5FF]/10"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-ui text-[#F0F4F8] hover:text-[#00E5FF] transition-colors py-1 tracking-wide"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={siteConfig.business.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#00E5FF] text-[#0A0A0F] font-ui font-semibold text-center py-3 rounded-lg mt-2"
              >
                Escribir por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
