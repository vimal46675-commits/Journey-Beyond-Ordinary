import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const setupSectionReveal = (selector = '.reveal-block') => {
  const elements = gsap.utils.toArray(selector)

  elements.forEach((element) => {
    gsap.fromTo(
      element,
      { autoAlpha: 0, y: 40 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 78%',
          once: true,
        },
      },
    )
  })
}

export const setupFloatingParticles = (selector, speed = 1) => {
  const particles = gsap.utils.toArray(selector)

  particles.forEach((particle, index) => {
    gsap.to(particle, {
      y: -24 * (index % 3 + 1) * speed,
      x: (index % 2 === 0 ? 1 : -1) * 12 * speed,
      rotation: index % 2 === 0 ? 12 : -12,
      duration: 5 + index * 0.7,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: index * 0.3,
    })
  })
}
