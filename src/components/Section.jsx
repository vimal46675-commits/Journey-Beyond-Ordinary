import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

function Section({ id, className = '', children, eyebrow, heading, text }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return undefined

    const tween = gsap.fromTo(
      ref.current.querySelector('.section-copy'),
      { autoAlpha: 0, y: 32 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 72%',
          once: true,
        },
      },
    )

    return () => tween.kill()
  }, [])

  return (
    <section id={id} ref={ref} className={`story-section ${className}`.trim()}>
      <div className="section-copy">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        {heading ? <h2>{heading}</h2> : null}
        {text ? <p className="lede">{text}</p> : null}
      </div>
      {children}
    </section>
  )
}

export default Section
