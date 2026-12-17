"use client"

import { useId, useState } from 'react'
import RubberDuck from '@/Components/UI/RubberDuck'
import { CardButton, HandsOnCard } from './HandsOnCard'
import { makeRandom } from './seededRandom.mjs'

const INK = '#334155'

// Each doodle is drawn around its own centre, about 24 units across.
const doodles = [
  <g key='tree'>
    <path d='M0-12 7-3H4l6 8h-20l6-8h-3z' fill='#86c79b' />
    <path d='M-2 5v6h4V5' fill='#b98a55' />
  </g>,
  <g key='cane'>
    <path d='M-3 11V-4c0-8 11-8 11 0' fill='none' strokeWidth='6.5' />
    <path d='M-3 11V-4c0-8 11-8 11 0' fill='none' stroke='#fff' strokeWidth='4.5' />
    <path d='M-3 11V-4c0-8 11-8 11 0' fill='none' stroke='#e11d48' strokeWidth='4.5' strokeDasharray='3 3' />
  </g>,
  <path key='star' d='m0-11 3.200 7 7.800.8-5.800 5.200 1.700 7.600L0 5.700l-6.900 3.900 1.700-7.600L-11-3.200l7.800-.8z' fill='#fcd34d' />,
  <g key='gift'>
    <path d='M-9-4H9V10H-9z' fill='#f9a8b8' />
    <path d='M0-4V10M-9 3H9M0-4c-3-8-10-6-7-2 1 2 4 2 7 2 3 0 6 0 7-2 3-4-4-6-7 2z' fill='none' />
  </g>,
  <g key='bauble'>
    <circle cy='2' r='9' fill='#93c5fd' />
    <path d='M-2.500-7h5v-3h-5zM-8.500 0q4 4 8.500 0t8.500 0' fill='none' />
  </g>,
  <g key='mitten'>
    <path d='M-7 5v-8c0-9 13-9 13-1 4-4 8 0 5 4L6 5z' fill='#fca5a5' />
    <path d='M-8 5H7v5H-8z' fill='#fff' />
  </g>,
  <path key='snowflake' d='M0-11V11M-9.500-5.500l19 11M-9.500 5.500l19-11M-3-9l3 3 3-3M-3 9l3-3 3 3' fill='none' stroke='#60a5fa' strokeWidth='1.6' />,
  <g key='gingerbread'>
    <path d='M-4-2c-5-11 13-11 8 0l6-1c4 0 4 6 0 6L5 4l3 6c0 3-5 4-6 1L0 7l-2 4c-1 3-6 2-6-1l3-6-5-1c-4 0-4-6 0-6z' fill='#d9a066' />
    <path d='M-1.500-6.500h.1M1.600-6.500h.1M0 0h.1M0 3h.1' strokeWidth='1.8' />
  </g>,
  <g key='snowman'>
    <circle cy='5' r='7' fill='#fff' />
    <circle cy='-6' r='5' fill='#fff' />
    <path d='M-1.700-7h.1M1.800-7h.1M0 4h.1M0 7h.1' strokeWidth='1.8' />
    <path d='M0-5.500 5-4.500' stroke='#f97316' strokeWidth='2' />
  </g>,
  <RubberDuck key='duck' size={24} x={-12} y={-11} />,
]

// Slots around the edge of the card, clear of the name in the middle.
const slots = [
  ...[38, 69, 100, 131, 162, 193, 224, 255, 282].map((x) => [x, 47]),
  ...[38, 69, 100, 131, 162, 193, 224, 255, 282].map((x) => [x, 137]),
  [36, 78], [36, 108], [284, 78], [284, 108],
]

const drawDoodles = (seed) => {
  const random = makeRandom(seed)
  let previous = -1

  return slots.map(([x, y]) => {
    let pick = Math.floor(random() * doodles.length)
    if (pick === previous) pick = (pick + 1) % doodles.length
    previous = pick

    return { x, y, pick, tilt: Math.round(random() * 40 - 20) }
  })
}

/** A nod to the decorated office name cards. The name stays in the browser. */
const NameCardMaker = () => {
  const [name, setName] = useState('')
  const [seed, setSeed] = useState(3)
  const inputId = useId()
  const shownName = (name.trim() || 'Your name').toUpperCase()

  return (
    <HandsOnCard
      description='Every office door deserves a doodled name card. Add your name to make one.'
      picture={
        <svg
          viewBox='0 0 320 240'
          className='absolute inset-0 size-full'
          role='img'
          aria-label={`A doodled name card for ${name.trim() || 'you'}`}
        >
          <rect width='320' height='240' fill='#7a4526' />
          <path d='M0 14h320M0 218h320M0 229h320' stroke='#6b3b1f' strokeWidth='3' />
          <rect x='14' y='28' width='292' height='130' rx='2' fill='#fdfcf7' />
          <rect x='10' y='158' width='300' height='42' rx='2' fill='#77757b' />
          {/* The North Pole's latitude, as a room number. */}
          <text x='30' y='188' fontSize='25' fontWeight='600' fill='#1c1917'>90°N</text>
          <text x='292' y='184' textAnchor='end' fontSize='12' fontWeight='600' fill='#1c1917'>North Pole Campus</text>
          <g stroke={INK} strokeWidth='1.1' strokeLinecap='round' strokeLinejoin='round'>
            {drawDoodles(seed).map(({ x, y, pick, tilt }) => (
              <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${tilt})`}>{doodles[pick]}</g>
            ))}
          </g>
          <text
            x='160' y='97' textAnchor='middle' fontWeight='700' fill='#0f172a'
            // Long names shrink to stay between the doodles.
            fontSize={Math.min(30, 300 / shownName.length)}
          >
            {shownName}
          </text>
          <text x='160' y='114' textAnchor='middle' fontSize='11' letterSpacing='0.5' fill='#334155'>
            HOLIDAY SCIENCE
          </text>
        </svg>
      }
    >
      <label htmlFor={inputId} className='sr-only'>Name on the card</label>
      <input
        id={inputId}
        value={name}
        onChange={(event) => setName(event.target.value)}
        maxLength={20}
        placeholder='Your name'
        autoComplete='off'
        className='w-32 min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500'
      />
      <CardButton onClick={() => setSeed((current) => current + 1)}>New doodles</CardButton>
    </HandsOnCard>
  )
}

export default NameCardMaker
