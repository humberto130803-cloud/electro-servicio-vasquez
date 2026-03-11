import { FaBolt, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0F] border-t border-white/5 pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center">
                <FaBolt className="text-[#00E5FF] text-sm" />
              </div>
              <div className="font-heading font-bold text-sm leading-tight">
                <span className="text-[#00E5FF]">ELECTRO</span>
                <span className="text-white block text-xs font-normal tracking-widest">SERVICIO VASQUEZ</span>
              </div>
            </div>
            <p className="font-body text-sm text-[#8B9CB0] leading-relaxed max-w-xs">
              Especialistas en electricidad automotriz en Panamá. Diagnóstico preciso, precio justo, resultados reales.
            </p>
          </div>

          {/* Links column */}
          <div>
            <h3 className="font-ui font-semibold text-[#F0F4F8] text-sm mb-4 tracking-wider uppercase">Navegación</h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="font-body text-sm text-[#8B9CB0] hover:text-[#00E5FF] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h3 className="font-ui font-semibold text-[#F0F4F8] text-sm mb-4 tracking-wider uppercase">Contacto</h3>
            <div className="space-y-3">
              <a href={`tel:${siteConfig.business.phone}`} className="flex items-center gap-3 text-[#8B9CB0] hover:text-[#00E5FF] transition-colors">
                <FaPhoneAlt className="text-[#00E5FF] text-xs flex-shrink-0" />
                <span className="font-body text-sm">{siteConfig.business.phone}</span>
              </a>
              <a
                href={siteConfig.business.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#8B9CB0] hover:text-[#25D366] transition-colors"
              >
                <FaWhatsapp className="text-[#25D366] text-sm flex-shrink-0" />
                <span className="font-body text-sm">WhatsApp</span>
              </a>
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#00E5FF] text-xs flex-shrink-0 mt-1" />
                <span className="font-body text-sm text-[#8B9CB0]">{siteConfig.business.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-[#8B9CB0]/60 text-center">
            © {new Date().getFullYear()} Electro Servicio Vasquez. Todos los derechos reservados.
          </p>
          <p className="font-body text-xs text-[#8B9CB0]/40 text-center">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00E5FF]/50 hover:text-[#00E5FF] transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
