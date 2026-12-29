'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'

const options = [
  { key: 'theme', label: 'By Theme' },
  { key: 'all', label: 'All Projects' },
]

/**
 * The switch and whichever view is showing. Both views arrive already rendered
 * on the server. Without `onSelect` it is the static default, used as the
 * Suspense fallback so the theme view is in the page's initial HTML.
 */
export const ProjectViewSwitch = ({ activeKey = 'theme', onSelect, views }) => (
  <>
    <div
      role='group'
      aria-label='Show projects'
      className='mb-8 inline-flex rounded-lg border border-brand/20 bg-white p-0.5 shadow-sm'
    >
      {options.map(({ key, label }) => (
        <button
          key={key}
          type='button'
          aria-pressed={key === activeKey}
          onClick={() => onSelect?.(key)}
          className={`rounded-md px-3 py-1 text-sm font-semibold transition-colors ${
            key === activeKey ? 'bg-brand text-white' : 'text-brand hover:bg-brand-soft'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
    {views[activeKey]}
  </>
)

/**
 * The view lives in the URL (`?view=all`), so the full list can be linked to
 * and coming back from a project returns to the same view.
 */
const ProjectViews = ({ views }) => {
  const router = useRouter()
  const pathname = usePathname()
  const activeKey = useSearchParams().get('view') === 'all' ? 'all' : 'theme'

  return (
    <ProjectViewSwitch
      activeKey={activeKey}
      onSelect={key => router.replace(key === 'all' ? `${pathname}?view=all` : pathname, { scroll: false })}
      views={views}
    />
  )
}

export default ProjectViews
