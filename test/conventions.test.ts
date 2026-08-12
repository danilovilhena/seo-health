import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Repo conventions, enforced as tests:
 *
 * 1. Source files live in `packages/<pkg>/src`, tests in a parallel
 *    `packages/<pkg>/test` tree with the same folder structure.
 * 2. One function per file.
 * 3. Arrow style: `const name = () => {}`, never `function name() {}`.
 *
 * The function checks are line-based heuristics, deliberately simple.
 * If they ever misfire on a legitimate file, sharpen the pattern here.
 */

const rootDir = path.resolve(import.meta.dirname, '..')
const packagesDir = path.join(rootDir, 'packages')

const walk = (dir: string): string[] => {
  if (!existsSync(dir)) return []
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    return entry.isDirectory() ? walk(full) : [full]
  })
}

const isCode = (file: string): boolean => /\.(ts|tsx)$/.test(file) && !file.endsWith('.d.ts')

const packages = readdirSync(packagesDir)
const srcFiles = packages.flatMap((pkg) => walk(path.join(packagesDir, pkg, 'src')).filter(isCode))
const testFiles = packages.flatMap((pkg) =>
  walk(path.join(packagesDir, pkg, 'test')).filter(isCode),
)

const exportedFunctionBindings = (file: string): Array<{ binding: string; pkg: string }> => {
  if (path.basename(file).startsWith('index.')) return []
  const pkg = path.relative(packagesDir, file).split(path.sep)[0] as string
  return readFileSync(file, 'utf8')
    .split('\n')
    .flatMap((line) => {
      const binding = /^export const ([\w$]+)\s*=\s*(?:async\s*)?\(/.exec(line)?.[1]
      return binding === undefined ? [] : [{ binding, pkg }]
    })
}

const FUNCTION_DECLARATION = /^\s*(export\s+)?(default\s+)?(async\s+)?function\b/
const ARROW_BINDING = /^(export\s+)?const\s+[\w$]+\s*=\s*(async\s*)?(\(|[\w$]+\s*=>)/

describe('test layout', () => {
  it('keeps test files out of src/', () => {
    const strays = srcFiles.filter((file) => /\.test\.(ts|tsx)$/.test(file))
    expect(strays).toEqual([])
  })

  it('mirrors the src structure: every test file has a matching src file', () => {
    const orphans = testFiles
      .filter((file) => /\.test\.(ts|tsx)$/.test(file))
      .filter((file) => {
        const relative = path.relative(packagesDir, file).replace('/test/', '/src/')
        const base = relative.replace(/\.test\.(ts|tsx)$/, '')
        return (
          !existsSync(path.join(packagesDir, `${base}.ts`)) &&
          !existsSync(path.join(packagesDir, `${base}.tsx`))
        )
      })
    expect(orphans).toEqual([])
  })
})

describe('function style', () => {
  it('uses const arrow functions, never function declarations', () => {
    const offenders = srcFiles.filter((file) =>
      readFileSync(file, 'utf8')
        .split('\n')
        .some((line) => FUNCTION_DECLARATION.test(line)),
    )
    expect(offenders).toEqual([])
  })

  it('declares at most one function per file', () => {
    const offenders = srcFiles.filter((file) => {
      const bindings = readFileSync(file, 'utf8')
        .split('\n')
        .filter((line) => ARROW_BINDING.test(line))
      return bindings.length > 1
    })
    expect(offenders).toEqual([])
  })
})

describe('shared package boundary', () => {
  it('never repeats an exported function name across packages', () => {
    const packagesOfBinding = new Map<string, Set<string>>()
    for (const { binding, pkg } of srcFiles.flatMap(exportedFunctionBindings)) {
      const owners = packagesOfBinding.get(binding) ?? new Set()
      owners.add(pkg)
      packagesOfBinding.set(binding, owners)
    }
    const duplicates = [...packagesOfBinding]
      .filter(([, owners]) => owners.size > 1)
      .map(([binding, owners]) => `${binding} (${[...owners].join(' and ')})`)
    expect(duplicates).toEqual([])
  })

  it('keeps shared at the bottom of the dependency graph', () => {
    const sharedFiles = srcFiles.filter((file) =>
      file.startsWith(path.join(packagesDir, 'shared') + path.sep),
    )
    const offenders = sharedFiles.filter((file) =>
      readFileSync(file, 'utf8').includes('@seo-health/'),
    )
    expect(offenders).toEqual([])
  })
})
