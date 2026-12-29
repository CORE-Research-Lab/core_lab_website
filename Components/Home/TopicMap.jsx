'use client'

import { useState } from 'react'
import Link from 'next/link'

/**
 * One colour per theme, led by the brand navy. The set was checked on the card
 * surface for colour-blind separation between every pair, and each `ink` clears
 * 4.5:1 on its fill, so re-run both checks before changing or adding one.
 */
const themeColours = {
  ai: { fill: '#25528e', ink: '#ffffff' },
  computing: { fill: '#79b8ed', ink: '#0f172a' },
  learning: { fill: '#2b9477', ink: '#0f172a' },
  people: { fill: '#8e2e45', ink: '#ffffff' },
  methods: { fill: '#d19e3f', ink: '#0f172a' },
}

const topicHref = name => `/publications?${new URLSearchParams({ topic: name })}#papers`

const papersLabel = count => `${count} ${count === 1 ? 'paper' : 'papers'}`

/**
 * Topics as circles sized by papers and coloured by theme, joined where they
 * share papers. Pointing at or focusing a topic picks out its connections by
 * colour alone; opening it lists its papers.
 *
 * `layouts` are the same map solved for each breakpoint, so labels stay
 * readable at every width. Only the one showing is reachable, by any means.
 */
const TopicMap = ({ topics, themes, links, layouts, minShared }) => {
  const [active, setActive] = useState(null)

  // Each topic's neighbours, closest first.
  const neighbours = topics.map((_, index) =>
    links
      .filter(link => link.source === index || link.target === index)
      .map(link => ({ index: link.source === index ? link.target : link.source, shared: link.shared }))
      .sort((a, b) => b.shared - a.shared)
  )

  const describe = index => {
    const closest = neighbours[index].slice(0, 3).map(({ index: other, shared }) => `${topics[other].name} (${shared})`)
    return `${topics[index].name}: ${papersLabel(topics[index].count)}${
      closest.length ? `. Shares most with ${closest.join(', ')}` : ''
    }`
  }

  const isLit = index =>
    active === null || active === index || neighbours[active].some(neighbour => neighbour.index === index)

  return (
    <div>
      <ul aria-label='Topic colours' className='flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-600 sm:text-sm'>
        {themes.map(theme => (
          <li key={theme.key} className='flex items-center gap-2'>
            <span
              aria-hidden='true'
              className='size-3 shrink-0 rounded-full'
              style={{ backgroundColor: themeColours[theme.key].fill }}
            />
            {theme.label}
          </li>
        ))}
      </ul>

      {layouts.map(layout => (
        <svg
          key={layout.key}
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          role='group'
          aria-label='Research topics'
          className={`mx-auto mt-3 w-full ${layout.className}`}
        >
          {links.map(({ source, target, shared }) => {
            const isActive = active === source || active === target
            // Topics arrive largest first, so `source` is the larger end.
            const owner = isActive ? active : source
            return (
              <line
                key={`${source}-${target}`}
                x1={layout.points[source].x}
                y1={layout.points[source].y}
                x2={layout.points[target].x}
                y2={layout.points[target].y}
                stroke={themeColours[topics[owner].theme].fill}
                strokeWidth={Math.max(1, shared / 3)}
                className='transition-opacity'
                opacity={active === null ? 0.3 : isActive ? 0.8 : 0.05}
              />
            )
          })}
          {topics.map((topic, index) => {
            const { x, y, radius } = layout.points[index]
            const colour = themeColours[topic.theme]
            const lit = isLit(index)
            return (
              <Link
                key={topic.name}
                href={topicHref(topic.name)}
                aria-label={describe(index)}
                onMouseEnter={() => setActive(index)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
              >
                {/* A ring of the card's own colour keeps lines off the circle. */}
                <circle
                  cx={x}
                  cy={y}
                  r={radius}
                  fill={lit ? colour.fill : '#cbd5e1'}
                  stroke='#f7f9fd'
                  strokeWidth='3'
                  className='transition-colors'
                />
                <text
                  x={x}
                  y={y}
                  dy='0.35em'
                  textAnchor='middle'
                  fill={lit ? colour.ink : '#475569'}
                  fontSize={radius > 30 ? 18 : 14}
                  className='font-bold tabular-nums transition-colors'
                >
                  {topic.count}
                </text>
                <text
                  x={x}
                  y={y + radius + 13}
                  textAnchor='middle'
                  fill={lit ? '#1e293b' : '#64748b'}
                  stroke='#f7f9fd'
                  strokeWidth='3'
                  paintOrder='stroke'
                  fontSize={layout.fontSize}
                  className={`transition-colors ${active === index ? 'underline' : ''} font-medium`}
                >
                  {topic.name}
                </text>
              </Link>
            )
          })}
        </svg>
      ))}

      {/* Screen readers get this from each link's own label. */}
      <p aria-hidden='true' className='mt-2 min-h-10 text-center text-sm text-slate-600 sm:min-h-5'>
        {active === null ? `Lines join topics that share at least ${minShared} papers.` : describe(active)}
      </p>
    </div>
  )
}

export default TopicMap
