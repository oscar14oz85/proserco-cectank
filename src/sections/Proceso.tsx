import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    num: '1',
    title: 'Relevamiento del Proyecto',
    desc: 'Se analiza el tipo de l\u00edquido, volumen requerido, ubicaci\u00f3n, condiciones del sitio y objetivo del almacenamiento.',
  },
  {
    num: '2',
    title: 'Definici\u00f3n de la Soluci\u00f3n',
    desc: 'Se eval\u00faa el tipo de tanque, capacidad, recubrimiento, cubierta, accesorios y requerimientos t\u00e9cnicos.',
  },
  {
    num: '3',
    title: 'Propuesta T\u00e9cnica y Comercial',
    desc: 'Se prepara una soluci\u00f3n ajustada al proyecto, considerando ingenier\u00eda, aplicaci\u00f3n y alcance requerido.',
  },
  {
    num: '4',
    title: 'Coordinaci\u00f3n e Implementaci\u00f3n',
    desc: 'Grupo Proserco acompa\u00f1a la gesti\u00f3n comercial y t\u00e9cnica para avanzar hacia la ejecuci\u00f3n del proyecto.',
  },
]

export default function Proceso() {
  const sectionRef = useRef<HTMLElement>(null)
  const stepsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const stepEls = stepsRef.current?.querySelectorAll('.step-item')
      if (stepEls) {
        gsap.from(stepEls, {
          x: -30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: stepsRef.current,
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
      id="proceso"
      ref={sectionRef}
      className="bg-[#1E3A5F] py-20 lg:py-[120px]"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <p className="font-['Space_Grotesk'] font-medium text-[13px] uppercase tracking-[0.08em] text-[#D4A84B]">
          PROCESO
        </p>
        <h2
          className="font-['Space_Grotesk'] font-semibold text-[#F5F5F0] mt-4"
          style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.0 }}
        >
          &iquest;C&oacute;mo Iniciar Una Consulta T&eacute;cnica?
        </h2>

        <div ref={stepsRef} className="relative mt-16">
          {/* Connector line - desktop only */}
          <div
            className="hidden lg:block absolute top-7 left-[calc(12.5%+28px)] right-[calc(12.5%+28px)] h-0.5 bg-[#D4A84B]/30"
            style={{ zIndex: 0 }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8 relative z-10">
            {steps.map((s) => (
              <div key={s.num} className="step-item flex flex-col items-center lg:items-start text-center lg:text-left">
                <div className="w-14 h-14 rounded-full border-2 border-[#D4A84B] flex items-center justify-center">
                  <span className="font-['Space_Grotesk'] font-bold text-[22px] text-[#D4A84B]">
                    {s.num}
                  </span>
                </div>
                <h3 className="font-['Space_Grotesk'] font-semibold text-[22px] text-[#F5F5F0] mt-6">
                  {s.title}
                </h3>
                <p className="font-['Inter'] font-normal text-base text-[#F5F5F0]/80 mt-3 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
