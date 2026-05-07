import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Plus, Minus } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const faqs = [
  {
    q: '\u00bfQu\u00e9 es el acero vitrificado?',
    a: 'Es una tecnolog\u00eda que combina acero estructural con un recubrimiento vitrificado de alta resistencia, dise\u00f1ado para mejorar la durabilidad del tanque y protegerlo frente a la corrosi\u00f3n.',
  },
  {
    q: '\u00bfLos tanques pueden desmontarse?',
    a: 'S\u00ed. Al ser tanques empernados y modulares, pueden montarse en sitio y, seg\u00fan las condiciones del proyecto, desmontarse o reubicarse.',
  },
  {
    q: '\u00bfSirven para agua potable?',
    a: 'S\u00ed. La tecnolog\u00eda puede aplicarse a sistemas de almacenamiento de agua potable, siempre considerando las certificaciones y especificaciones requeridas para cada proyecto.',
  },
  {
    q: '\u00bfPueden usarse para aguas residuales?',
    a: 'S\u00ed. Son una soluci\u00f3n adecuada para plantas de tratamiento, efluentes industriales y sistemas ambientales que requieren resistencia a la corrosi\u00f3n.',
  },
  {
    q: '\u00bfTambi\u00e9n sirven para qu\u00edmicos?',
    a: 'Pueden utilizarse en aplicaciones qu\u00edmicas, dependiendo del tipo de sustancia, concentraci\u00f3n y condiciones operativas. Cada caso debe evaluarse t\u00e9cnicamente.',
  },
  {
    q: '\u00bfIncluyen c\u00fapulas o domos?',
    a: 'S\u00ed. La l\u00ednea contempla soluciones complementarias de c\u00fapulas y domos para sistemas de almacenamiento industrial.',
  },
  {
    q: '\u00bfC\u00f3mo se define la capacidad del tanque?',
    a: 'La capacidad se define seg\u00fan el volumen requerido, el tipo de l\u00edquido, el espacio disponible, las condiciones del sitio y los objetivos del proyecto.',
  },
  {
    q: '\u00bfGrupo Proserco realiza la cotizaci\u00f3n?',
    a: 'Grupo Proserco EAS act\u00faa como representante y punto de contacto para consultas t\u00e9cnicas y comerciales relacionadas con la l\u00ednea Center Enamel / CECTank.',
  },
]

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null)
  const accordionRef = useRef<HTMLDivElement>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = accordionRef.current?.querySelectorAll('.faq-item')
      if (items) {
        gsap.from(items, {
          y: 30,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: accordionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i)
  }

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="bg-[#F5F5F0] py-20 lg:py-[120px]"
    >
      <div className="max-w-[800px] mx-auto px-6 lg:px-10">
        <div className="text-center">
          <p className="font-['Space_Grotesk'] font-medium text-[13px] uppercase tracking-[0.08em] text-[#6B7B8D]">
            FAQ
          </p>
          <h2
            className="font-['Space_Grotesk'] font-semibold text-[#0A1628] mt-4"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.0 }}
          >
            Preguntas Frecuentes
          </h2>
        </div>

        <div ref={accordionRef} className="mt-14">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={i}
                className="faq-item bg-white border rounded-lg mb-3 transition-colors duration-200 overflow-hidden"
                style={{
                  borderColor: isOpen ? '#D4A84B' : '#E0E0E0',
                }}
              >
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between px-6 lg:px-8 py-5 text-left"
                >
                  <span className="font-['Space_Grotesk'] font-medium text-[17px] text-[#0A1628] pr-4">
                    {faq.q}
                  </span>
                  {isOpen ? (
                    <Minus size={20} className="text-[#D4A84B] shrink-0" />
                  ) : (
                    <Plus size={20} className="text-[#6B7B8D] shrink-0" />
                  )}
                </button>
                <div
                  className="px-6 lg:px-8 overflow-hidden transition-all duration-300 ease-in-out"
                  style={{
                    maxHeight: isOpen ? '300px' : '0',
                    paddingBottom: isOpen ? '24px' : '0',
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <p className="font-['Inter'] font-normal text-base text-[#4A4A4A] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
