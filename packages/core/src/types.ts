/** How bad a failed check is. */
export type Severity = 'error' | 'warning' | 'info'

/** The outcome of one check against one page or against the site. */
export type FindingStatus = 'pass' | 'fail' | 'not-run'

/** A single check result, ready for scoring. */
export interface CheckResult {
  checkId: string
  severity: Severity
  /** Relative importance of the check inside its category. Must be > 0. */
  weight: number
  status: FindingStatus
}

/** A category's contribution to the health score. */
export interface CategoryScoreInput {
  /** 0 to 100, or null when no check in the category ran. */
  score: number | null
  /** Relative importance of the category in the health score. Must be > 0. */
  weight: number
}
