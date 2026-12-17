"use client"

import { useEffect, useState } from 'react'
import { FaStar } from 'react-icons/fa'
import { holiday } from '@/data/holiday'
import { getCurrentHoliday, prefersReducedMotion } from '@/lib/holiday.mjs'
import CelebrationCanvas from './CelebrationCanvas'
import GreetingStrip from './GreetingStrip'

const FIRST_LAUNCH_DELAY_MS = 600

// Fireworks greet a visitor once per page load, whichever page that is, and
// not again as they move around the site. The greeting sets them off again.
let hasLaunched = false

const NewYearGreeting = () => {
  // null, 'fireworks', or 'stillYear' (the reduced-motion version)
  const [show, setShow] = useState(null)

  useEffect(() => {
    if (getCurrentHoliday() !== 'newYear' || hasLaunched || prefersReducedMotion()) return

    const timer = setTimeout(() => {
      hasLaunched = true
      setShow('fireworks')
    }, FIRST_LAUNCH_DELAY_MS)

    return () => clearTimeout(timer)
  }, [])

  const launch = () => {
    hasLaunched = true
    setShow((current) => current ?? (prefersReducedMotion() ? 'stillYear' : 'fireworks'))
  }

  return (
    // Present but hidden all year, so search snippets are told to skip it.
    <div className='hidden new-year:block' data-nosnippet>
      <GreetingStrip icon={FaStar} onClick={launch}>{holiday.seasons.newYear.greeting}</GreetingStrip>
      {show && <CelebrationCanvas show={show} onDone={() => setShow(null)} />}
    </div>
  )
}

export default NewYearGreeting
