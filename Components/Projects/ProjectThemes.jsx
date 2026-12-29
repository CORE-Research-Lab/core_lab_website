import Link from 'next/link'
import SectionNav from '@/Components/UI/SectionNav'
import { SectionHeading } from '@/Components/UI/SectionHeading'
import { projectStatusLabels, projectThemes } from '@/data/projects'
import { countPapers, countPeople } from './projectCounts'

const columns = 'md:grid-cols-[minmax(0,10rem)_minmax(0,1fr)_4.5rem]'

const isActive = (project) => project.status === 'active'

// Active projects first, then most papers, then most people.
const sortProjects = (projects) =>
  [...projects].sort((a, b) =>
    Number(isActive(b)) - Number(isActive(a))
    || countPapers(b) - countPapers(a)
    || countPeople(b) - countPeople(a)
  )

const ThemeProject = ({ project }) => {
  const papers = countPapers(project)
  const people = countPeople(project)
  const statusLabel = projectStatusLabels[project.status]

  return (
    <li>
      <Link
        href={project.link}
        className={`group grid gap-x-6 gap-y-1 px-5 py-4 transition-colors hover:bg-brand-soft/50 focus-visible:bg-brand-soft/50 md:items-baseline ${columns}`}
      >
        <span className='flex flex-wrap items-baseline gap-x-2 gap-y-1'>
          <span className='text-base font-semibold text-brand-dark group-hover:underline'>
            {project.name}
          </span>
          {statusLabel && (
            <span className='rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600'>
              {statusLabel}
            </span>
          )}
        </span>
        <span className='text-sm leading-6 text-slate-600'>{project.tagline}</span>
        {/* Side by side on small screens, stacked in the last column from
            `md`. A project with no papers yet shows only its people. */}
        <span className='flex gap-x-4 text-sm leading-6 tabular-nums text-slate-500 md:flex-col md:text-right'>
          {papers > 0 && <span>{papers} {papers === 1 ? 'paper' : 'papers'}</span>}
          <span>{people} {people === 1 ? 'person' : 'people'}</span>
        </span>
      </Link>
    </li>
  )
}

/**
 * Every project under its research theme, with the smaller tools that belong
 * to the same theme linked below it.
 */
const ProjectThemes = () => (
  // Below `lg` the chip row brings its own padding, so it sits closer to the
  // view switch above it.
  <div className='-mt-5 grid items-start gap-x-12 gap-y-6 lg:mt-0 lg:grid-cols-[14rem_minmax(0,1fr)]'>
    <SectionNav
      showAllChips
      sections={projectThemes.map(({ key, title, shortTitle }) => ({ id: key, label: title, shortLabel: shortTitle }))}
    />

    <div className='min-w-0 space-y-12'>
      {projectThemes.map(theme => (
        // The section is the link target, not its heading, so the offset can
        // also clear the sticky chips shown below `lg`.
        <section
          key={theme.key}
          id={theme.key}
          className='scroll-mt-[calc(var(--spacing-header)+7rem)] sm:scroll-mt-[calc(var(--spacing-header)+var(--spacing-section-nav)+1rem)] lg:scroll-mt-[calc(var(--spacing-header)+1.5rem)]'
        >
          <SectionHeading bordered={false}>{theme.title}</SectionHeading>
          <p className='mt-1 text-base leading-7 text-slate-600'>{theme.description}</p>

          <div className='mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white'>
            <ul className='divide-y divide-slate-200'>
              {sortProjects(theme.projects).map(project => (
                <ThemeProject key={project.slug} project={project} />
              ))}
            </ul>
            {theme.tools.length > 0 && (
              <div className='flex flex-wrap gap-x-4 gap-y-1 border-t border-slate-200 bg-slate-50 px-5 py-3 text-sm leading-6'>
                <span className='text-slate-600'>Smaller tools:</span>
                {theme.tools.map(tool => (
                  <a
                    key={tool.name}
                    href={tool.href}
                    title={tool.description}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='font-semibold text-brand hover:underline'
                  >
                    {tool.name}
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>
      ))}
    </div>
  </div>
)

export default ProjectThemes
