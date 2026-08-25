import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowDown, Compass, Sparkles } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import LoadingScreen from './components/LoadingScreen'
import ParallaxLayer from './components/ParallaxLayer'
import Section from './components/Section'
import AnimatedText from './components/AnimatedText'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const navItems = [
  { id: 'home', label: 'HOME' },
  { id: 'mountains', label: 'MOUNTAINS' },
  { id: 'forest', label: 'FOREST' },
  { id: 'ocean', label: 'OCEAN' },
  { id: 'space', label: 'SPACE' },
  { id: 'city', label: 'CITY' },
]

const cards = [
  { id: 'mountains', name: 'Mountains', accent: 'sunrise' },
  { id: 'forest', name: 'Forest', accent: 'moss' },
  { id: 'ocean', name: 'Ocean', accent: 'marine' },
  { id: 'space', name: 'Space', accent: 'cosmic' },
  { id: 'city', name: 'Future', accent: 'neon' },
]

function App() {
  const [loading, setLoading] = useState(true)
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [pointer, setPointer] = useState({ x: 0, y: 0 })
  const appRef = useRef(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) {
      setLoading(false)
      return
    }

    const timer = window.setTimeout(() => setLoading(false), 1200)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!appRef.current) return undefined

    const sections = gsap.utils.toArray('section[id], footer[id]')

    const tracker = ScrollTrigger.create({
      trigger: appRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const viewportCenter = self.scroll() + window.innerHeight * 0.45
        let current = 'home'

        sections.forEach((section) => {
          if (section.offsetTop <= viewportCenter) {
            current = section.id
          }
        })

        setActiveSection(current)
      },
    })

    return () => tracker.kill()
  }, [])

  const scrollToId = (event, id) => {
    event.preventDefault()
    const target = document.getElementById(id)
    if (!target) return

    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMenuOpen(false)
  }

  const handlePointerMove = (event) => {
    if (!appRef.current) return

    const rect = appRef.current.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 28
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 22

    setPointer({ x, y })
  }

  const heroParticles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        id: index,
        left: `${(index * 11 + 7) % 100}%`,
        top: `${(index * 17 + 12) % 100}%`,
        size: `${6 + (index % 4) * 5}px`,
      })),
    [],
  )

  return (
    <div
      className="page-shell"
      ref={appRef}
      onMouseMove={handlePointerMove}
      style={{
        '--pointer-x': `${pointer.x}px`,
        '--pointer-y': `${pointer.y}px`,
      }}
    >
      {loading ? <LoadingScreen onComplete={() => setLoading(false)} /> : null}

      <Navbar
        navItems={navItems}
        activeSection={activeSection}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        onNavigate={scrollToId}
      />

      <main className="journey-app">
        <section id="home" className="hero-section">
          <div className="hero-backdrop" aria-hidden="true">
            <ParallaxLayer speed={0.1} className="sky-layer" />
            <ParallaxLayer speed={0.25} className="cloud-layer" />
            <ParallaxLayer speed={0.4} className="mountain-layer far" />
            <ParallaxLayer speed={0.6} className="mountain-layer mid" />
            <ParallaxLayer speed={0.9} className="forest-layer" />
            {heroParticles.map((particle) => (
              <span
                key={particle.id}
                className="hero-particle"
                style={{
                  left: particle.left,
                  top: particle.top,
                  width: particle.size,
                  height: particle.size,
                }}
              />
            ))}
          </div>

          <div className="hero-content">
            <AnimatedText tag="p" className="eyebrow" delay={0.2}>
              EXPLORE • DISCOVER • TRANSCEND
            </AnimatedText>
            <AnimatedText tag="h1" className="hero-title" delay={0.45}>
              JOURNEY BEYOND THE ORDINARY
            </AnimatedText>
            <AnimatedText tag="p" className="hero-subtitle" delay={0.7}>
              Scroll to explore worlds shaped by motion.
            </AnimatedText>
            <div className="hero-cta">
              <button type="button" className="primary-button" onClick={(event) => scrollToId(event, 'mountains')}>
                Begin the journey
              </button>
            </div>
          </div>

          <a href="#mountains" className="scroll-indicator" onClick={(event) => scrollToId(event, 'mountains')}>
            <span>Scroll</span>
            <ArrowDown size={16} />
          </a>
        </section>

        <Section
          id="mountains"
          className="mountain-scene scene"
          eyebrow="EARTH • SKY • ELEVATION"
          heading="WHERE THE EARTH TOUCHES THE SKY"
          text="Across alpine silence, the horizon breaks into motion — clouds drift, peaks rise, and the world opens with a breath of cold light."
        >
          <div className="scene-layers mountain-layers" aria-hidden="true">
            <ParallaxLayer speed={0.05} className="sky-back" />
            <ParallaxLayer speed={0.2} className="clouds" />
            <ParallaxLayer speed={0.35} className="distant-range" />
            <ParallaxLayer speed={0.55} className="near-range" />
            <ParallaxLayer speed={0.8} className="pine-line" />
            <ParallaxLayer speed={1} className="rock-shelf" />
          </div>
        </Section>

        <Section
          id="forest"
          className="forest-scene scene"
          eyebrow="WHISPERS • MIST • MAGIC"
          heading="ENTER THE UNKNOWN"
          text="The trail bends beneath a canopy of light, where fog breathes between the trees and each step feels like stepping deeper into a myth."
        >
          <div className="scene-layers forest-layers" aria-hidden="true">
            <ParallaxLayer speed={0.15} className="forest-far" />
            <ParallaxLayer speed={0.25} className="forest-fog" />
            <ParallaxLayer speed={0.5} className="forest-mid" />
            <ParallaxLayer speed={0.8} className="forest-near" />
            <ParallaxLayer speed={1.2} className="forest-leaves" />
          </div>
        </Section>

        <Section
          id="ocean"
          className="ocean-scene scene"
          eyebrow="DEPTH • DRIFT • WONDER"
          heading="BELOW THE SURFACE"
          text="The world softens into blue pressure and liquid light, where fish move like thoughts and the descent feels endless."
        >
          <div className="scene-layers ocean-layers" aria-hidden="true">
            <ParallaxLayer speed={0.1} className="ocean-bg" />
            <ParallaxLayer speed={0.25} className="ocean-fish distant" />
            <ParallaxLayer speed={0.5} className="ocean-fish mid" />
            <ParallaxLayer speed={0.75} className="ocean-plants" />
            <ParallaxLayer speed={1} className="ocean-foreground" />
          </div>
        </Section>

        <Section
          id="space"
          className="space-scene scene"
          eyebrow="STARS • SILENCE • HORIZONS"
          heading="BEYOND THE HORIZON"
          text="There is no line between dream and distance here, only a slow orbit of wonder, gravity, and light."
        >
          <div className="scene-layers space-layers" aria-hidden="true">
            <ParallaxLayer speed={0.05} className="space-stars" />
            <ParallaxLayer speed={0.15} className="space-nebula" />
            <ParallaxLayer speed={0.35} className="space-planets small" />
            <ParallaxLayer speed={0.5} className="space-planet" />
            <ParallaxLayer speed={0.8} className="space-asteroids" />
            <ParallaxLayer speed={1} className="space-ship" />
          </div>
        </Section>

        <Section
          id="city"
          className="city-scene scene"
          eyebrow="LIGHT • SIGNAL • FUTURE"
          heading="THE FUTURE IS ALREADY MOVING"
          text="Neon surfaces gleam with possibility while the city hums beneath the night like a machine built from memory and motion."
        >
          <div className="scene-layers city-layers" aria-hidden="true">
            <ParallaxLayer speed={0.15} className="city-bg" />
            <ParallaxLayer speed={0.4} className="city-mid" />
            <ParallaxLayer speed={0.75} className="city-front" />
            <ParallaxLayer speed={1} className="city-vehicles" />
          </div>
        </Section>

        <section id="final" className="final-scene">
          <div className="final-glow" aria-hidden="true" />
          <div className="final-card-wrap">
            <AnimatedText tag="p" className="eyebrow" delay={0.2}>
              NEXT DESTINATION
            </AnimatedText>
            <AnimatedText tag="h2" className="final-heading" delay={0.35}>
              WHERE WILL YOU GO NEXT?
            </AnimatedText>
            <div className="choice-grid">
              {cards.map((card, index) => (
                <div
                  key={card.id}
                  className={`destination-card ${card.accent}`}
                  style={{ animationDelay: `${index * 0.12}s` }}
                >
                  <div className="card-glass" />
                  <Compass size={20} />
                  <span>{card.name}</span>
                </div>
              ))}
            </div>
            <button type="button" className="explore-button" onClick={(event) => scrollToId(event, 'home')}>
              <Sparkles size={16} />
              EXPLORE AGAIN
            </button>
          </div>
        </section>

        <footer id="footer" className="site-footer">
          <p>JOURNEY</p>
          <span>Designed for motion, memory, and discovery.</span>
        </footer>
      </main>
    </div>
  )
}

export default App
