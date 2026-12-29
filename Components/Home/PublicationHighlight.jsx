import { heroContent } from '@/data/home'
import { publicationsByYear } from '@/data/publications'
import PublicationTreemap from '@/Components/Home/PublicationTreemap'
import TopicMap from '@/Components/Home/TopicMap'
import TreemapViews from '@/Components/Home/TreemapViews'
import {
  flattenPublications,
  hasKnownPublicationYear,
  summarisePublicationFields,
  summarisePublicationVenues,
  OTHER_FIELD,
  PREPRINT_VENUE,
  UNLISTED_VENUE,
} from '@/lib/publications.mjs'
import { layoutTopicMap } from '@/lib/topicLayout.mjs'
import { linkTopics, summarisePublicationTopics, topicThemes } from '@/lib/topics.mjs'

// One list behind both the headline number and the treemap, so the tiles always
// add back up to the number printed beside them.
const publications = flattenPublications(publicationsByYear).filter(hasKnownPublicationYear)

const publicationCount = publications.length

// `summarisePublicationVenues` names buckets after what the records say; this is
// where the lab's own wording for one wins.
const bucketLabels = { [PREPRINT_VENUE]: 'Pre-print' }

const buckets = summarisePublicationVenues(publications)
const venueTotal = buckets.reduce((total, bucket) => total + bucket.count, 0)
const venueCount = buckets.filter(bucket => !bucket.synthetic).length

const yearsOf = bucket => bucket.publications.map(publication => parseInt(publication.year, 10))

const venues = buckets.map(bucket => ({
  // `name` is the bucket the publications filter understands; `label` is
  // only what the tile shows.
  name: bucket.name,
  label: bucketLabels[bucket.name] || bucket.name,
  count: bucket.count,
  years: yearsOf(bucket),
  // "Unlisted" is the absence of a venue, so it never earns a named tile no
  // matter how many records land in it.
  tail: bucket.name === UNLISTED_VENUE,
}))

// The same papers grouped by the field each venue belongs to. "Other" always
// sits in the tail, along with any field too small for a tile of its own.
// Field names run long, so a narrow tile shows the short form instead.
const fieldShortLabels = {
  'Computing Education': 'Computing Ed.',
  'Human–Computer Interaction': 'HCI',
  'Computer Science & AI': 'CS & AI',
  'Learning Sciences': 'Learning Sci.',
}

const fields = summarisePublicationFields(publications).map(bucket => ({
  name: bucket.name,
  label: bucket.name,
  shortLabel: fieldShortLabels[bucket.name],
  count: bucket.count,
  years: yearsOf(bucket),
  tail: bucket.name === OTHER_FIELD,
}))

const minSharedPapers = 3
const topicBuckets = summarisePublicationTopics(publications)
const topicLinks = linkTopics(topicBuckets, minSharedPapers)
const topicPaperCount = new Set(topicBuckets.flatMap(bucket => bucket.publications)).size

// The map scales with its width, so each breakpoint gets a board of about its
// own size; one drawing for all would shrink the labels past reading on a phone.
const topicLayouts = [
  { key: 'narrow', width: 340, height: 620, radiusBase: 9, radiusScale: 3.8, fontSize: 12.5, gap: 6, className: 'max-w-md sm:hidden' },
  { key: 'medium', width: 640, height: 470, radiusBase: 11, radiusScale: 5, fontSize: 13, gap: 14, className: 'hidden max-w-3xl sm:block lg:hidden' },
  { key: 'wide', width: 1000, height: 420, radiusBase: 12, radiusScale: 5.4, fontSize: 13, gap: 22, className: 'hidden lg:block' },
].map(layout => ({ ...layout, points: layoutTopicMap(topicBuckets, topicLinks, layout) }))

const venueTitle = 'Where our research appears'

const publicationViews = [
  {
    key: 'venue',
    label: 'Venue',
    title: venueTitle,
    caption: `Tile area is each venue’s share of all ${venueTotal} publications, across ${venueCount} venues; bars show papers per year. Select a venue or a bar to see its papers.`,
    content: <PublicationTreemap items={venues} total={venueTotal} filterKey='venue' tailLabel='Other venues' />,
  },
  {
    key: 'field',
    label: 'Field',
    title: venueTitle,
    caption: `Tile area is each field’s share of all ${venueTotal} publications; bars show papers per year. Select a field or a bar to see its papers.`,
    // Under 3% a field is too small to label well, so it joins Other.
    content: <PublicationTreemap items={fields} total={venueTotal} filterKey='field' tailLabel='Other' minShare={0.03} />,
  },
  {
    key: 'topic',
    label: 'Topic',
    title: 'What we research',
    caption: `Circle size is the number of papers on each topic, drawn from ${topicPaperCount} of our ${publicationCount} publications; a paper can have several topics. Select a topic to see its papers.`,
    content: (
      <TopicMap
        topics={topicBuckets.map(({ name, theme, count }) => ({ name, theme, count }))}
        themes={topicThemes}
        links={topicLinks}
        layouts={topicLayouts}
        minShared={minSharedPapers}
      />
    ),
  },
]

const PublicationHighlight = () => (
  <section className='page-shell pb-14 sm:pb-16' aria-label='Publications overview'>
    <div className='rounded-2xl border border-brand/15 bg-brand-soft/45 p-5 shadow-sm sm:p-6'>
      <div className='grid gap-5 sm:grid-cols-[9rem_1fr] sm:items-center'>
        <div className='sm:border-r sm:border-brand-line sm:pr-6'>
          <p className='text-4xl font-bold tracking-tight text-brand-dark'>
            {publicationCount.toLocaleString('en-CA')}
          </p>
          <p className='mt-1 text-base font-medium text-slate-600'>
            Publications
          </p>
        </div>
        <p className='max-w-2xl text-base leading-7 text-slate-700'>
          {heroContent.publicationBlurb}
        </p>
      </div>

      <div className='mt-6 border-t border-brand-line pt-5'>
        <TreemapViews views={publicationViews} />
      </div>
    </div>
  </section>
)

export default PublicationHighlight
