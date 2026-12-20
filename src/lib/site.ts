/** The site is served from a sub-folder on GitHub Pages. Must match basePath in next.config.ts. */
export const BASE_PATH = '/Portfolio-Website'
export const SITE_URL = 'https://joshv-13.github.io/Portfolio-Website'

export const EMAIL = 'joshdvisser@gmail.com'
export const LINKEDIN = 'https://www.linkedin.com/in/josh-visser/'
export const GITHUB = 'https://github.com/joshv-13'
export const RESUME = `${BASE_PATH}/Resume_JoshVisser.pdf`
export const PORTFOLIO_PDF = `${BASE_PATH}/Portfolio_JoshVisser.pdf`

/** "2026-11-06" to "November 2026" */
export function formatMonth(date?: string) {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-CA', { month: 'long', year: 'numeric', timeZone: 'UTC' })
}
