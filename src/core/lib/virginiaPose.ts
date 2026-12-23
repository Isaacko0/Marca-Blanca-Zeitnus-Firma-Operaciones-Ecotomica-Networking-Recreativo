/** Virginia × PoSE · VPR-01. Simulación pura. No es una orden de pago.
 * Centavos MXN, días discretos y puntuaciones de 0 a 10 000. */
type Circulo = 'C1' | 'C2' | 'C3' | 'C4'
const circulos: Circulo[] = ['C1', 'C2', 'C3', 'C4']
const porcentajes = [15, 20, 35, 30]
const pesos = [25, 20, 15, 15, 10, 10, 5]
export type ServicioExterno = {
  id: string; mision: string; dia: number; origen: 'servicio-externo'
  pagador: string; cobrado: number; devuelto: number; costo: number
  conciliado: boolean; entregado: boolean
}
export type Aporte = {
  hecho: string; evidencia: string; mision: string; dia: number
  actor: string; circulo: Circulo; revisor: string
  estado: 'revisado' | 'pendiente' | 'impugnado' | 'retirado'
  puntos: readonly [E: number, P: number, A: number, R: number, C: number, K: number, V: number]
}
export type Corte = {
  mision: string; dia: number; fijo: number; provision: number; veto: boolean
  servicios: readonly ServicioExterno[]; aportes: readonly Aporte[]
}
export type Senal = { persona: string; tema: string; permiso: boolean }

function pedir(ok: boolean, causa = 'Dato fuera de dominio'): asserts ok {
  if (!ok) throw new Error(causa)
}
function campos(obj: object, lista: string) {
  const claves = lista.split(' ')
  pedir(!!obj && Object.getPrototypeOf(obj) === Object.prototype &&
    Object.keys(obj).length === claves.length && claves.every(k => Object.prototype.hasOwnProperty.call(obj, k)),
  'Campos incompletos o ajenos al contrato')
}
function entero(x: number, max = Number.MAX_SAFE_INTEGER) {
  pedir(Number.isSafeInteger(x) && x >= 0 && x <= max)
  return x
}
function clave(s: string) { pedir(typeof s === 'string' && /^[A-Z][A-Z0-9_-]{0,31}$/.test(s)); return s }
function unico(usados: Set<string>, s: string) {
  pedir(!usados.has(s), 'Folio, hecho o actor por círculo repetido')
  usados.add(s)
}
function lista(xs: readonly unknown[]) {
  pedir(Array.isArray(xs) && xs.length <= 10000)
  for (let i = 0; i < xs.length; i++) pedir(Object.prototype.hasOwnProperty.call(xs, i))
}
function ordenar(a: string, b: string) { return a === b ? 0 : a < b ? -1 : 1 }

// Productos exactos aunque la multiplicación exceda MAX_SAFE_INTEGER.
function cuotas(fondo: number, partes: { id: string; peso: number }[]) {
  const total = partes.reduce((s, p) => s + BigInt(p.peso), 0n)
  if (total === 0n) return { retenido: fondo, filas: [] }
  const filas = partes.map(({ id, peso }) => {
    const producto = BigInt(fondo) * BigInt(peso)
    return { id, peso, monto: Number(producto / total), resto: producto % total }
  })
  const faltan = fondo - filas.reduce((s, f) => s + f.monto, 0)
  filas.sort((a, b) => a.resto === b.resto ? ordenar(a.id, b.id) : a.resto > b.resto ? -1 : 1)
  for (let i = 0; i < faltan; i++) filas[i].monto++
  return { retenido: 0, filas: filas.sort((a, b) => ordenar(a.id, b.id)).map(({ id, peso, monto }) => ({ id, peso, monto })) }
}

