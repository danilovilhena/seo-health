import { LOCAL_HOSTS } from './localHosts.js'

export const addScheme = (raw: string): string => {
  // The anchored pattern always matches (possibly the empty string).
  const host = (/^[^/:?#]*/.exec(raw) as RegExpExecArray)[0]
  const scheme = LOCAL_HOSTS.has(host.toLowerCase()) ? 'http' : 'https'
  return `${scheme}://${raw}`
}
