import type { Severity } from '../types.js'

/**
 * A failed error costs its full weight. Warnings and infos cost less.
 * These values are the starting point agreed in the design session;
 * they will be tuned against real sites.
 */
export const SEVERITY_FACTOR: Record<Severity, number> = {
  error: 1,
  warning: 0.4,
  info: 0.1,
}
