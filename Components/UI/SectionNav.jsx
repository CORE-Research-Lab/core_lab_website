'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

// One scrolling row, for pages with too many sections to show at once. The mask
// fades chips at either edge to show that the row scrolls; it is no wider than
// the row's padding, so the first and last stay clear.
const chipRowClass =
  'flex h-section-nav items-center gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_right,transparent,black_1.25rem,black_calc(100%-1.25rem),transparent)]'

// Every chip on screen: rows of three on phones, a single row from `sm`. Two
// rows are 6rem tall, which the page's section offsets have to match.
const chipGridClass =
  'grid h-24 grid-cols-[auto_auto_auto] content-center gap-x-1.5 gap-y-2 px-5 text-center sm:flex sm:h-section-nav sm:items-center sm:gap-2 sm:px-8'

// Pixels a section may sit short of its landing spot and still count as there,
// for fractional scroll positions.
const landingTolerance = 4

// Chips jump straight to their section. These pages are many screens long on a
// phone, and a tap during a long smooth scroll only stops the scroll, so the
// next chip would seem dead. The link itself still does the navigating.
const jumpWithoutAnimation = () => {
  const root = document.documentElement
  root.style.scrollBehavior = 'auto'
  setTimeout(() => { root.style.scrollBehavior = '' }, 100)
}

/**
 * In-page navigation for the long Team and Publications pages.
 *
 * Below `lg` it is a sticky, horizontally scrollable chip row — previously the
 * rail was `lg:block` only, so small screens had no section nav at all. From
 * `lg` up it becomes the sticky left rail.
 *
 * `sections` is a plain `[{ id, label, shortLabel?, children? }]` list so pages
 * can hand a small serializable model to the client instead of their full
 * content data. The chips use `shortLabel` where there is one, so more of them
 * fit on a phone. `showAllChips` lays out up to six short chips with nothing to
 * scroll sideways.
 */
const SectionNav = ({ sections, showAllChips = false }) => {
  const ids = useMemo(
    () => sections.flatMap((section) => [section.id, ...(section.children?.map((child) => child.id) ?? [])]),
    [sections]
  )

  const [activeId, setActiveId] = useState(ids[0])
  const chipRowRef = useRef(null)

  useEffect(() => {
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (targets.length === 0) return

    // The last section to reach the spot where its own link would land it wins.
    // That spot is the target's `scroll-margin-top`, so it always agrees with a
    // tap whatever the screen height; a fixed fraction of the viewport does not.
    // Sections too near the end of the page to get there count once the page is
    // scrolled to the bottom, where the one last linked to has priority. Reads
    // are coalesced into one animation frame per scroll burst, and only run
    // while scrolling, resizing, or following a link.
    let frame = 0
    const update = () => {
      frame = 0

      const distances = targets.map((target) =>
        target.getBoundingClientRect().top - (parseFloat(getComputedStyle(target).scrollMarginTop) || 0)
      )
      const reached = targets.filter((_, index) => distances[index] <= landingTolerance)
      const scrollRoom = document.documentElement.scrollHeight - window.innerHeight - window.scrollY
      const stranded = scrollRoom > landingTolerance
        ? []
        : targets.filter((_, index) =>
            distances[index] > landingTolerance && distances[index] < window.innerHeight / 2
          )
      const linked = stranded.find((target) => `#${target.id}` === window.location.hash)

      setActiveId((linked || stranded.at(-1) || reached.at(-1) || targets[0]).id)
    }

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    // A link between two stranded sections changes the hash without scrolling.
    window.addEventListener('hashchange', scheduleUpdate)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('hashchange', scheduleUpdate)
    }
  }, [ids])

  // Keep the active chip in view as the page scrolls. This moves only the row
  // itself; `scrollIntoView` could interrupt the page's own scrolling.
  useEffect(() => {
    const row = chipRowRef.current
    const chip = row?.querySelector('[aria-current]')
    if (!chip) return

    const rowBox = row.getBoundingClientRect()
    const chipBox = chip.getBoundingClientRect()
    row.scrollLeft += chipBox.left + chipBox.width / 2 - (rowBox.left + rowBox.width / 2)
  }, [activeId])

  // The rail marks the active entry with a left border, so every entry carries
  // one (transparent when inactive) to keep the text from shifting sideways.
  const railLinkClass = (id, isChild) =>
    [
      '-ml-px block border-l-2 text-sm',
      isChild ? 'py-1 pl-6 text-slate-500' : 'py-1.5 pl-4 font-medium',
      activeId === id
        ? 'border-brand text-brand'
        : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-brand',
    ].join(' ')

  const chipClass = (id) =>
    [
      // The pseudo-element extends the tap area into the gaps between chips.
      'relative block whitespace-nowrap rounded-full border py-1.5 font-medium before:absolute before:-inset-x-[3px] before:-inset-y-1',
      showAllChips ? 'px-2 text-xs/5 min-[360px]:text-sm sm:px-3' : 'px-3 text-sm',
      activeId === id
        ? 'border-brand bg-brand text-white'
        : 'border-slate-200 bg-white text-slate-600 hover:border-brand-muted hover:text-brand',
    ].join(' ')

  const flatSections = sections.flatMap((section) => [
    section,
    ...(section.children ?? []),
  ])

  // `min-w-0` on the nav is load-bearing: as a grid item it would otherwise
  // grow to fit the widest chip row rather than letting that row scroll,
  // dragging the whole page into horizontal scroll on phones and tablets.
  return (
    <nav
      aria-label='On this page'
      className='sticky top-header z-20 min-w-0 self-start lg:top-[calc(var(--spacing-header)+1.5rem)]'
    >
      {/* Compact chip row for phones and tablets. The negative margins let it
          bleed to the screen edges while the page keeps its gutters. */}
      <div className='-mx-5 border-b border-slate-200 bg-white/90 backdrop-blur sm:-mx-8 lg:hidden'>
        <ul
          ref={chipRowRef}
          className={showAllChips ? chipGridClass : chipRowClass}
        >
          {flatSections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                onClick={jumpWithoutAnimation}
                aria-current={activeId === section.id ? 'true' : undefined}
                className={chipClass(section.id)}
              >
                {section.shortLabel || section.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Left rail from lg up. */}
      <ul className='hidden max-h-[calc(100vh-var(--spacing-header)-3rem)] overflow-y-auto border-l border-slate-200 lg:block'>
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={activeId === section.id ? 'true' : undefined}
              className={railLinkClass(section.id, false)}
            >
              {section.label}
            </a>
            {section.children?.length > 0 && (
              <ul className='mb-1'>
                {section.children.map((child) => (
                  <li key={child.id}>
                    <a
                      href={`#${child.id}`}
                      aria-current={activeId === child.id ? 'true' : undefined}
                      className={railLinkClass(child.id, true)}
                    >
                      {child.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default SectionNav
