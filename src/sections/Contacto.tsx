import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Contacto() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(contentRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="contacto"
      ref={sectionRef}
      className="bg-[#0A1628] py-24 lg:py-[140px]"
    >
      <div ref={contentRef} className="max-w-[800px] mx-auto px-6 lg:px-10 text-center">
        <h2
          className="font-['Space_Grotesk'] font-semibold text-[#F5F5F0] leading-[1.05]"
          style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}
        >
          &iquest;Necesita Una Soluci&oacute;n de Almacenamiento Industrial Para Su
          Proyecto?
        </h2>

        <p className="font-['Inter'] font-normal text-lg text-[#F5F5F0]/80 mt-6 max-w-[640px] mx-auto leading-relaxed">
          Consulte con Grupo Proserco EAS y reciba orientaci&oacute;n sobre tanques de
          acero vitrificado empernado, c&uacute;pulas y soluciones Center Enamel / CECTank
          para aplicaciones industriales, ambientales y municipales.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <a
            href="#"
            className="font-['Space_Grotesk'] font-semibold text-base bg-[#D4A84B] text-[#0A1628] px-10 py-4 rounded transition-colors duration-300 hover:bg-[#C49A3F]"
          >
            Solicitar Cotizaci&oacute;n
          </a>
          <a
            href="#"
            className="font-['Space_Grotesk'] font-semibold text-base border-[1.5px] border-[#F5F5F0]/40 text-[#F5F5F0] px-10 py-4 rounded transition-all duration-300 hover:border-[#25D366] hover:text-[#25D366]"
          >
            Contactar por WhatsApp
          </a>
        </div>

        <p className="font-['Inter'] font-normal text-sm text-[#F5F5F0]/50 mt-8">
          Ideal para proyectos de agua potable, aguas residuales, qu&iacute;micos,
          biodigestores e infraestructura industrial de gran capacidad.
        </p>
      </div>
    </section>
  )
}
