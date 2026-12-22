/** SPP/0.2 · modelo de revisión de un expediente, no una caja ni un libro de pagos. */
import { simularVirginia, type Corte } from './virginiaPose'

type Partida = { id: string; clase: 'insumo' | 'trabajo' | 'reserva'; base: number; evitado: number; vence: number }
type Prestacion = {
  obligacion: string; hecho: string; partida: string; proveedor: string; dia: number
  via: 'CLC' | 'RIF'; fase: 'promesa' | 'presentada' | 'entregada' | 'aceptada' | 'extinguida'
  aceptadaPor: string; constancia: string; sustitucion: number; costeCumplir: number
}
type Recibo = { id: string; dia: number; origen: 'cuota' | 'patrocinio'; emisor: string;
  centavos: number; conciliado: boolean; condicionado: boolean }
export type ExpedienteSPP = {
  mision: string; actor: string; necesidad: Partida[]
  acuerdo: { dia: number; confirmado: boolean; salidaProtegida: boolean; cuidados: boolean; objetado: boolean }
  desafio: { hitos: number; revisados: number }
  compromisos: Prestacion[]; produccion: Corte
  evidencia: { revisor: string; funciona: boolean; dano: boolean; retorno: 'pendiente' | 'compatible' | 'sin-circuito' | 'veto' }
  conciliacion: Recibo[]
}
function exigir(v: boolean, por = 'Dominio inválido'): asserts v { if (!v) throw new Error(por) }
function nat(n: number, tope = Number.MAX_SAFE_INTEGER) {
  exigir(Number.isSafeInteger(n) && n >= 0 && n <= tope); return n
}
function id(s: string) { exigir(typeof s === 'string' && /^[A-Z][A-Z0-9_-]{0,31}$/.test(s)); return s }
function forma(o: object, claves: string) {
  exigir(!!o && Object.getPrototypeOf(o) === Object.prototype && Object.keys(o).sort().join(' ') === claves.split(' ').sort().join(' '), 'Campos ajenos o ausentes')
}
function opciones(...xs: boolean[]) { for (const x of xs) exigir(typeof x === 'boolean') }
function alta(ids: Set<string>, k: string) { exigir(!ids.has(id(k)), 'Duplicidad en el expediente'); ids.add(k) }
function lote(xs: readonly unknown[]) { exigir(Array.isArray(xs) && xs.length <= 10000) }

/** Una obligación indivisible por partida. Las ayudas parciales requieren partidas disjuntas previas.
 * Un coste de cumplimiento es adicional a los costes comerciales y se imputa al día declarado. */
