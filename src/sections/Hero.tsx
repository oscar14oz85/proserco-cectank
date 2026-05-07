import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import * as THREE from 'three'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const canvasContainerRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLParagraphElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const metricsRef = useRef<HTMLDivElement>(null)

  // Three.js dot tank effect
  useEffect(() => {
    const container = canvasContainerRef.current
    if (!container) return

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x050505, 0.002)

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.z = 150

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.0
    renderer.outputColorSpace = THREE.SRGBColorSpace

    renderer.domElement.style.position = 'absolute'
    renderer.domElement.style.top = '0'
    renderer.domElement.style.left = '0'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.zIndex = '0'
    container.appendChild(renderer.domElement)

    // Deconstructed Cylinder
    const isMobile = window.innerWidth < 768
    const radialSegments = isMobile ? 24 : 32
    const heightSegments = isMobile ? 16 : 20
    const cylinderGeo = new THREE.CylinderGeometry(
      30,
      30,
      80,
      radialSegments,
      heightSegments,
      true
    )

    const cylinderPositions = cylinderGeo.attributes.position
    const dotCount = cylinderPositions.count

    const positions = new Float32Array(dotCount * 3)
    const originalPositions = new Float32Array(dotCount * 3)
    const randomOffsets = new Float32Array(dotCount * 3)
    const speeds = new Float32Array(dotCount)

    for (let i = 0; i < dotCount; i++) {
      const x = cylinderPositions.getX(i)
      const y = cylinderPositions.getY(i)
      const z = cylinderPositions.getZ(i)
      const idx = i * 3

      positions[idx] = x + (Math.random() - 0.5) * 2
      positions[idx + 1] = y + (Math.random() - 0.5) * 2
      positions[idx + 2] = z + (Math.random() - 0.5) * 2

      originalPositions[idx] = x
      originalPositions[idx + 1] = y
      originalPositions[idx + 2] = z

      randomOffsets[idx] = (Math.random() - 0.5) * 3
      randomOffsets[idx + 1] = (Math.random() - 0.5) * 3
      randomOffsets[idx + 2] = (Math.random() - 0.5) * 3

      speeds[i] = 0.5 + Math.random() * 1.5
    }

    const dotGeo = new THREE.BufferGeometry()
    dotGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const dotMat = new THREE.PointsMaterial({
      color: 0xd4a84b,
      size: 0.8,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    })

    const dots = new THREE.Points(dotGeo, dotMat)
    scene.add(dots)

    let time = 0
    let mouseX = 0
    let mouseY = 0

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1
      mouseY = (e.clientY / window.innerHeight) * 2 - 1
    }
    document.addEventListener('mousemove', onMouseMove)

    let animationId: number

    const animate = () => {
      animationId = requestAnimationFrame(animate)
      time += 0.005

      const pos = dotGeo.attributes.position.array as Float32Array

      for (let i = 0; i < dotCount; i++) {
        const idx = i * 3
        pos[idx + 1] =
          originalPositions[idx + 1] +
          Math.sin(time * speeds[i] + randomOffsets[idx]) * 0.5
        pos[idx] =
          originalPositions[idx] +
          Math.sin(time * speeds[i] * 0.5 + randomOffsets[idx + 1]) * 0.1
        pos[idx + 2] =
          originalPositions[idx + 2] +
          Math.cos(time * speeds[i] * 0.5 + randomOffsets[idx + 2]) * 0.1
      }

      dotGeo.attributes.position.needsUpdate = true
      dots.rotation.y = time * 0.5
      dots.rotation.x += (mouseY * 0.1 - dots.rotation.x) * 0.05
      dots.rotation.z += (mouseX * 0.05 - dots.rotation.z) * 0.05

      renderer.render(scene, camera)
    }
    animate()

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animationId)
      document.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      dotGeo.dispose()
      dotMat.dispose()
      cylinderGeo.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  // GSAP entrance animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
        },
      })

      tl.to(labelRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out',
      })
        .to(
          titleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power3.out',
          },
          '-=0.6'
        )
        .to(
          subtitleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
          },
          '-=0.7'
        )
        .to(
          ctaRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.5'
        )
        .to(
          metricsRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.4'
        )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: '#0A1628' }}
    >
      {/* Three.js canvas container */}
      <div
        ref={canvasContainerRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
        }}
      />

      {/* Content overlay */}
      <div
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-[900px] mx-auto"
        style={{ marginTop: '80px' }}
      >
        <p
          ref={labelRef}
          className="font-['Space_Grotesk'] font-medium text-[13px] uppercase tracking-[0.12em] text-[#D4A84B] mb-6 opacity-0 translate-y-6"
        >
          TECNOLOG&Iacute;A CENTER ENAMEL / CECTANK
        </p>

        <h1
          ref={titleRef}
          className="font-['Space_Grotesk'] font-bold text-[#F5F5F0] leading-[0.95] opacity-0 translate-y-10"
          style={{
            fontSize: 'clamp(36px, 6vw, 72px)',
            textShadow: '0 2px 40px rgba(0,0,0,0.4)',
          }}
        >
          Tanques de Acero Vitrificado Empernado para Almacenamiento Industrial de Gran
          Capacidad
        </h1>

        <p
          ref={subtitleRef}
          className="font-['Inter'] font-normal text-[#F5F5F0]/85 mt-6 max-w-[680px] opacity-0 translate-y-8"
          style={{ fontSize: 'clamp(16px, 1.5vw, 20px)' }}
        >
          Soluciones modulares de alta resistencia a la corrosi&oacute;n para agua potable,
          aguas residuales, qu&iacute;micos, biodigestores y proyectos industriales.
        </p>

        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center gap-4 mt-12 opacity-0 translate-y-8"
        >
          <a
            href="#contacto"
            onClick={(e) => handleNavClick(e, '#contacto')}
            className="font-['Space_Grotesk'] font-semibold text-base bg-[#D4A84B] text-[#0A1628] px-10 py-4 rounded transition-all duration-300 hover:bg-[#C49A3F] hover:scale-[1.03]"
          >
            Solicitar Cotizaci&oacute;n
          </a>
          <a
            href="#aplicaciones"
            onClick={(e) => handleNavClick(e, '#aplicaciones')}
            className="font-['Space_Grotesk'] font-semibold text-base border-[1.5px] border-[#F5F5F0]/40 text-[#F5F5F0] px-10 py-4 rounded transition-all duration-300 hover:border-[#D4A84B] hover:text-[#D4A84B]"
          >
            Ver Aplicaciones
          </a>
        </div>
      </div>

      {/* Metrics row */}
      <div
        ref={metricsRef}
        className="relative z-10 flex flex-row items-center justify-center gap-8 sm:gap-20 mt-auto mb-12 opacity-0 translate-y-6"
      >
        {[
          { value: '1000+', label: 'Proyectos Globales' },
          { value: '30+', label: 'Años de Experiencia' },
          { value: '80+', label: 'Países' },
        ].map((m) => (
          <div key={m.label} className="text-center">
            <div className="font-['Space_Grotesk'] font-bold text-[#D4A84B] text-2xl sm:text-[40px]">
              {m.value}
            </div>
            <div className="font-['Inter'] font-normal text-[#F5F5F0]/70 text-xs sm:text-sm uppercase">
              {m.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
