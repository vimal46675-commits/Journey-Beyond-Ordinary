import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function ParallaxLayer({
  children,
  speed = 0.2,
  direction = 'y',
  className = '',
  style = {},
  start = 'top bottom',
  end = 'bottom top',
  rotate = 0,
  scale = 1,
  opacity = 1,
}) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return undefined

    const property = direction === 'x' ? 'xPercent' : 'yPercent'
    const value = direction === 'x' ? 22 * speed : 22 * speed

    const tween = gsap.to(ref.current, {
      [property]: value,
      ease: 'none',
      scrollTrigger: {
        trigger: ref.current,
        start,
        end,
        scrub: true,
      },
    })

    return () => {
      tween.kill()
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [direction, end, scale, speed, start])

  return (
    <div
      ref={ref}
      className={`parallax-layer ${className}`.trim()}
      style={{
        ...style,
        transform: `rotate(${rotate}deg) scale(${scale})`,
        opacity,
      }}
    >
      {children}
    </div>
  )
}

export default ParallaxLayer
