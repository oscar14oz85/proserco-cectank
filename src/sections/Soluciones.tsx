import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ShieldCheck, Puzzle, Maximize, Hexagon } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    icon: ShieldCheck,
    title: 'Acero Vitrificado',
    desc: 'Alta resistencia a la corrosi\u00f3n y larga vida \u00fatil en ambientes exigentes.',
  },
  {
    icon: Puzzle,
    title: 'Sistema Empernado',
    desc: 'Montaje modular, transporte eficiente y posibilidad de desmontaje.',
  },
  {
    icon: Maximize,
    title: 'Gran Capacidad',
    desc: 'Soluciones para proyectos de almacenamiento de gran escala.',
  },
  {
    icon: Hexagon,
    title: 'Tanque + C\u00fapula',
    desc: 'Integraci\u00f3n t\u00e9cnica para proteger el contenido y optimizar el sistema.',
  },
]

export default function Soluciones() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      })

      const cards = cardsRef.current?.querySelectorAll('.feature-card')
      if (cards) {
        gsap.from(cards, {
          y: 60,
          opacity: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="soluciones"
      ref={sectionRef}
      className="bg-[#F5F5F0] py-20 lg:py-[120px]"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div ref={headingRef}>
          <p className="font-['Space_Grotesk'] font-medium text-[13px] uppercase tracking-[0.08em] text-[#6B7B8D]">
            SOLUCIONES
          </p>
          <h2 className="font-['Space_Grotesk'] font-semibold text-[#0A1628] max-w-[800px] mt-4"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.0 }}>
            M&aacute;s Que Almacenamiento: Una Soluci&oacute;n Integral de Ingenier&iacute;a
          </h2>
          <p className="font-['Inter'] font-normal text-lg text-[#1A1A1A] max-w-[720px] mt-6 leading-relaxed">
            Los tanques de acero vitrificado empernado Center Enamel / CECTank combinan la
            resistencia estructural del acero con un recubrimiento vitrificado de alta
            durabilidad, ofreciendo una soluci&oacute;n confiable para almacenamiento de
            l&iacute;quidos en entornos industriales, ambientales y municipales.
          </p>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-16"
        >
          {features.map((f) => (
            <div
              key={f.title}
              className="feature-card bg-white border border-[#E0E0E0] rounded-lg p-8 lg:p-10 transition-all duration-300 hover:shadow-[0_8px_32px_rgba(10,22,40,0.08)] hover:border-[#D4A84B]"
            >
              <f.icon size={48} strokeWidth={1.5} className="text-[#D4A84B]" />
              <h3 className="font-['Space_Grotesk'] font-semibold text-[22px] text-[#0A1628] mt-5">
                {f.title}
              </h3>
              <p className="font-['Inter'] font-normal text-base text-[#4A4A4A] mt-3 leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
