import { useEffect, useState, useCallback } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Soluciones', href: '#soluciones' },
  { label: 'Aplicaciones', href: '#aplicaciones' },
  { label: 'Ventajas', href: '#ventajas' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3 }
    )
    const sections = document.querySelectorAll('section[id]')
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault()
      setMobileOpen(false)
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    },
    []
  )

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(10, 22, 40, 0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
    >
      <div className="max-w-[1280px] mx-auto flex items-center justify-between h-20 px-6 lg:px-10">
        <a href="#hero" onClick={(e) => handleNavClick(e, '#hero')} className="flex flex-col">
          <span className="font-['Space_Grotesk'] font-semibold text-lg text-[#F5F5F0]">
            Grupo Proserco EAS
          </span>
          <span className="font-['Space_Grotesk'] font-normal text-[13px] text-[#D4A84B]">
            Representante Center Enamel / CECTank
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-['Space_Grotesk'] font-medium text-sm uppercase tracking-[0.06em] transition-colors duration-300 relative pb-2"
              style={{
                color:
                  activeSection === link.href.slice(1)
                    ? '#D4A84B'
                    : 'rgba(245,245,240,0.8)',
                borderBottom:
                  activeSection === link.href.slice(1)
                    ? '2px solid #D4A84B'
                    : '2px solid transparent',
              }}
              onMouseEnter={(e) => {
                if (activeSection !== link.href.slice(1)) {
                  e.currentTarget.style.color = '#D4A84B'
                }
              }}
              onMouseLeave={(e) => {
                if (activeSection !== link.href.slice(1)) {
                  e.currentTarget.style.color = 'rgba(245,245,240,0.8)'
                }
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={(e) => handleNavClick(e, '#contacto')}
            className="font-['Space_Grotesk'] font-semibold text-sm bg-[#D4A84B] text-[#0A1628] px-7 py-3 rounded transition-colors duration-300 hover:bg-[#C49A3F]"
          >
            Cotizar Ahora
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden text-[#F5F5F0]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 top-20 z-40 flex flex-col items-center justify-center gap-8"
          style={{ backgroundColor: 'rgba(10, 22, 40, 0.98)' }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-['Space_Grotesk'] font-medium text-2xl uppercase tracking-[0.06em] text-[#F5F5F0] hover:text-[#D4A84B] transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={(e) => handleNavClick(e, '#contacto')}
            className="font-['Space_Grotesk'] font-semibold text-lg bg-[#D4A84B] text-[#0A1628] px-10 py-4 rounded mt-4"
          >
            Cotizar Ahora
          </a>
        </div>
      )}
    </nav>
  )
}
