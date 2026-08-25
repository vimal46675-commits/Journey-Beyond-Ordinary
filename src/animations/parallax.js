import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const createParallaxTween = (target, { speed = 0.2, direction = 'y', start = 'top bottom', end = 'bottom top', scrub = true } = {}) => {
  if (!target) return null

  const property = direction === 'x' ? 'xPercent' : 'yPercent'
  const startValue = direction === 'x' ? -18 * speed : -22 * speed
  const endValue = direction === 'x' ? 22 * speed : 22 * speed

  return gsap.fromTo(
    target,
    { [property]: startValue },
    {
      [property]: endValue,
      ease: 'none',
      scrollTrigger: {
        trigger: target,
        start,
        end,
        scrub,
      },
    },
  )
}

export const fadeInUp = (target, { delay = 0, duration = 1.1, y = 32 } = {}) => {
  if (!target) return null

  return gsap.fromTo(
    target,
    { autoAlpha: 0, y },
    { autoAlpha: 1, y: 0, duration, ease: 'power3.out', delay },
  )
}
