import { holiday } from '../data/holiday/index.js'

/**
 * The pages are static, so the server cannot know what day a visitor reads
 * them. Every page therefore carries its decorations, hidden, and this script
 * names the current season in `data-holiday` on <html>. It runs in <head>,
 * before anything is painted, so nothing flashes or shifts. The `christmas:`
 * and `new-year:` variants in globals.css do the showing and hiding.
 */
const markPage = (configuredMode, seasons) => {
  // A preview in the address, such as ?holiday=newYear, wins.
  const mode = new URLSearchParams(window.location.search).get('holiday') || configuredMode
  // The visitor's local date. en-US always gives MM/DD, which sorts correctly
  // as text.
  const today = new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit' })
  const current = seasons.find(([name, firstDay, lastDay]) => {
    if (mode !== 'auto') return name === mode

    const started = today >= firstDay
    const unfinished = today <= lastDay
    // A season may also run over New Year, such as 12/01 to 01/05.
    return firstDay <= lastDay ? started && unfinished : started || unfinished
  })

  if (current) document.documentElement.setAttribute('data-holiday', current[0])
}

const seasonDates = Object.entries(holiday.seasons)
  .map(([name, { firstDay, lastDay }]) => [name, firstDay, lastDay])

export const holidayScript =
  `(${markPage})(${JSON.stringify(holiday.mode)},${JSON.stringify(seasonDates)})`

/** The season's name, or undefined. For client components, once the page is
    running in a browser. */
export const getCurrentHoliday = () => document.documentElement.dataset.holiday

/** The year being welcomed: from July on, that is the next one. */
export const getNewYear = () => {
  const now = new Date()
  return now.getFullYear() + (now.getMonth() >= 6 ? 1 : 0)
}

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
