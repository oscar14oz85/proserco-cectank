export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-[#050D18] py-16 pb-8">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
          <div>
            <p className="font-['Space_Grotesk'] font-semibold text-lg text-[#F5F5F0]">
              Grupo Proserco EAS
            </p>
            <p className="font-['Inter'] font-normal text-sm text-[#F5F5F0]/60 mt-1">
              Representante de soluciones Center Enamel / CECTank
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-['Inter'] font-normal text-sm text-[#F5F5F0]/60">
              WhatsApp: +595 XXX XXX XXX
            </p>
            <p className="font-['Inter'] font-normal text-sm text-[#F5F5F0]/60">
              Email: info@grupoproserco.com.py
            </p>
            <p className="font-['Inter'] font-normal text-sm text-[#F5F5F0]/60">
              Paraguay
            </p>
          </div>

          <div className="flex flex-wrap gap-4 lg:gap-6">
            {[
              { label: 'Soluciones', href: '#soluciones' },
              { label: 'Aplicaciones', href: '#aplicaciones' },
              { label: 'C\u00fapulas', href: '#soluciones' },
              { label: 'Cotizar', href: '#contacto' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-['Inter'] font-normal text-sm text-[#F5F5F0]/60 hover:text-[#D4A84B] transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-[#F5F5F0]/10 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-['Inter'] font-normal text-[13px] text-[#F5F5F0]/40">
            &copy; 2025 Grupo Proserco EAS. Todos los derechos reservados.
          </p>
          <p className="font-['Inter'] font-normal text-[13px] text-[#F5F5F0]/40">
            Center Enamel / CECTank
          </p>
        </div>
      </div>
    </footer>
  )
}
