"use client"

import { useEffect, useEffectEvent, useState } from 'react'
import RubberDuck from '@/Components/UI/RubberDuck'
import { getNewYear } from '@/lib/holiday.mjs'
import CelebrationCanvas from './CelebrationCanvas'

const COUNT_FROM = 3
const BALL_SIZE = 148
const DUCK_COUNT = 56
// Has to outlast the slowest duck.
const PARTY_MS = 5600

const randomBetween = (min, max) => min + Math.random() * (max - min)

const makeDucks = () =>
  Array.from({ length: DUCK_COUNT }, (_, id) => ({
    id,
    size: randomBetween(30, 58),
    duration: randomBetween(3, 4.5),
    // Where the duck is carried to sideways, and how high it flies first.
    across: randomBetween(-62, 62),
    peak: randomBetween(-34, -4),
    spin: randomBetween(-540, 540),
  }))

const rows = [-48, -24, 0, 24, 48]
const gems = ['#fde68a', '#bfdbfe', '#fbcfe8', '#ffffff', '#bbf7d0']

const Ball = ({ label }) => (
  <svg viewBox='-74 -74 148 148' width={BALL_SIZE} height={BALL_SIZE}>
    <defs>
      <radialGradient id='new-year-ball' cx='0.35' cy='0.3' r='0.8'>
        <stop offset='0' stopColor='#ffffff' />
        <stop offset='0.45' stopColor='#bcd0ec' />
        <stop offset='1' stopColor='#3b6ca8' />
      </radialGradient>
      <clipPath id='new-year-ball-edge'><circle r='66' /></clipPath>
    </defs>
    <circle r='73' fill='#fcd34d' opacity='0.3' />
    <circle r='66' fill='url(#new-year-ball)' />
    {/* crystal panels: a triangle lattice, with lit ones scattered through it */}
    <g clipPath='url(#new-year-ball-edge)'>
      {rows.flatMap((y, row) => [-60, -36, -12, 12, 36, 60].map((x, column) => (
        <path
          key={`${x}${y}`}
          d={`M${x + (row % 2) * 12 - 12} ${y + 12}h24l-12-24z`}
          fill={gems[(row * 2 + column) % gems.length]}
          opacity={(row + column) % 3 ? 0.35 : 0.85}
          stroke='#fff'
          strokeWidth='0.8'
        />
      )))}
    </g>
    <circle r='66' fill='none' stroke='#e0a526' strokeWidth='3' />
    <rect x='-46' y='-23' width='92' height='46' rx='10' fill='#002a5c' stroke='#e0a526' strokeWidth='2.5' />
    <text y='12' textAnchor='middle' fontSize='34' fontWeight='800' fill='#fde68a'>{label}</text>
  </svg>
)

/** The footer easter egg on New Year's Day: the ball comes down its pole on a
    count of three, then lets out the ducks while confetti flies from the sides. */
const BallDrop = ({ onDone }) => {
  const [count, setCount] = useState(COUNT_FROM)
  const [ducks] = useState(makeDucks)
  const finish = useEffectEvent(onDone)
  const hasLanded = count === 0

  useEffect(() => {
    const timer = hasLanded
      ? setTimeout(() => finish(), PARTY_MS)
      : setTimeout(() => setCount(count - 1), 1000)

    return () => clearTimeout(timer)
  }, [count, hasLanded])

  return (
    <>
      <div className='pointer-events-none fixed inset-0 z-50 overflow-hidden' aria-hidden='true'>
        {hasLanded && ducks.map(({ id, size, duration, across, peak, spin }) => (
          <span
            key={id}
            className='duck-burst-across absolute left-1/2'
            style={{
              top: `calc(var(--ball-rest) + ${(BALL_SIZE - size) / 2}px)`,
              marginLeft: -size / 2,
              animationDuration: `${duration}s`,
              '--duck-across': `${across}vw`,
            }}
          >
            <span
              className='duck-burst-up block'
              style={{ animationDuration: `${duration}s`, '--duck-peak': `${peak}vh`, '--duck-spin': `${spin}deg` }}
            >
              <RubberDuck size={size} hat='party' style={across < 0 ? { transform: 'scaleX(-1)' } : undefined} />
            </span>
          </span>
        ))}
        <div className={`ball-drop absolute left-1/2 top-0 ${hasLanded ? 'ball-landed' : ''}`} style={{ marginLeft: -BALL_SIZE / 2 }}>
          <span className='absolute bottom-full left-1/2 h-screen w-1.5 -translate-x-1/2 bg-slate-400' />
          <Ball label={hasLanded ? getNewYear() : count} />
        </div>
      </div>
      {hasLanded && <CelebrationCanvas show='confetti' onDone={() => {}} />}
    </>
  )
}

export default BallDrop
