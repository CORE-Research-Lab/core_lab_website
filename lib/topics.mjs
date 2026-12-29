/**
 * What the papers are about, for the homepage's topic map and the publications
 * page's topic filter. Semantic Scholar supplies no usable keywords, so a paper
 * belongs to a topic when its title or abstract matches the topic's pattern. A
 * paper can have several topics, or none.
 *
 * Both pages read topics from here, so a node on the map and the list it opens
 * always hold the same papers.
 */
export const topicThemes = [
  { key: 'ai', label: 'AI and applications' },
  { key: 'computing', label: 'Computing topics' },
  { key: 'learning', label: 'Learning and assessment' },
  { key: 'people', label: 'People and wellbeing' },
  { key: 'methods', label: 'Research methods' },
]

const topics = [
  { name: 'Artificial Intelligence', theme: 'ai', pattern: /\bAI\b|artificial intelligence|genai|\bllms?\b|language models?\b|chatgpt|\bgpt-|machine learning|deep learning|neural network/i },
  { name: 'Prompting', theme: 'ai', pattern: /\bprompting\b|prompt engineering|prompt problem/i },
  { name: 'AI Tutors', theme: 'ai', pattern: /chatbot|\btutor|conversational agent/i },
  { name: 'Personalization', theme: 'ai', pattern: /personali[sz]/i },
  { name: 'Intro Programming', theme: 'computing', pattern: /introductory programming|\bcs1\b|novice programmer|introductory (computer science|computing)/i },
  { name: 'Databases & SQL', theme: 'computing', pattern: /\bsql\b|\bdatabases?\b|er diagram/i },
  { name: 'Visualization', theme: 'computing', pattern: /visuali[sz]/i },
  { name: 'String Algorithms', theme: 'computing', pattern: /lyndon|distinct squares/i },
  { name: 'Feedback', theme: 'learning', pattern: /\bfeedback/i },
  { name: 'Assessment', theme: 'learning', pattern: /\bassessments?\b|\bexams?\b|\bgrading/i },
  { name: 'Reflection', theme: 'learning', pattern: /\breflection|\breflective|reflexiv/i },
  { name: 'Mastery Learning', theme: 'learning', pattern: /mastery/i },
  { name: 'Academic Integrity', theme: 'learning', pattern: /integrity|dishonesty|plagiaris|code detection|detecting genai|misconduct/i },
  { name: 'Equity & Belonging', theme: 'people', pattern: /belonging|inclusion\b|equit|women|\bgender|non-native|underrepresented/i },
  { name: 'Motivation', theme: 'people', pattern: /\bmotivation|self-efficacy|expectancy/i },
  { name: 'Mental Health', theme: 'people', pattern: /mental health|depression|well-?being|mindfulness|stress reappraisal/i },
  { name: 'Experiments', theme: 'methods', pattern: /randomi[sz]ed|\brct\b|field experiment|a\/b test|adaptive experiment/i },
  { name: 'Replication', theme: 'methods', pattern: /\breplicat/i },
]

/**
 * Corrections for papers the patterns get wrong, keyed by DOI:
 * `'10.1145/…': { add: ['Feedback'], remove: ['Assessment'] }`.
 */
// Each of these mentions AI or machine learning only in passing.
const topicOverrides = {
  // VoiceEx: Voice Submission System for Interventions in Education
  '10.1145/3587103.3595284': { remove: ['Artificial Intelligence'] },
  // A Case Study in Opportunities for Adaptive Experiments to Enable Rapid Continuous Improvement
  '10.1145/3545947.3576225': { remove: ['Artificial Intelligence'] },
  // Opportunities for Adaptive Experiments to Enable Continuous Improvement in Computer Science Education
  '10.1145/3660650.3660659': { remove: ['Artificial Intelligence'] },
  // Curriculum Analysis for Data Systems Education
  '10.1145/3649405.3659529': { remove: ['Artificial Intelligence'] },
  // Bridging Prerequisite Gaps: When, How, and How Much?
  '10.1145/3770762.3772516': { remove: ['Artificial Intelligence'] },
}

/** The names of every topic a publication belongs to. */
export const getPublicationTopics = (publication) => {
  const text = `${publication?.title || ''} ${publication?.abstract || ''}`
  const { add = [], remove = [] } = topicOverrides[publication?.doi] || {}

  return topics
    .filter(({ name, pattern }) => add.includes(name) || (pattern.test(text) && !remove.includes(name)))
    .map(({ name }) => name)
}

/** One bucket per topic with any papers, largest first. Buckets overlap. */
export const summarisePublicationTopics = (publications) => {
  const buckets = new Map(topics.map(({ name, theme }) => [name, { name, theme, count: 0, publications: [] }]))

  for (const publication of publications) {
    for (const name of getPublicationTopics(publication)) {
      const bucket = buckets.get(name)
      bucket.count += 1
      bucket.publications.push(publication)
    }
  }

  return [...buckets.values()]
    .filter(bucket => bucket.count > 0)
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
}

/** Pairs of topics with at least `minShared` papers in common, as bucket indexes. */
export const linkTopics = (buckets, minShared) =>
  buckets.flatMap((bucket, source) =>
    buckets.slice(source + 1).flatMap((other, offset) => {
      const shared = bucket.publications.filter(publication => other.publications.includes(publication)).length
      return shared >= minShared ? [{ source, target: source + 1 + offset, shared }] : []
    })
  )
