import { addScheme } from './addScheme.js'
import { TargetParseError } from './TargetParseError.js'

export const normalizeUrl = (raw: string): string => {
  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : addScheme(raw)
  let url: URL
  try {
    url = new URL(withScheme)
  } catch {
    throw new TargetParseError(`"${raw}" is not a valid URL.`)
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new TargetParseError(
      `"${raw}" uses ${url.protocol.slice(0, -1)}, but only http and https work.`,
    )
  }
  return url.href
}
