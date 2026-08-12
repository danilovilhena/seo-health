import { describe, expect, it } from 'vitest'
import { parseTarget } from '../../src/parse-target/parseTarget.js'
import { TargetParseError } from '../../src/parse-target/TargetParseError.js'

describe('parseTarget', () => {
  it('treats a bare number as a localhost port in Site mode', () => {
    expect(parseTarget('3000')).toEqual({ mode: 'site', urls: ['http://localhost:3000'] })
  })

  it('rejects a port outside 1 to 65535', () => {
    expect(() => parseTarget('0')).toThrow(TargetParseError)
    expect(() => parseTarget('65536')).toThrow(TargetParseError)
  })

  it('treats one URL as Site mode', () => {
    expect(parseTarget('https://example.com')).toEqual({
      mode: 'site',
      urls: ['https://example.com/'],
    })
  })

  it('treats a comma-separated list as Page mode', () => {
    expect(parseTarget('https://example.com/a, https://example.com/b')).toEqual({
      mode: 'page',
      urls: ['https://example.com/a', 'https://example.com/b'],
    })
  })

  it('defaults a missing scheme to https', () => {
    expect(parseTarget('example.com/pricing').urls).toEqual(['https://example.com/pricing'])
  })

  it('defaults a missing scheme to http for local hosts', () => {
    expect(parseTarget('localhost:3000').urls).toEqual(['http://localhost:3000/'])
    expect(parseTarget('127.0.0.1:8080/docs').urls).toEqual(['http://127.0.0.1:8080/docs'])
    expect(parseTarget('LOCALHOST').urls).toEqual(['http://localhost/'])
  })

  it('trims whitespace and ignores empty list entries', () => {
    expect(parseTarget('  https://example.com/a ,, https://example.com/b  ')).toEqual({
      mode: 'page',
      urls: ['https://example.com/a', 'https://example.com/b'],
    })
  })

  it('keeps a single-entry list with a trailing comma in Site mode', () => {
    expect(parseTarget('https://example.com,')).toEqual({
      mode: 'site',
      urls: ['https://example.com/'],
    })
  })

  it('rejects empty input', () => {
    expect(() => parseTarget('')).toThrow(TargetParseError)
    expect(() => parseTarget('   ')).toThrow(TargetParseError)
  })

  it('rejects a list that only contains separators', () => {
    expect(() => parseTarget(',,')).toThrow(TargetParseError)
  })

  it('rejects invalid URLs', () => {
    expect(() => parseTarget('https://')).toThrow(TargetParseError)
  })

  it('rejects non-http schemes', () => {
    expect(() => parseTarget('ftp://example.com')).toThrow(TargetParseError)
    expect(() => parseTarget('file:///etc/hosts')).toThrow(TargetParseError)
  })
})
