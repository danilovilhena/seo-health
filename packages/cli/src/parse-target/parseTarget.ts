import { normalizeUrl } from './normalizeUrl.js'
import { portToUrl } from './portToUrl.js'
import { TargetParseError } from './TargetParseError.js'

/** The mode a target resolves to. See CONTEXT.md for the terms. */
export type TargetMode = 'site' | 'page'

export interface ParsedTarget {
  mode: TargetMode
  urls: string[]
}

/**
 * Turn the CLI target argument into URLs and a mode.
 *
 * - A bare port number means a local dev server: `3000` -> `http://localhost:3000` (Site mode).
 * - One URL -> Site mode.
 * - A comma-separated list -> Page mode, only those URLs.
 * - A missing scheme defaults to `https://`, or `http://` for local hosts.
 */
export const parseTarget = (input: string): ParsedTarget => {
  const trimmed = input.trim()
  if (trimmed === '') {
    throw new TargetParseError(
      'The target is empty. Give a URL, a port number, or a comma-separated URL list.',
    )
  }

  if (/^\d+$/.test(trimmed)) {
    return { mode: 'site', urls: [portToUrl(trimmed)] }
  }

  const parts = trimmed
    .split(',')
    .map((part) => part.trim())
    .filter((part) => part !== '')
  if (parts.length === 0) {
    throw new TargetParseError(`"${input}" contains no URLs.`)
  }

  const urls = parts.map(normalizeUrl)
  return parts.length === 1 ? { mode: 'site', urls } : { mode: 'page', urls }
}
