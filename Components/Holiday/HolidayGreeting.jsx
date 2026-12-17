"use client"

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { FaSnowflake } from 'react-icons/fa'
import { holiday } from '@/data/holiday'
import { getCurrentHoliday, prefersReducedMotion } from '@/lib/holiday.mjs'
import GreetingStrip from './GreetingStrip'
import SantaSleigh from './SantaSleigh'

const FIRST_FLIGHT_DELAY_MS = 900
const PARKED_MS = 4000

// Santa crosses the homepage by himself once per page load, not every time
// someone navigates back to it. Clicking the greeting calls him on any page.
let hasFlown = false

const HolidayGreeting = () => {
  const pathname = usePathname()
  // null, 'flying', or 'parked' (the reduced-motion version: he holds still)
  const [sleigh, setSleigh] = useState(null)

  useEffect(() => {
    if (getCurrentHoliday() !== 'christmas' || pathname !== '/' || hasFlown || prefersReducedMotion()) return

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
    // Present but hidden all year, so search snippets are told to skip it.
    <div className='hidden christmas:block' data-nosnippet>
      <GreetingStrip icon={FaSnowflake} onClick={callSanta}>{holiday.seasons.christmas.greeting}</GreetingStrip>
      {sleigh && (
        <SantaSleigh
          banner={holiday.seasons.christmas.banner}
          parked={sleigh === 'parked'}
          onGone={() => setSleigh(null)}
        />
      )}
    </div>
  )
}

export default HolidayGreeting
