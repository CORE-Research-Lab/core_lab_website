"use client"

import { useState } from 'react'
import { CardButton, HandsOnCard } from './HandsOnCard'

const CENTER = 160
const MAX_ORNAMENTS = 80
const SPOT_CANDIDATES = 60
const colors = ['#ef4444', '#facc15', '#60a5fa', '#f472b6', '#ffffff', '#fb923c']

// Each tier is a triangle; `half` is half its width at the bottom.
const tiers = [
  { top: 112, bottom: 198, half: 84 },
  { top: 74, bottom: 146, half: 64 },
  { top: 38, bottom: 98, half: 43 },
]

const isOnTree = (x, y) =>
  tiers.some(({ top, bottom, half }) =>
    y > top && y < bottom - 3 && Math.abs(x - CENTER) < (half * (y - top)) / (bottom - top) - 4)

const randomSpot = () => {
  for (;;) {
    const x = CENTER - 84 + Math.random() * 168
    const y = 38 + Math.random() * 160
    if (isOnTree(x, y)) return { x, y }
  }
}

// Of a handful of random spots, the one farthest from every ornament already
// up: the tree fills evenly, without looking like a grid.
const findOpenSpot = (ornaments) => {
  const distanceToNearest = (spot) =>
    Math.min(...ornaments.map(({ x, y }) => Math.hypot(x - spot.x, y - spot.y)))

  return Array.from({ length: SPOT_CANDIDATES }, randomSpot)
    .map((spot) => ({ spot, distance: distanceToNearest(spot) }))
    .reduce((best, candidate) => (candidate.distance > best.distance ? candidate : best))
    .spot
}

const starterOrnaments = [
  { x: 148, y: 84 },
  { x: 182, y: 130 },
  { x: 118, y: 176 },
]

/** Click the tree to hang an ornament there; the button hangs one for anybody
    not using a pointer. */
const TreeTrimmer = () => {
  const [ornaments, setOrnaments] = useState(starterOrnaments)
  const isFull = ornaments.length >= MAX_ORNAMENTS

  const hang = (spot) =>
    setOrnaments((current) => (current.length >= MAX_ORNAMENTS ? current : [...current, spot]))

  const handleClick = (event) => {
    const svg = event.currentTarget
    const { x, y } = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse())
    if (isOnTree(x, y)) hang({ x, y })
  }

  return (
    <HandsOnCard
      description='Help trim the lab tree. Click anywhere on it to hang an ornament.'
      picture={
        <svg
          viewBox='0 0 320 240'
          className='absolute inset-0 size-full'
          role='img'
          aria-label={`A tree with ${ornaments.length} ${ornaments.length === 1 ? 'ornament' : 'ornaments'}`}
          onClick={handleClick}
        >
          <path d='M0 206q80-18 160-6t160-4v44H0z' fill='#e8f0fb' />
          <path d='M149 192h22v24h-22z' fill='#7c4a1e' />
          <g className='cursor-pointer'>
            {tiers.map(({ top, bottom, half }, index) => (
              <path
                key={top}
                d={`M${CENTER} ${top}L${CENTER + half} ${bottom}Q${CENTER} ${bottom + 12} ${CENTER - half} ${bottom}z`}
                fill={['#14532d', '#166534', '#15803d'][index]}
                stroke='#0f3d22'
                strokeLinejoin='round'
              />
            ))}
            {ornaments.map(({ x, y }, index) => (
              <g key={index} transform={`translate(${x} ${y})`}>
                <path d='M-1.500-7h3v3h-3z' fill='#e0a526' />
                <circle r='5' fill={colors[index % colors.length]} />
                <circle cx='-1.600' cy='-1.600' r='1.300' fill='#fff' opacity='0.75' />
              </g>
            ))}
          </g>
          <path d='m160 19 4.700 10 11 1.300-8.100 7.500 2.100 10.900-9.700-5.400-9.700 5.400 2.100-10.900-8.100-7.500 11-1.300z' fill='#facc15' />
        </svg>
      }
    >
      <CardButton onClick={() => hang(findOpenSpot(ornaments))} disabled={isFull}>Hang an ornament</CardButton>
      <CardButton onClick={() => setOrnaments([])} disabled={ornaments.length === 0}>Start over</CardButton>
    </HandsOnCard>
  )
}

export default TreeTrimmer
