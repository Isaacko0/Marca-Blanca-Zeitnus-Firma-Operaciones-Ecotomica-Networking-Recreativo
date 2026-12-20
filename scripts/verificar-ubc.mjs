import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildSyntheticExperiments } from './ubc-modelos.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
// Base de esta propuesta: conservar la comparación también después del commit.
const base = '47f4d61e38f5b94c0ab2fef79ea752856b5db499'
const read = path => readFileSync(resolve(root, path), 'utf8')
const checks = []
function check(name, verify) { verify(); checks.push({ name, status: 'pass' }) }
const provenance = JSON.parse(read('docs/capital_basico_universal_fuentes.json'))
const sources = provenance.fuentes
const ids = new Set(sources.map(source => source.id))
const notes = provenance.notas
check('el JSON de escenarios coincide exactamente con el cálculo determinista', () => {
  assert.deepEqual(JSON.parse(read('docs/ubc_escenarios_sinteticos.json')), buildSyntheticExperiments())
})
check('las 47 notas están inventariadas una sola vez y en orden', () => {
  assert.deepEqual(notes.map(note => note.nota), Array.from({ length: 47 }, (_, i) => i + 1))
})
check('IDs de fuentes únicos y evidencias de notas sin referencias huérfanas', () => {
  assert.equal(ids.size, sources.length)
  for (const note of notes) for (const id of note.evidencia_relacionada) assert.ok(ids.has(id), `${note.nota}: ${id}`)
})
check('los totales de cobertura son recuentos reales, no fuentes certificadas', () => {
  assert.equal(provenance.estadisticas.notas_inventariadas, notes.length)
  assert.equal(provenance.estadisticas.registros_de_consulta, sources.length)
  assert.equal(provenance.estadisticas.urls_literales_distintas_en_registros, new Set(sources.map(s => s.url_consultada_literal)).size)
  assert.equal(provenance.estadisticas.registros_con_segunda_comprobacion_parent, sources.filter(s => s.comprobacion_directa_parent).length)
  const counts = {}
  for (const note of notes) counts[note.cobertura] = (counts[note.cobertura] ?? 0) + 1
  assert.deepEqual(counts, provenance.estadisticas.cobertura_notas)
})
check('cada registro conserva URL, estado y límite sin normalizar tokens', () => {
  for (const source of sources) {
    assert.equal(typeof source.url_consultada_literal, 'string')
    assert.ok(/^https?:\/\//.test(source.url_consultada_literal), source.id)
    assert.ok(source.estado_reportado, source.id)
    assert.ok(Object.hasOwn(source, 'limites'), source.id)
  }
  for (const note of notes) { assert.ok(note.limites); assert.ok(Array.isArray(note.tokens_url_literales)) }
})
check('autoría, fecha y alcance no confunden una byline con propiedad intelectual', () => {
  assert.deepEqual(provenance.ensayo.autores_citation, ['Nicolas Berggruen', 'Nathan Gardels'])
  assert.equal(provenance.ensayo.publicacion, '2025-12-11')
  assert.equal(provenance.ensayo.byline_cms_separada, 'Matty Smith')
  assert.ok(provenance.pendientes_criticos.length)
})
const newDocs = ['docs/capital_basico_universal_integration.md', 'docs/capital_basico_universal_modelos.md', 'openspec/specs/alrac-capital-basico-universal.md']
check('los enlaces relativos de los documentos nuevos apuntan a archivos existentes', () => {
  for (const doc of newDocs) {
    for (const match of read(doc).matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
      const href = match[1]
      if (/^(https?:|mailto:|#)/.test(href)) continue
      const path = decodeURIComponent(href.split('#')[0])
      assert.ok(existsSync(resolve(root, dirname(doc), path)), `${doc}: ${href}`)
    }
  }
})
check('los enlaces locales añadidos en índices y briefs también existen', () => {
  const files = ['README.md', 'BRIEF_EXHAUSTIVO_HSCSG_COSATECA_OS.md', 'docs/BRIEFS_INDEX.md', 'docs/ATTRIBUTIONS.md', 'openspec/specs/SPEC_INDEXER.md']
  for (const file of files) {
    const diff = execFileSync('git', ['diff', '--unified=0', base, '--', file], { cwd: root, encoding: 'utf8' })
    const added = diff.split('\n').filter(line => line.startsWith('+') && !line.startsWith('+++')).join('\n')
    for (const match of added.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
      const href = match[1]
      if (/^(https?:|mailto:|#)/.test(href)) continue
      assert.ok(existsSync(resolve(root, dirname(file), decodeURIComponent(href.split('#')[0]))), `${file}: ${href}`)
    }
  }
})
check('la spec conserva límites y requisitos R1 a R10 sin declarar un fondo implementado', () => {
  const spec = read('openspec/specs/alrac-capital-basico-universal.md')
  assert.ok(spec.startsWith('---\n'))
  for (const key of ['transducesFrom:', 'functor:', 'transducesTo:', 'verification:', 'harmony: null', 'kappa: null']) assert.ok(spec.includes(key), key)
  assert.deepEqual([...spec.matchAll(/^### R(\d+) /gm)].map(m => Number(m[1])), Array.from({ length: 10 }, (_, i) => i + 1))
  assert.ok(spec.includes('status: propuesta-arquitectonica-no-operativa'))
})
check('no se cambiaron runtime, manifiestos o dependencias del producto', () => {
  const paths = ['src', 'package.json', 'package-lock.json', 'vite.config.ts']
  assert.equal(execFileSync('git', ['diff', '--name-only', base, '--', ...paths], { cwd: root, encoding: 'utf8' }).trim(), '')
  assert.equal(execFileSync('git', ['ls-files', '--others', '--exclude-standard', '--', ...paths], { cwd: root, encoding: 'utf8' }).trim(), '')
})
console.log(JSON.stringify({ schema: 'hscsg-ubc-local-checks-v1', checks, passed: checks.length, scope: 'Integridad documental y metodológica local; no verificación de todos los enlaces externos, legalidad o efectos económicos.' }, null, 2))