export function corteSPP(x: ExpedienteSPP) {
  forma(x, 'mision actor necesidad acuerdo desafio compromisos produccion evidencia conciliacion')
  const { acuerdo: a, desafio: d, evidencia: e, produccion: c } = x
  forma(a, 'dia confirmado salidaProtegida cuidados objetado'); forma(d, 'hitos revisados')
  forma(e, 'revisor funciona dano retorno'); opciones(a.confirmado, a.salidaProtegida, a.cuidados, a.objetado, e.funciona, e.dano)
  exigir(['pendiente', 'compatible', 'sin-circuito', 'veto'].includes(e.retorno))
  const v = simularVirginia(c)
  exigir(id(x.mision) === c.mision); id(x.actor); nat(a.dia, c.dia); nat(d.revisados, d.hitos); exigir(nat(d.hitos) > 0)
  lote(x.necesidad); lote(x.compromisos); lote(x.conciliacion)
  const partes = new Set([x.actor, ...c.aportes.map(t => t.actor), ...c.servicios.map(t => t.pagador)])
  const ids = new Set(c.servicios.map(s => s.id))
  for (const p of c.aportes) { alta(ids, p.hecho); alta(ids, p.evidencia) }
  for (const y of [...c.servicios, ...c.aportes]) exigir(y.dia >= a.dia, 'Actividad anterior al acuerdo')
  const cuota = v.actores.find(t => t.id === x.actor)?.monto ?? 0
  const bloqueos = [...v.bloqueos]
  if (!a.confirmado || !a.salidaProtegida || !a.cuidados || a.objetado) bloqueos.push('acuerdo o cuidados')
  if (d.revisados < d.hitos || !e.funciona) bloqueos.push('hito incompleto')
  if (e.dano || e.retorno === 'veto') bloqueos.push('daño o veto')
  if (v.pendiente || v.deficit) bloqueos.push('producción no conciliada')
  const calendario = new Map<number, bigint>()
  function anotar(dia: number, salida: number) {
    calendario.set(dia, (calendario.get(dia) ?? 0n) + BigInt(salida))
  }
  const rubros = new Map<string, Partida>(), usados = new Set<string>()
  let base = 0, evitado = 0, especie = 0, cumplir = 0, pendientes = 0, trabajo = 0
  for (const r of x.necesidad) {
    forma(r, 'id clase base evitado vence'); alta(ids, r.id); rubros.set(r.id, r)
    exigir(['insumo', 'trabajo', 'reserva'].includes(r.clase) && nat(r.base) > 0 && nat(r.vence) >= a.dia)
    nat(r.evitado, r.base); exigir(r.clase === 'insumo' || r.evitado === 0, 'No recortar trabajo o reserva')
    if (r.clase === 'trabajo') trabajo = nat(trabajo + r.base)
    base = nat(base + r.base); evitado = nat(evitado + r.evitado); anotar(r.vence, r.base - r.evitado)
  }
  exigir(trabajo > 0, 'Se requiere remuneración objetivo')
  for (const p of x.compromisos) {
    forma(p, 'obligacion hecho partida proveedor dia via fase aceptadaPor constancia sustitucion costeCumplir')
    alta(ids, p.obligacion); alta(ids, p.hecho); alta(ids, p.constancia); alta(usados, p.partida)
    const r = rubros.get(p.partida)
    exigir(!!r && r.clase === 'insumo' && (p.via === 'CLC' || p.via === 'RIF'))
    exigir(nat(p.dia, c.dia) >= a.dia && nat(p.sustitucion, r.base - r.evitado) > 0)
    exigir(['promesa', 'presentada', 'entregada', 'aceptada', 'extinguida'].includes(p.fase))
    exigir(id(p.proveedor) !== x.actor && !c.servicios.some(z => z.pagador === p.proveedor))
    partes.add(p.proveedor)
    if (p.fase === 'aceptada' || p.fase === 'extinguida') exigir(p.aceptadaPor === x.actor)
    else exigir(p.aceptadaPor === '')
    cumplir = nat(cumplir + nat(p.costeCumplir)); anotar(p.dia, p.costeCumplir)
    if (p.fase === 'extinguida' && p.dia <= r.vence) {
      especie = nat(especie + p.sustitucion); anotar(r.vence, -p.sustitucion)
    } else pendientes++
  }
  if (pendientes) bloqueos.push('obligación abierta o tardía')
  let personal = 0, patrocinio = 0, restringido = 0
  const ultima = Math.max(a.dia, ...c.servicios.map(s => s.dia), ...c.aportes.map(t => t.dia))
  for (const t of x.conciliacion) {
    forma(t, 'id dia origen emisor centavos conciliado condicionado'); alta(ids, t.id); opciones(t.conciliado, t.condicionado)
    exigir(nat(t.centavos) > 0 && nat(t.dia, c.dia) >= a.dia && (t.origen === 'cuota' || t.origen === 'patrocinio'))
    exigir(id(t.emisor) !== x.actor && !c.aportes.some(z => z.actor === t.emisor) && !c.servicios.some(z => z.pagador === t.emisor))
    exigir(!x.compromisos.some(p => p.proveedor === t.emisor)); partes.add(t.emisor)
    if (!t.conciliado || t.condicionado) { restringido = nat(restringido + t.centavos); continue }
    if (t.origen === 'cuota') {
      exigir(t.dia >= ultima, 'Abono anterior a la producción'); personal = nat(personal + t.centavos, cuota)
    } else patrocinio = nat(patrocinio + t.centavos)
    anotar(t.dia, -t.centavos)
  }
  exigir(!partes.has(id(e.revisor)), 'Conflicto de interés')
  if (restringido) bloqueos.push('fondos restringidos')
  const ajustado = base - evitado, efectivo = nat(personal + patrocinio)
  const requerido = nat(ajustado - especie + cumplir), netoEspecie = especie - cumplir
  const brecha = requerido - efectivo, cobertura = nat(efectivo + especie) - cumplir
  let cursor = 0n, pico = 0n
  for (const [, salida] of [...calendario].sort(([p], [q]) => p - q)) {
    cursor += salida; if (pico < cursor) pico = cursor
  }
  exigir(cursor === BigInt(brecha))
  return { mision: x.mision, base, evitado, ajustado, trabajo, especie, cumplir, netoEspecie, pendientes,
    cuota, personal, patrocinio, restringido, efectivo, requerido, brecha, pico: nat(Number(pico)),
    carComercial: personal / ajustado, carCaja: efectivo / ajustado, carMixto: cobertura / ajustado,
    compatible: bloqueos.length === 0 && brecha <= 0 && pico === 0n && personal > 0,
    bloqueos, declaracionPoSE: e.retorno, pagoAutorizado: false as const, validacionTerritorial: null }
}

