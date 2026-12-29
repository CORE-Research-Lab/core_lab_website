import { flattenPublications } from '@/lib/publications.mjs'

export const countPapers = (project) => flattenPublications(project.publications || {}).length
export const countPeople = (project) => Object.values(project.people).flat().length
