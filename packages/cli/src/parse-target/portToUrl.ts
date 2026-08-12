import { TargetParseError } from './TargetParseError.js'

export const portToUrl = (raw: string): string => {
  const port = Number(raw)
  if (port < 1 || port > 65535) {
    throw new TargetParseError(`"${raw}" is not a valid port. Use 1 to 65535.`)
  }
  return `http://localhost:${port}`
}
