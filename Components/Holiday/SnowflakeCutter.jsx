"use client"

import { useState } from 'react'

const RADIUS = 92
const BACKDROP = '#002a5c'

// Where each of the twelve wedges lands when the sheet unfolds.
const folds = Array.from({ length: 12 }, (_, index) =>
  `rotate(${Math.floor(index / 2) * 60})${index % 2 ? ' scale(1 -1)' : ''}`,
)

// Seeded, so the server and the browser cut the same first snowflake.
const makeRandom = (seed) => {
  let state = seed * 0x9e3779b1

  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const round = (value) => value.toFixed(1)

const polar = (radius, degrees) => {
  const angle = (degrees * Math.PI) / 180
  return `${round(radius * Math.cos(angle))} ${round(radius * Math.sin(angle))}`
}

/**
 * Cuts one folded wedge (30 degrees of the sheet); the component unfolds it
 * into twelve. `along` and `across` are snips into the wedge's two folds. Each
 * stays within its own half of the wedge, so the paper never falls apart.
 */
const cutWedge = (seed) => {
  const random = makeRandom(seed)
  const between = (min, max) => min + random() * (max - min)

  const rim = [0, 7, 15, 23, 30].map((degrees, index) =>
    polar(index % 2 ? between(62, 80) : between(80, RADIUS), degrees),
  )

  const snips = (start) =>
    [0, 1, 2].map((slot) => {
      const center = start + slot * 20
      const half = between(4, 8)
      const depth = center * between(0.12, 0.22)
      const lean = between(-5, 5)
      const [from, to, tip] = [center - half, center + half, center + lean].map(round)

      return random() < 0.4
        ? `M${from} 0Q${tip} ${round(depth * 2)} ${to} 0z`
        : `M${from} 0L${tip} ${round(depth)} ${to} 0z`
    }).join('')

  return { paper: `M0 0L${rim.join('L')}z`, along: snips(16), across: snips(24) }
}

/** An extra card for the artwork page, where the visitor is the artist. */
const SnowflakeCutter = () => {
  const [seed, setSeed] = useState(1)
  const { paper, along, across } = cutWedge(seed)

  return (
    <figure className='flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm'>
      <div className='relative aspect-4/3 w-full bg-brand-dark'>
        <svg viewBox='-100 -100 200 200' className='absolute inset-0 size-full p-4' role='img' aria-label='A paper snowflake'>
          {/* All the paper first, so no wedge's edge shows through a hole. */}
          {folds.map((transform) => (
            <path key={transform} transform={transform} d={paper} fill='#f5f9ff' stroke='#f5f9ff' strokeWidth='0.6' />
          ))}
          {folds.map((transform) => (
            <g key={transform} transform={transform} fill={BACKDROP}>
              <path d={along} />
              <path d={across} transform='rotate(30) scale(1 -1)' />
            </g>
          ))}
        </svg>
      </div>
      <figcaption className='flex flex-1 flex-col items-start p-5'>
        <h2 className='text-base font-semibold text-brand'>Artist: You</h2>
        <p className='mt-2 text-sm leading-6 text-slate-600'>
          Fold, snip, unfold. Every paper snowflake comes out different.
        </p>
        <button
          type='button'
          onClick={() => setSeed((current) => current + 1)}
          className='mt-4 cursor-pointer rounded-lg border border-brand/25 bg-white px-4 py-2 text-sm font-semibold text-brand transition-colors hover:border-brand hover:bg-brand-soft'
        >
          Cut another snowflake
        </button>
      </figcaption>
    </figure>
  )
}

export default SnowflakeCutter
