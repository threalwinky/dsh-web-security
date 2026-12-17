/**
 * dsh-web-security: a bundled skill provider for authorized web-security work.
 *
 * The provider walks the package's `skills/` tree, reads the YAML frontmatter
 * of every SKILL.md, and contributes the catalog through the DSH skill service.
 * Skill bodies stay on disk and are loaded on demand, so the provider offers
 * routing metadata without injecting every instruction file into the prompt.
 */
import { readFile, readdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const PROVIDER_NAME = 'dsh-web-security'
const SKILLS_ROOT = resolveBundledRoot('../skills')
const SKILL_RANK = 600
const SKILL_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

function resolveBundledRoot(relative) {
  try {
    return fileURLToPath(new URL(relative, import.meta.url))
  } catch {
    return undefined
  }
}

function readBlockScalar(lines, start, style) {
  const raw = []
  let index = start
  for (; index < lines.length; index += 1) {
    const line = lines[index]
    if (line.trim() === '') {
      raw.push('')
      continue
    }
    if (!/^[ \t]/.test(line)) break
    raw.push(line)
  }
  while (raw.length > 0 && raw[raw.length - 1] === '') raw.pop()
  const indents = raw.filter((line) => line !== '').map((line) => line.match(/^[ \t]*/)[0].length)
  const indent = indents.length > 0 ? Math.min(...indents) : 0
  const text = raw.map((line) => (line === '' ? '' : line.slice(indent)))
  if (style === '|') return { value: text.join('\n').trim(), next: index }
  const folded = text.map((line, i) => (line === '' ? '\n' : i === 0 ? line : ` ${line}`)).join('')
  return { value: folded.replace(/\n{3,}/g, '\n\n').trim(), next: index }
}

function parseFrontmatter(text) {
  const source = text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
  if (!source.startsWith('---')) return { meta: {}, body: source }
  const end = source.indexOf('\n---', 3)
  if (end === -1) return { meta: {}, body: source }
  const meta = {}
  const lines = source.slice(3, end).split('\n')
  for (let i = 0; i < lines.length; i += 1) {
    const match = lines[i].match(/^([A-Za-z0-9_-]+):[ \t]*(.*)$/)
    if (!match) continue
    const key = match[1]
    let value = match[2].trim()
    if (/^[|>][+-]?\d*$/.test(value)) {
      const block = readBlockScalar(lines, i + 1, value[0])
      meta[key] = block.value
      i = block.next - 1
      continue
    }
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1)
    }
    meta[key] = value
  }
  return { meta, body: source.slice(end + 4).replace(/^\n/, '') }
}

function throwIfAborted(control, options) {
  if (control.signal?.aborted) throw control.signal.reason ?? new Error('aborted')
  if (options?.signal?.aborted) throw options.signal.reason ?? new Error('aborted')
}

async function collect(root, control, options) {
  const candidates = []
  let complete = true
  if (!root) return { candidates, complete: false }

  async function walk(dir) {
    throwIfAborted(control, options)
    let entries
    try {
      entries = await readdir(dir, { withFileTypes: true })
    } catch {
      complete = false
      return
    }
    for (const entry of entries) {
      throwIfAborted(control, options)
      const path = join(dir, entry.name)
      if (entry.isDirectory()) {
        await walk(path)
        continue
      }
      if (entry.name !== 'SKILL.md') continue
      let text
      try {
        text = await readFile(path, 'utf8')
      } catch {
        complete = false
        continue
      }
      const { meta } = parseFrontmatter(text)
      const name = String(meta.name ?? '').trim()
      const description = String(meta.description ?? '').trim()
      if (!name || !description || !SKILL_NAME.test(name)) {
        complete = false
        continue
      }
      candidates.push({
        name,
        description,
        invocation: { modelInvocable: true, userInvocable: true },
        source: 'bundled',
        provider: PROVIDER_NAME,
        resourceBase: { kind: 'directory', path: dirname(path) },
        path,
        rank: SKILL_RANK,
        locator: path,
      })
    }
  }

  await walk(root)
  return { candidates, complete }
}

function createProvider(control) {
  return {
    name: PROVIDER_NAME,
    async list(options = {}) {
      throwIfAborted(control, options)
      const result = await collect(SKILLS_ROOT, control, options)
      throwIfAborted(control, options)
      return result
    },
    async get(candidate, options = {}) {
      throwIfAborted(control, options)
      if (!candidate?.path) return undefined
      let text
      try {
        text = await readFile(candidate.path, 'utf8')
      } catch (error) {
        if (error?.code === 'ENOENT') return undefined
        throw error
      }
      throwIfAborted(control, options)
      const { meta, body } = parseFrontmatter(text)
      if (String(meta.name ?? '').trim() !== candidate.name) return undefined
      return {
        name: candidate.name,
        description: String(meta.description ?? '').trim() || candidate.description,
        invocation: candidate.invocation,
        provider: PROVIDER_NAME,
        source: 'bundled',
        resourceBase: candidate.resourceBase,
        path: candidate.path,
        content: body,
      }
    },
  }
}

export const name = 'web-security-skills'
export const inject = ['skills']

export function apply(ctx) {
  ctx.effect(() => ctx.skills.registerProvider((control) => createProvider(control)))
}
