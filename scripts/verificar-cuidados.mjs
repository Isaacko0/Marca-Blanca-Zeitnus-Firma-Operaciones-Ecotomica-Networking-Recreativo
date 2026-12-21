// Verificación local: Node 24, sin red ni paquetes externos. No acredita efectos reales.
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { experimento } from './ensayo-cuidados.mjs'
import { balance, banda, reconstruir } from '../src/core/lib/acuerdosDeCuidado.ts'

const file = path => new URL('../' + path, import.meta.url)
const read = path => readFileSync(file(path), 'utf8').replaceAll('\r\n', '\n')
const json = path => JSON.parse(read(path))
const passed = []
function check(name, fn) { fn(); passed.push(name) }
const x = experimento()
const doc = read('docs/regen_good_roots_integration.md')
const fuentes = json('docs/regen_good_roots_fuentes.json')
const spec = read('openspec/specs/alrac-acuerdos-de-cuidado.md')
check('JSON de referencia reproducible', () => {
  assert.equal(read('docs/ensayo_cuidados.json'), JSON.stringify(x, null, 2) + '\n')
  assert.equal(x.sintetico, true)
  assert.equal(x.referencia.length, 8)
  assert.equal(x.panel.length, 32)
})
check('R7 · recuento alternativo por intersección, sin transiciones', () => {
  const nombres = new Set([''])
  for (const id of 'ABCD') for (const grupo of [...nombres]) nombres.add(grupo + id)
  const unica = new Set()
  for (const p of x.panel) {
    assert.ok(nombres.has(p.disponibles) && ['par', 'doble'].includes(p.regla))
    unica.add(p.regla + '/' + p.disponibles)
    let T = 0, TP = 0, FP = 0, atestaciones = 0, pendientes = 0, sinDeclarar = 0
    const q = p.regla === 'par' ? 1 : 2
    for (const relato of x.referencia) {
      const { minutos, ocurrio, titular, pares } = relato
      if (ocurrio) T += minutos
      if (pares === null) { if (ocurrio) sinDeclarar += minutos; continue }
      const elegibles = new Set(pares)
      assert.ok(!elegibles.has(titular))
      const apoyos = [...p.disponibles].filter(a => elegibles.has(a)).length
      atestaciones += Math.min(apoyos, q)
      if (apoyos < q) pendientes++
      else if (ocurrio) TP += minutos
      else FP += minutos
    }
    assert.equal(T, 300)
    assert.deepEqual(p, { disponibles: p.disponibles, regla: p.regla, reales: T, sinDeclarar, reconocidosReales: TP,
      falsos: FP, omitidos: T - TP, totalVisible: TP + FP, pendientes, atestaciones,
      cobertura: TP / T, precision: TP + FP === 0 ? null : TP / (TP + FP) })
  }
  assert.equal(unica.size, 32)
})
check('R7 · sensibilidad, coste y excepciones', () => {
  const caidas = []
  let menos = 0, masPreciso = 0
  for (const a of x.panel.filter(p => p.regla === 'par')) {
    const b = x.panel.find(p => p.disponibles === a.disponibles && p.regla === 'doble')
    assert.ok(b.cobertura <= a.cobertura && b.falsos <= a.falsos)
    if (b.cobertura < a.cobertura) menos++
    if (b.precision !== null && b.precision < a.precision) caidas.push(a.disponibles)
    if (b.precision !== null && b.precision > a.precision) masPreciso++
    if (a.disponibles === 'AC') assert.deepEqual([a.totalVisible, a.omitidos, a.falsos], [300, 60, 60])
    if (a.disponibles === 'ABCD') assert.deepEqual([b.omitidos - a.omitidos, a.falsos - b.falsos, b.atestaciones - a.atestaciones], [90, 60, 4])
  }
  assert.deepEqual([menos, masPreciso, caidas.sort()], [15, 8, ['ABD', 'BD']])
})
check('Tabla publicada concuerda con el ensayo', () => {
  const porc = n => n === null ? '—' : Number((100 * n).toFixed(1)).toString().replace('.', ',') + ' %'
  for (const p of x.panel.filter(p => ['ABCD', 'AC', 'BD', ''].includes(p.disponibles))) {
    const cols = [p.disponibles || 'Nadie', p.regla === 'par' ? 1 : 2, p.reconocidosReales, p.falsos,
      p.omitidos, p.totalVisible, porc(p.cobertura), porc(p.precision), p.atestaciones]
    assert.ok(doc.includes('| ' + cols.join(' | ') + ' |'))
  }
})
check('R1–R6 · reproducción desde cada prefijo', () => {
  assert.equal(x.pasos.length, 17)
  assert.equal(x.diario.eventos.length, x.pasos.length)
  for (const [i, paso] of x.pasos.entries()) {
    const d = { ...x.diario, eventos: x.diario.eventos.slice(0, i + 1) }
    const { trazas, ...b } = balance(d)
    assert.deepEqual(b, paso.resumen)
    assert.equal(paso.banda, banda(d))
    assert.ok(trazas.every(t => !('znu' in t)))
    assert.equal(reconstruir(d).at(-1).estado, paso.estado)
  }
  const b = balance(x.diario)
  assert.deepEqual([b.minutos, b.sinCobertura, b.nochesReservadas, b.usm.recibidas], [65, 45, 3, 900])
  assert.equal(x.pasos[15].resumen.usm.recibidas, 0)
})
check('R8 · importaciones del motor y salida autónoma', () => {
  const motor = read('src/core/lib/acuerdosDeCuidado.ts')
  assert.deepEqual(motor.match(/^import .*$/gm), ["import type { ValueFlow } from '../state/types'"])
  assert.doesNotMatch(motor, /\b(?:fetch|XMLHttpRequest|WebSocket|localStorage|sessionStorage|eval|require)\b|import\s*\(/)
  const html = execFileSync(process.execPath, [fileURLToPath(new URL('./informe-cuidados.mjs', import.meta.url))], { encoding: 'utf8' })
  assert.doesNotMatch(html, /<(?:script|link|img|iframe)\b[^>]*\b(?:src|href)\s*=/i)
  assert.match(html, /default-src 'none'/)
  assert.deepEqual(JSON.parse(html.match(/<script type="application\/json" id="datos">(.*?)<\/script>/s)[1]), x)
})
check('Procedencia y límites de las consultas', () => {
  assert.equal(fuentes.base, '47f4d61e38f5b94c0ab2fef79ea752856b5db499')
  assert.equal(fuentes.fuentes.length, 30)
  for (const k of ['id', 'url']) assert.equal(new Set(fuentes.fuentes.map(s => s[k])).size, 30)
  for (const r of fuentes.fuentes) {
    assert.equal(new URL(r.url).protocol, 'https:')
    for (const k of ['autor', 'lectura', 'hallazgo', 'limite', 'uso']) assert.ok(r[k]?.trim())
  }
  assert.equal(fuentes.fuentes.filter(r => r.id.startsWith('S') && r.hallazgo.includes('500')).length, 6)
})
check('Contrato, limitaciones e índices', () => {
  for (let i = 1; i <= 8; i++) assert.ok(spec.includes('## R' + i + ' · '))
  for (const tag of ['harmony: null', 'kappa: null', 'autoMerge: false', 'sin piloto territorial']) assert.ok(spec.includes(tag))
  for (const path of ['README.md', 'BRIEF_EXHAUSTIVO_HSCSG_COSATECA_OS.md', 'docs/BRIEFS_INDEX.md',
    'docs/ATTRIBUTIONS.md', 'openspec/specs/SPEC_INDEXER.md', 'docs/regen_good_roots_integration.md', 'openspec/specs/alrac-acuerdos-de-cuidado.md']) {
    const text = read(path)
    if (!path.endsWith('regen_good_roots_integration.md')) assert.ok(text.includes('regen_good_roots_integration.md'))
    for (const [, href] of text.matchAll(/\]\(([^)]+)\)/g)) {
      if (/^(?:https?:|#)/.test(href)) continue
      if (path.endsWith('regen_good_roots_integration.md') || path.endsWith('alrac-acuerdos-de-cuidado.md') || /cuidad|regen_good_roots/i.test(href)) {
        assert.ok(existsSync(new URL(href, file(path))), path + ': ' + href)
      }
    }
  }
})
console.log(JSON.stringify({ comprobaciones: passed.length, passed, alcance: 'Ensayo sintético y coherencia documental local.' }, null, 2))
