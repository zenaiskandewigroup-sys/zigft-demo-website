import { clientConfig } from '@/data/clientConfig'

export const projects = clientConfig.projects.items
export function getProject(slug: string) { return projects.find((project) => project.slug === slug) }
export function getProjectSlugs() { return projects.map((project) => project.slug) }