export type Intercambio = { folio: string; de: string; a: string; tq: number; bilateral: boolean; global: boolean }
/** Libro de prueba cerrado, apertura cero. No usa la escala, el código o una cuenta de RIF. */
export function ensayoTQ(xs: readonly Intercambio[]) {
  lote(xs); const vistos = new Set<string>(), saldos = new Map<string, number>()
  const rutas: string[] = []
  for (const y of xs) {
    forma(y, 'folio de a tq bilateral global'); alta(vistos, y.folio); opciones(y.bilateral, y.global)
    exigir(id(y.de) !== id(y.a) && nat(y.tq, 500) > 0 && (y.bilateral || y.global))
    const de = (saldos.get(y.de) ?? 0) - y.tq, a = (saldos.get(y.a) ?? 0) + y.tq
    exigir(de >= -500 && a <= 500, 'Límite individual')
    saldos.set(y.de, de); saldos.set(y.a, a); rutas.push(y.bilateral ? 'bilateral' : 'global')
  }
  exigir([...saldos.values()].reduce((s, n) => s + n, 0) === 0)
  return { rutas, saldos: [...saldos], asientoReal: false as const }
}

export type Recurso = { id: string; peso: number; demanda: number; critico: boolean;
  ofertas: { nodo: string; util: number; reservaLocal: number }[] }
/** Unidades homogéneas sólo dentro de un recurso. Cada oferta se dedica exclusivamente a este conjunto. */
export function pruebaFederada(items: readonly Recurso[], replicada: boolean, continuidad: boolean, ganancia: number, retirar?: string) {
  lote(items); opciones(replicada, continuidad); exigir(Number.isSafeInteger(ganancia))
  if (retirar !== undefined) id(retirar)
  const ids = new Set<string>(), faltan: string[] = [], conocidas = new Set<string>()
  let num = 0n, den = 0n, completa = true
  for (const r of items) {
    forma(r, 'id peso demanda critico ofertas'); alta(ids, r.id); opciones(r.critico); lote(r.ofertas)
    exigir(nat(r.peso) > 0 && nat(r.demanda) > 0)
    const nodos = new Set<string>(); let q = 0
    for (const o of r.ofertas) {
      forma(o, 'nodo util reservaLocal'); alta(nodos, o.nodo); conocidas.add(o.nodo)
      nat(o.reservaLocal, nat(o.util))
      if (o.nodo !== retirar) q = nat(q + (o.util - o.reservaLocal))
    }
    if (q < r.demanda) { completa = false; if (r.critico) faltan.push(r.id) }
    num += BigInt(r.peso) * (1000000n * BigInt(Math.min(q, r.demanda)) / BigInt(r.demanda))
    den += BigInt(r.peso)
  }
  exigir(den > 0n && (retirar === undefined || conocidas.has(retirar)))
  return { capf: Number(num / den) / 1000000, faltan, completa,
    compatible: completa && replicada && continuidad && ganancia > 0, verificada: false as const }
}
