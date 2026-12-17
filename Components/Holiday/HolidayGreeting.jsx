"use client"

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { FaSnowflake } from 'react-icons/fa'
import { holiday } from '@/data/holiday'
import SantaSleigh from './SantaSleigh'

const FIRST_FLIGHT_DELAY_MS = 900
const PARKED_MS = 4000

// Santa crosses the homepage by himself once per page load, not every time
// someone navigates back to it. Clicking the greeting calls him on any page.
let hasFlown = false

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const HolidayGreeting = () => {
  const pathname = usePathname()
  // null, 'flying', or 'parked' (the reduced-motion version: he holds still)
  const [sleigh, setSleigh] = useState(null)

  useEffect(() => {
    if (pathname !== '/' || hasFlown || prefersReducedMotion()) return

    const timer = setTimeout(() => {
      hasFlown = true
      setSleigh('flying')
    }, FIRST_FLIGHT_DELAY_MS)

    return () => clearTimeout(timer)
  }, [pathname])

  useEffect(() => {
    if (sleigh !== 'parked') return

    const timer = setTimeout(() => setSleigh(null), PARKED_MS)
    return () => clearTimeout(timer)
  }, [sleigh])

  const callSanta = () => {
    hasFlown = true
    setSleigh((current) => current ?? (prefersReducedMotion() ? 'parked' : 'flying'))
  }

  return (
    <>
      <div className='bg-brand-dark text-center text-sm font-medium text-white'>
        <button
          type='button'
          onClick={callSanta}
          className='inline-flex cursor-pointer items-center gap-3 px-5 py-2 underline-offset-4 hover:underline focus-visible:outline-offset-[-4px] focus-visible:outline-white'
        >
          <FaSnowflake className='size-3.5 shrink-0 text-blue-200' aria-hidden='true' />
          {holiday.greeting}
          <FaSnowflake className='size-3.5 shrink-0 text-blue-200' aria-hidden='true' />
        </button>
      </div>
      {sleigh && (
        <SantaSleigh
          banner={holiday.banner}
          parked={sleigh === 'parked'}
          onGone={() => setSleigh(null)}
        />
      )}
    </>
  )
}

export default HolidayGreeting
