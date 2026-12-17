"use client"

import { useEffect, useEffectEvent, useRef } from 'react'
import { createShow } from './celebrationShows.mjs'

// A hidden tab stops drawing. Capping the step resumes the show where it was,
// instead of skipping to the end.
const MAX_STEP_SECONDS = 0.05

/** Plays one of the shows in celebrationShows.mjs over the page, then calls
    `onDone`. Decorative: it ignores the pointer and screen readers. */
const CelebrationCanvas = ({ show, onDone }) => {
  const canvasRef = useRef(null)
  const finish = useEffectEvent(onDone)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    const width = window.innerWidth
    const height = window.innerHeight
    const density = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = width * density
    canvas.height = height * density
    context.scale(density, density)

    const { duration, draw } = createShow(show, width, height)
    let elapsed = 0
    let previous = performance.now()
    let frame

    const step = (now) => {
      elapsed += Math.min((now - previous) / 1000, MAX_STEP_SECONDS)
      previous = now
      context.clearRect(0, 0, width, height)

      if (elapsed >= duration) {
        finish()
        return
      }

      draw(context, elapsed)
      frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [show])

  return (
    <canvas
      ref={canvasRef}
      className='pointer-events-none fixed inset-0 z-50 size-full'
      aria-hidden='true'
    />
  )
}

export default CelebrationCanvas
