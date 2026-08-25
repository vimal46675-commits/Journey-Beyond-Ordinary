import { useEffect, useState } from 'react'

function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const duration = 1400
    const start = performance.now()

    const tick = (time) => {
      const elapsed = time - start
      const nextProgress = Math.min(100, Math.round((elapsed / duration) * 100))
      setProgress(nextProgress)

      if (nextProgress < 100) {
        requestAnimationFrame(tick)
      } else {
        window.setTimeout(onComplete, 350)
      }
    }

    const id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [onComplete])

  return (
    <div className="loading-screen">
      <div className="loading-particles" aria-hidden="true">
        {Array.from({ length: 30 }).map((_, index) => (
          <span key={index} style={{ '--i': index }} />
        ))}
      </div>
      <div className="loading-content">
        <div className="loading-logo">J</div>
        <div className="loading-meta">
          <span>Journey</span>
          <strong>{progress}%</strong>
        </div>
        <div className="loading-bar">
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  )
}

export default LoadingScreen
