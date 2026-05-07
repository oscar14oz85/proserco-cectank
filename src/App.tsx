import { useEffect } from 'react'
import Lenis from 'lenis'
import Navigation from './sections/Navigation'
import Hero from './sections/Hero'
import Soluciones from './sections/Soluciones'
import Aplicaciones from './sections/Aplicaciones'
import Ventajas from './sections/Ventajas'
import Proceso from './sections/Proceso'
import FAQ from './sections/FAQ'
import Contacto from './sections/Contacto'
import Footer from './sections/Footer'

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div>
      <Navigation />
      <Hero />
      <Soluciones />
      <Aplicaciones />
      <Ventajas />
      <Proceso />
      <FAQ />
      <Contacto />
      <Footer />
    </div>
  )
}
