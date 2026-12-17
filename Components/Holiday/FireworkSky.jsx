"use client"

import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '@/lib/holiday.mjs'
import { CardButton, HandsOnCard } from './HandsOnCard'

const colors = ['#f87171', '#fde047', '#7dd3fc', '#86efac', '#f9a8d4', '#c4b5fd']
const DUCK_YELLOW = '#fde047'
const DUCK_ORANGE = '#fb923c'

const RISE = 0.5
const LIFE = 1.9
const MAX_IN_FLIGHT = 14
// With reduced motion a firework appears in full bloom and simply stays a while.
const BLOOM = 0.75
const STILL_LIFE = 2.5
// Every fifth firework is the duck.
const DUCK_EVERY = 5

const pickColor = () => colors[Math.floor(Math.random() * colors.length)]
const easeOut = (progress) => 1 - (1 - Math.min(1, progress)) ** 3

const around = (count, place) =>
  Array.from({ length: count }, (_, index) => place((index / count) * Math.PI * 2, index))

// The outline of RubberDuck.jsx, with its eye and beak. Sampled on first use,
// as only a browser can measure a path.
let duckPoints
const getDuckPoints = () => {
  if (duckPoints) return duckPoints

  const outline = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  outline.setAttribute('d', 'M8 30c0-5 4-8 10-8h16c4-9 10-14 18-12 7 2 10 9 7 15-2 4-5 6-8 7 4 3 6 7 5 11-1 8-10 12-24 12H22C13 55 8 48 8 40z')
  const length = outline.getTotalLength()
  const center = ({ x, y }) => ({ x: (x - 34) / 27, y: (y - 32) / 27 })

  duckPoints = [
    ...around(64, (_, index) => ({ ...center(outline.getPointAtLength((index / 64) * length)), color: DUCK_YELLOW })),
    ...[[62, 20], [65, 22.5], [62, 25.5]].map(([x, y]) => ({ ...center({ x, y }), color: DUCK_ORANGE })),
    { ...center({ x: 49, y: 18 }), color: '#ffffff' },
  ]
  return duckPoints
}

// Each shape is a list of sparks, placed within about one unit of the centre.
const shapes = {
  rings: () => {
    const [outer, inner] = [pickColor(), pickColor()]
    return [
      ...around(44, (angle) => ({ x: Math.cos(angle), y: Math.sin(angle), color: outer })),
      ...around(22, (angle) => ({ x: Math.cos(angle) * 0.52, y: Math.sin(angle) * 0.52, color: inner })),
    ]
  },
  bloom: () =>
    around(80, (angle, index) => {
      const reach = 0.3 + ((index * 7) % 11) * 0.07
      return { x: Math.cos(angle) * reach, y: Math.sin(angle) * reach, color: pickColor() }
    }),
  heart: () => {
    const color = Math.random() < 0.5 ? '#f87171' : '#f9a8d4'
    return around(56, (angle) => ({
      x: (16 * Math.sin(angle) ** 3) / 17,
      y: -(13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle)) / 17,
      color,
    }))
  },
  star: () => {
    const color = pickColor()
    const corner = (index) => {
      const angle = (index * Math.PI) / 5 - Math.PI / 2
      const reach = index % 2 ? 0.44 : 1
      return [Math.cos(angle) * reach, Math.sin(angle) * reach]
    }
    return around(60, (_, index) => {
      const side = Math.floor(index / 6)
      const along = (index % 6) / 6
      const [fromX, fromY] = corner(side)
      const [toX, toY] = corner(side + 1)
      return { x: fromX + (toX - fromX) * along, y: fromY + (toY - fromY) * along, color }
    })
  },
}
const shapeNames = Object.keys(shapes)

const drawFirework = (context, firework, age, height, isStill) => {
  const { x, y, reach, sparks } = firework

  if (!isStill && age < RISE) {
    context.globalAlpha = 1
    context.fillStyle = '#fef3c7'
    context.beginPath()
    context.arc(x, height + (y - height) * easeOut(age / RISE), 2, 0, Math.PI * 2)
    context.fill()
    return
  }

  const spent = isStill ? BLOOM : age - RISE
  const spread = easeOut(spent / BLOOM) * reach
  const fall = Math.max(0, spent - BLOOM * 0.6) ** 2 * 14
  context.globalAlpha = isStill ? 1 : Math.max(0, 1 - (spent / LIFE) ** 3)

  sparks.forEach((spark) => {
    context.fillStyle = spark.color
    context.beginPath()
    context.arc(x + spark.x * spread, y + spark.y * spread + fall, 1.9, 0, Math.PI * 2)
    context.fill()
  })
}

// Left to right: [x, width, height], standing on the shore at y = 206.
const buildings = [
  [0, 26, 44], [24, 20, 70], [46, 24, 54], [68, 16, 92], [86, 26, 66], [112, 18, 104],
  [130, 24, 78], [156, 18, 50], [222, 24, 62], [246, 18, 88], [264, 26, 56], [290, 30, 74],
]