/** Un expediente cerrado por actor y círculo. No paga por subir más registros. */
export function simularVirginia(c: Corte, regla: 'vector' | 'igual' = 'vector') {
  campos(c, 'mision dia fijo provision veto servicios aportes')
  clave(c.mision); entero(c.dia); entero(c.provision); lista(c.servicios); lista(c.aportes)
  pedir(typeof c.veto === 'boolean' && (regla === 'igual' || regla === 'vector'))
  const ids = new Set<string>(), roles = new Set<string>(), interesados = new Set<string>()
  const corte = (x: { mision: string; dia: number }) => {
    pedir(x.mision === c.mision && entero(x.dia) <= c.dia, 'Misión o fecha incompatible')
  }
  let ingresos = 0, pendiente = 0, costos = entero(c.fijo)
  for (const v of c.servicios) {
    campos(v, 'id mision dia origen pagador cobrado devuelto costo conciliado entregado')
    corte(v); unico(ids, clave(v.id)); interesados.add(clave(v.pagador))
    pedir(v.origen === 'servicio-externo' && typeof v.conciliado === 'boolean' && typeof v.entregado === 'boolean')
    const neto = entero(v.cobrado) - entero(v.devuelto, v.cobrado)
    if (v.conciliado && v.entregado) ingresos = entero(ingresos + neto)
    else pendiente = entero(pendiente + neto)
    costos = entero(costos + entero(v.costo))
  }
  const motivos = new Set<string>()
  if (c.veto) motivos.add('veto material')
  for (const a of c.aportes) {
    campos(a, 'hecho evidencia mision dia actor circulo revisor estado puntos')
    corte(a); unico(ids, clave(a.hecho)); unico(ids, clave(a.evidencia))
    pedir(circulos.includes(a.circulo)); unico(roles, `${a.circulo}:${clave(a.actor)}`)
    pedir(!interesados.has(a.actor), 'Autocompra o pagador beneficiario')
    pedir(['revisado', 'impugnado', 'retirado', 'pendiente'].includes(a.estado))
    if (a.estado !== 'revisado') motivos.add(a.estado)
    lista(a.puntos); pedir(a.puntos.length === pesos.length)
    for (const x of a.puntos) entero(x, 10000)
  }
  for (const a of c.aportes) interesados.add(a.actor)
  for (const a of c.aportes) pedir(!interesados.has(clave(a.revisor)), 'Revisión no independiente')
  const neto = ingresos - costos, fondo = Math.max(0, ingresos - entero(costos + c.provision))
  const deficit = Math.max(0, costos + c.provision - ingresos)
  const bolsas = cuotas(fondo, circulos.map((id, i) => ({ id, peso: porcentajes[i] }))).filas
  const detalle = bolsas.map(({ id, monto }) => {
    const candidatos = c.aportes.filter(a => a.circulo === id).map(a => {
      const indice = a.puntos.reduce((s, x, j) => s + x * pesos[j], 0)
      return { id: a.actor, peso: regla === 'igual' && indice > 0 ? 1 : indice }
    })
    return { circulo: id, monto, ...cuotas(monto, motivos.size ? [] : candidatos) }
  })
  const retenido = detalle.reduce((s, b) => s + b.retenido, 0)
  const sumas = new Map<string, number>()
  for (const b of detalle) for (const f of b.filas) sumas.set(f.id, (sumas.get(f.id) ?? 0) + f.monto)
  const actores = [...sumas].sort(([a], [b]) => ordenar(a, b)).map(([id, monto]) => ({ id, monto }))
  const propuesto = actores.reduce((s, a) => s + a.monto, 0)
  pedir(propuesto + retenido === fondo, 'Descuadre')
  return { mision: c.mision, dia: c.dia, regla, ingresos, pendiente, costos, neto, provision: c.provision,
    deficit, fondo, detalle, retenido, propuesto, actores, bloqueos: [...motivos].sort(), liquidacion: false as const }
}

/** Proyección de cuenta() de PoSE/1; no importa la rama ni presume una asignación personal. */
type Resumen = { ingresos: number; costos: number; pendiente: number; imputable: number;
  retorno: number | null; beneficio: number | null; pose: string }
export function acotarRetorno(c: Corte, actor: string, origen: { mision: string; corte: number; asignacion: number }, p: Resumen) {
  const r = simularVirginia(c)
  pedir(origen.mision === c.mision && origen.corte === c.dia && origen.asignacion === 10000 &&
    p.ingresos === r.ingresos && p.costos === r.costos && p.pendiente === r.pendiente &&
    p.imputable === Math.max(0, r.neto), 'No se reconcilian los dos cortes')
  const d = r.actores.find(a => a.id === clave(actor))?.monto ?? 0
  if (r.bloqueos.length || p.pose === 'veto') return { estado: 'veto', intervalo: null }
  if (p.pose === 'inconcluso') { pedir(p.beneficio === null && p.retorno === null); return { estado: 'sin evidencia', intervalo: null } }
  pedir(p.retorno !== null && p.beneficio !== null)
  const q = entero(p.retorno, p.imputable)
  entero(p.beneficio)
  if (p.pose === 'sin circuito') pedir(q === 0)
  else pedir(['compatible parcial', 'compatible pleno'].includes(p.pose) && q > 0 && p.beneficio > 0)
  return { estado: 'cota condicional', intervalo: [Math.max(0, d - (p.imputable - q)), Math.min(d, q)] }
}

export function cobertura(c: Corte, actor: string, meta: number) {
  pedir(entero(meta) > 0); clave(actor)
  const r = simularVirginia(c)
  const parte = r.actores.find(a => a.id === actor)?.monto ?? 0
  return { parte, car: parte / meta, brecha: meta - parte }
}

/** n equipos con n problemas. Todos los intentos cuestan; cada fallo requiere rehacer. */
export function ensayarRed(n: number, exitos: number, original: number, adaptar: number, coordinar: number) {
  pedir(entero(n, 10000) > 0 && entero(original) > 0); entero(adaptar); entero(coordinar)
  const intentos = n * (n - 1)
  entero(exitos, intentos)
  const separados = entero(n * n * original)
  const compartidos = entero((n * n - exitos) * original + intentos * adaptar + coordinar)
  const minimo = Number((BigInt(intentos) * BigInt(adaptar) + BigInt(coordinar)) / BigInt(original) + 1n)
  return { intentos, separados, compartidos, ahorro: separados - compartidos, minimo: minimo <= intentos ? minimo : null }
}

export function mapearNecesidades(xs: readonly Senal[]) {
  lista(xs)
  const unicas = new Set<string>(), totales = new Map<string, number>()
  for (const s of xs) {
    campos(s, 'persona tema permiso'); clave(s.persona); clave(s.tema)
    pedir(typeof s.permiso === 'boolean'); unico(unicas, `${s.persona}:${s.tema}`)
    if (s.permiso) totales.set(s.tema, (totales.get(s.tema) ?? 0) + 1)
  }
  return [...totales].sort(([a], [b]) => ordenar(a, b)).map(([tema, senales]) => ({ tema, senales }))
}
