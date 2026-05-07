import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Droplets, Waves, FlaskConical, Leaf, Sprout, Factory } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const applications = [
  {
    icon: Droplets,
    title: 'Agua Potable',
    desc: 'Almacenamiento seguro para sistemas de agua potable y proyectos municipales.',
  },
  {
    icon: Waves,
    title: 'Aguas Residuales',
    desc: 'Tanques para efluentes industriales, plantas de tratamiento y sistemas ambientales.',
  },
  {
    icon: FlaskConical,
    title: 'Qu\u00edmicos',
    desc: 'Soluciones para l\u00edquidos industriales que requieren resistencia y seguridad.',
  },
  {
    icon: Leaf,
    title: 'Biodigestores',
    desc: 'Aplicaciones para digesti\u00f3n anaer\u00f3bica, biog\u00e1s y tratamiento org\u00e1nico.',
  },
  {
    icon: Sprout,
    title: 'Agroindustria',
    desc: 'Almacenamiento para procesos productivos, riego, efluentes y soluciones rurales.',
  },
  {
    icon: Factory,
    title: 'Industria Pesada',
    desc: 'Alternativa para miner\u00eda, energ\u00eda, petroqu\u00edmica, metalurgia y grandes operaciones.',
  },
]

export default function Aplicaciones() {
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

      const cards = cardsRef.current?.querySelectorAll('.app-card')
      if (cards) {
        gsap.from(cards, {
          y: 50,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="aplicaciones"
      ref={sectionRef}
      className="bg-[#0A1628] py-20 lg:py-[120px]"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div ref={headingRef}>
          <p className="font-['Space_Grotesk'] font-medium text-[13px] uppercase tracking-[0.08em] text-[#D4A84B]">
            APLICACIONES
          </p>
          <h2
            className="font-['Space_Grotesk'] font-semibold text-[#F5F5F0] max-w-[700px] mt-4"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.0 }}
          >
            Soluciones para M&uacute;ltiples Sectores y Necesidades
          </h2>
          <p className="font-['Inter'] font-normal text-lg text-[#F5F5F0]/80 max-w-[640px] mt-5 leading-relaxed">
            Una soluci&oacute;n vers&aacute;til para proyectos de agua, industria, ambiente,
            energ&iacute;a y almacenamiento t&eacute;cnico especializado.
          </p>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16"
        >
          {applications.map((a) => (
            <div
              key={a.title}
              className="app-card bg-[rgba(30,58,95,0.4)] border border-[rgba(212,168,75,0.2)] rounded-lg p-9 transition-all duration-300 hover:bg-[rgba(30,58,95,0.6)] hover:border-[rgba(212,168,75,0.5)]"
            >
              <a.icon size={44} strokeWidth={1.5} className="text-[#D4A84B]" />
              <h3 className="font-['Space_Grotesk'] font-semibold text-xl text-[#F5F5F0] mt-4">
                {a.title}
              </h3>
              <p className="font-['Inter'] font-normal text-[15px] text-[#F5F5F0]/70 mt-2.5 leading-relaxed">
                {a.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