const Skyline = () => (
  <svg viewBox='0 0 320 240' className='absolute inset-0 size-full' aria-hidden='true'>
    <defs>
      <linearGradient id='new-year-sky' x2='0' y2='1'>
        <stop offset='0' stopColor='#020617' />
        <stop offset='0.85' stopColor='#12305c' />
      </linearGradient>
    </defs>
    <rect width='320' height='240' fill='url(#new-year-sky)' />
    {Array.from({ length: 26 }, (_, index) => (
      <circle key={index} cx={(index * 61.8 + 9) % 320} cy={(index * 23.7 + 6) % 100} r={index % 3 ? 0.6 : 1} fill='#fff' opacity='0.6' />
    ))}
    {buildings.map(([x, width, height], building) => (
      <g key={x}>
        <rect x={x} y={206 - height} width={width} height={height} fill={building % 2 ? '#0b1a33' : '#0f2342'} />
        {Array.from({ length: Math.floor(height / 9) * 3 }, (_, index) => (index * 7 + building * 5) % 4 === 0 && (
          <rect
            key={index}
            x={x + 3.5 + (index % 3) * ((width - 9) / 2)}
            y={210 - height + Math.floor(index / 3) * 9}
            width='2.200' height='3.200' fill='#fde68a' opacity='0.75'
          />
        ))}
      </g>
    ))}
    {/* the CN Tower, and the stadium dome beside it */}
    <path d='M166 206q0-20 22-20t22 20z' fill='#17305a' />
    <path d='M197.500 206 201 108h2l3.500 98z' fill='#1d3b6b' />
    <path d='M193.500 108q0-7 4-9h9q4 2 4 9l-5 5h-7z' fill='#2a5291' />
    <path d='M194 106.500h16' stroke='#f87171' strokeWidth='1.600' />
    <path d='M202 99V58' stroke='#2a5291' strokeWidth='2' />
    <path d='M199.500 84h5' stroke='#2a5291' strokeWidth='4' />
    <circle cx='202' cy='57' r='1.500' fill='#f87171' />
    <path d='M0 206h320v34H0z' fill='#0a1c38' />
    <path d='M20 214h46M98 220h60M180 213h40M236 222h52M40 230h70M200 232h44' stroke='#3b6ca8' strokeWidth='1.200' strokeLinecap='round' opacity='0.6' />
  </svg>
)

/** New Year's card for the artwork page: fireworks over Toronto, set off where
    the visitor clicks. The button launches one for anybody not using a pointer. */
const FireworkSky = () => {
  const [launched, setLaunched] = useState(0)
  const canvasRef = useRef(null)
  const inFlight = useRef([])
  const frame = useRef(null)

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const launch = (spot) => {
    const canvas = canvasRef.current
    const { width, height } = canvas.getBoundingClientRect()
    const isStill = prefersReducedMotion()
    const count = launched + 1
    const shape = shapeNames[Math.floor(Math.random() * shapeNames.length)]
    const isDuck = count % DUCK_EVERY === 0
    setLaunched(count)

    inFlight.current = [
      ...inFlight.current.slice(1 - MAX_IN_FLIGHT),
      {
        ...(spot ?? { x: width * (0.15 + Math.random() * 0.7), y: height * (0.15 + Math.random() * 0.35) }),
        reach: width * (isDuck ? 0.16 : 0.1 + Math.random() * 0.05),
        sparks: isDuck ? getDuckPoints() : shapes[shape](),
        start: performance.now(),
      },
    ]

    const draw = (now) => {
      const density = Math.min(window.devicePixelRatio || 1, 2)
      const context = canvas.getContext('2d')
      // Setting the size also clears the canvas.
      canvas.width = width * density
      canvas.height = height * density
      context.scale(density, density)

      const age = (firework) => Math.max(0, now - firework.start) / 1000
      inFlight.current = inFlight.current.filter((firework) => age(firework) < (isStill ? STILL_LIFE : RISE + LIFE))
      inFlight.current.forEach((firework) => drawFirework(context, firework, age(firework), height, isStill))

      if (inFlight.current.length > 0) frame.current = requestAnimationFrame(draw)
    }

    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(draw)
  }

  const handleClick = (event) => {
    const { left, top } = event.currentTarget.getBoundingClientRect()
    launch({ x: event.clientX - left, y: event.clientY - top })
  }

  return (
    <HandsOnCard
      description='Ring in the new year over Toronto. Click the sky to launch a firework, and watch for the duck.'
      picture={
        <>
          <Skyline />
          <canvas
            ref={canvasRef}
            onClick={handleClick}
            role='img'
            aria-label='Fireworks over the Toronto skyline at night'
            className='absolute inset-0 size-full cursor-pointer'
          />
        </>
      }
    >
      <CardButton onClick={() => launch()}>Launch a firework</CardButton>
      <span className='sr-only' aria-live='polite'>
        {launched > 0 && `${launched} launched${launched % DUCK_EVERY === 0 ? '. That one was a duck!' : ''}`}
      </span>
    </HandsOnCard>
  )
}

export default FireworkSky
