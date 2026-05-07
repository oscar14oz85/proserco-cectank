import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CheckCircle } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const rows = [
  { feat: 'Resistencia a la corrosi\u00f3n', us: 'Alta \u2014 recubrimiento vitrificado', them: 'Variable' },
  { feat: 'Montaje', us: 'Modular en sitio', them: 'M\u00e1s r\u00edgido o complejo' },
  { feat: 'Transporte', us: 'Componentes por partes', them: 'Mayor dificultad log\u00edstica' },
  { feat: 'Desmontaje', us: 'Posible y reutilizable', them: 'Limitado o no viable' },
  { feat: 'Mantenimiento', us: 'Reducido a largo plazo', them: 'Puede ser mayor' },
  { feat: 'Escalabilidad', us: 'Alta \u2014 se adapta al proyecto', them: 'Limitada seg\u00fan obra' },
  { feat: 'Aplicaciones', us: 'Agua, efluentes, qu\u00edmicos, biodigestores', them: 'Depende del material' },
]

export default function Ventajas() {
  const sectionRef = useRef<HTMLElement>(null)
  const tableRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(tableRef.current, {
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
      id="ventajas"
      ref={sectionRef}
      className="bg-white py-20 lg:py-[120px]"
    >
      <div className="max-w-[1080px] mx-auto px-6 lg:px-10">
        <div className="text-center">
          <p className="font-['Space_Grotesk'] font-medium text-[13px] uppercase tracking-[0.08em] text-[#6B7B8D]">
            VENTAJAS
          </p>
          <h2
            className="font-['Space_Grotesk'] font-semibold text-[#0A1628] mt-4"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.0 }}
          >
            Ventajas Frente a Soluciones Convencionales
          </h2>
        </div>

        <div ref={tableRef} className="mt-16 overflow-x-auto">
          <table className="w-full border border-[#E0E0E0] rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-[#0A1628]">
                <th className="font-['Space_Grotesk'] font-semibold text-[15px] text-[#F5F5F0] text-left px-6 py-5">
                  Caracter&iacute;stica
                </th>
                <th className="font-['Space_Grotesk'] font-semibold text-[15px] text-[#F5F5F0] text-left px-6 py-5">
                  Tanques de Acero Vitrificado Empernado
                </th>
                <th className="font-['Space_Grotesk'] font-semibold text-[15px] text-[#F5F5F0] text-left px-6 py-5">
                  Soluciones Tradicionales
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr
                  key={r.feat}
                  className={i % 2 === 0 ? 'bg-white' : 'bg-[#F8F8F6]'}
                >
                  <td className="font-['Inter'] font-medium text-base text-[#0A1628] px-6 py-4">
                    {r.feat}
                  </td>
                  <td className="font-['Inter'] font-normal text-base text-[#1E3A5F] px-6 py-4">
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle size={16} className="text-[#D4A84B] shrink-0" />
                      {r.us}
                    </span>
                  </td>
                  <td className="font-['Inter'] font-normal text-base text-[#6B7B8D] px-6 py-4">
                    {r.them}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
