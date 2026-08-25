import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

function AnimatedText({ tag: Tag = 'div', className = '', children, delay = 0 }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return undefined

    const tween = gsap.fromTo(
      ref.current,
      { autoAlpha: 0, y: 28 },
      { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out', delay },
    )

    return () => tween.kill()
  }, [delay])

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}

export default AnimatedText
