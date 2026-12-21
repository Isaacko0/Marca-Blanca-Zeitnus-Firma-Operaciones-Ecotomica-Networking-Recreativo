/** Ensayo local, no contabilidad productiva. Un diario por comunidad y ciclo ficticios. */
import type { ValueFlow } from '../state/types'

type Persona = 'A' | 'B' | 'C' | 'D'
type Flujo = Extract<ValueFlow['type'], 'CareFlow' | 'LaborFlow' | 'RepairFlow'>
type Base = { id: number; titular: Persona; sustituye: number }
type Tiempo = Base & {
  tipo: 'tiempo'; actor: Persona | 'asistente'; flujo: Flujo
  inicio: number; fin: number; cubiertos: number
}
type Estancia = Base & {
  tipo: 'estancia'; actor: Persona; plaza: 'norte' | 'sur'; inicio: number; fin: number
}
type Promesa = Base & {
  tipo: 'promesa'; actor: Persona; hito: 'aljibe' | 'cocina'; unidades: number; unidad: 'USM'
}
type Alta = Tiempo | Estancia | Promesa
type Paso = { id: number; actor: Persona; sobre: number } & (
  { tipo: 'aceptar' | 'atestiguar' | 'consentir' | 'objetar' | 'retirar' } |
  { tipo: 'recepcion'; recibo: number; unidades: number; unidad: 'USM' }
)
export type Evento = Alta | Paso
export type Diario = { esquema: 'cuidados/1'; regla: 'par' | 'doble'; eventos: readonly Evento[] }
type Estado = 'borrador' | 'en revisión' | 'reconocido' | 'reservada' | 'habilitada' | 'recibida' | 'objetado' | 'retirado'
type Caso = { alta: Alta; estado: Estado; vistos: Persona[]; bloqueada?: boolean; reemplazo?: number }
const personas: Persona[] = ['A', 'B', 'C', 'D']
const dia = 1440
const dias = 28
const limite = 512

function exigir(ok: unknown, texto: string): asserts ok {
  if (!ok) throw new Error(texto)
}
function entero(n: number, min: number, max: number) {
  exigir(Number.isSafeInteger(n) && !Object.is(n, -0) && n >= min && n <= max, 'Entero fuera de rango')
}
function exacto(x: unknown, campos: string) {
  exigir(typeof x === 'object' && x !== null && Object.getPrototypeOf(x) === Object.prototype &&
    Object.keys(x).sort().join(' ') === campos.split(' ').sort().join(' ') &&
    Object.keys(x).length === campos.split(' ').length, 'Campos ausentes o ajenos')
}
function importe(e: Promesa | Extract<Paso, { tipo: 'recepcion' }>) {
  exigir(e.unidad === 'USM', 'Unidad no admitida')
  entero(e.unidades, 1, 1_000_000_000)
}
function comprobar(e: Evento) {
  exigir(e && typeof e === 'object', 'Evento no válido')
  entero(e.id, 1, limite)
  const alta = 'id actor tipo titular sustituye '
  const paso = 'id actor tipo sobre'
  switch (e.tipo) {
    case 'tiempo':
      exacto(e, alta + 'flujo inicio fin cubiertos')
      exigir(['CareFlow', 'LaborFlow', 'RepairFlow'].includes(e.flujo), 'Flujo desconocido')
      entero(e.inicio, 0, dias * dia - 1)
      entero(e.fin, e.inicio + 1, Math.min(dias * dia, e.inicio + dia))
      entero(e.cubiertos, 0, e.fin - e.inicio)
      break
    case 'estancia':
      exacto(e, alta + 'plaza inicio fin')
      exigir(['norte', 'sur'].includes(e.plaza), 'Plaza desconocida')
      entero(e.inicio, 0, dias - 1)
      entero(e.fin, e.inicio + 1, dias)
      break
    case 'promesa':
      exacto(e, alta + 'hito unidades unidad')
      exigir(['aljibe', 'cocina'].includes(e.hito), 'Hito desconocido')
      importe(e)
      break
    case 'recepcion':
      exacto(e, paso + ' recibo unidad unidades')
      entero(e.recibo, 1, 9999)
      importe(e)
      break
    case 'aceptar': case 'atestiguar': case 'consentir': case 'objetar': case 'retirar':
      exacto(e, paso)
      break
    default: throw new Error('Operación desconocida')
  }
  if ('titular' in e) {
    entero(e.sustituye, 0, e.id - 1)
    exigir(personas.includes(e.titular) && (e.titular === e.actor ||
      (e.tipo === 'tiempo' && e.actor === 'asistente')), 'Solo puede proponer su titular o el asistente de tiempo')
  } else {
    entero(e.sobre, 1, e.id - 1)
    exigir(personas.includes(e.actor), 'Se requiere una persona')
  }
}

// Se comprueba al resolver, no solo al solicitar: dos pendientes pueden competir.
function libre(alta: Alta, casos: Map<number, Caso>) {
  for (const { alta: previa, estado, bloqueada } of casos.values()) {
    if (alta.tipo === 'tiempo' && previa.tipo === 'tiempo' && estado === 'reconocido' &&
      alta.titular === previa.titular && alta.inicio < previa.fin && previa.inicio < alta.fin)
      throw new Error('Minutos ya atribuidos a esa persona')
    if (alta.tipo === 'estancia' && previa.tipo === 'estancia' && (estado === 'reservada' || bloqueada) &&
      (alta.plaza === previa.plaza || alta.titular === previa.titular) &&
      alta.inicio < previa.fin && previa.inicio < alta.fin) throw new Error('Estancia incompatible')
  }
}

/** La regla se fija para todo el ciclo. Un diario de ensayo no autentica al autor. */
export function reconstruir(d: Diario) {
  exacto(d, 'esquema regla eventos')
  exigir(d.esquema === 'cuidados/1' && ['par', 'doble'].includes(d.regla), 'Esquema o regla desconocidos')
  exigir(Array.isArray(d.eventos) && d.eventos.length <= limite, 'Diario fuera de límite')
  const casos = new Map<number, Caso>()
  const recibos = new Set<number>()
  let n = 0
  for (const evento of d.eventos) {
    const e: Evento = evento
    comprobar(e)
    exigir(e.id === ++n, 'Secuencia no contigua')
    if ('titular' in e) {
      if (e.tipo === 'promesa') {
        for (const previo of casos.values()) {
          const p = previo.alta
          exigir(p.tipo !== 'promesa' || p.titular !== e.titular || p.hito !== e.hito || previo.estado === 'retirado',
            'Ya existe una promesa para ese emisor e hito')
        }
      }
      if (e.sustituye) {
        exigir(e.actor === e.titular, 'Solo el titular corrige')
        const anterior = casos.get(e.sustituye)
        exigir(anterior && anterior.estado === 'retirado' && !anterior.reemplazo &&
          anterior.alta.tipo === e.tipo && anterior.alta.titular === e.titular, 'Corrección incompatible')
        anterior.reemplazo = e.id
      }
      casos.set(e.id, { alta: { ...e }, estado: 'borrador', vistos: [] })
      continue
    }
    const c = casos.get(e.sobre)
    exigir(c, 'Referencia sin propuesta')
    const a = c.alta
    const propio = a.titular === e.actor
    if (e.tipo === 'retirar') {
      exigir(propio && c.estado !== 'recibida' && c.estado !== 'retirado', 'Retiro no permitido')
      c.bloqueada = false
      c.estado = 'retirado'
    } else if (e.tipo === 'aceptar') {
      exigir(propio && c.estado === 'borrador', 'Falta consentimiento de titular o ya fue dado')
      c.estado = 'en revisión'
    } else if (e.tipo === 'objetar') {
      exigir(['en revisión', 'reconocido', 'reservada', 'habilitada'].includes(c.estado), 'No objetable en esta fase')
      // Una objeción no permite reasignar la plaza de otra persona.
      c.bloqueada = c.estado === 'reservada'
      c.estado = 'objetado'
    } else if (e.tipo === 'recepcion') {
      exigir(a.tipo === 'promesa' && c.estado === 'habilitada' && a.unidades === e.unidades,
        'Se requiere hito consentido e importe íntegro')
      exigir(!propio && !c.vistos.includes(e.actor) && !recibos.has(e.recibo), 'Recibo repetido o sin separación de roles')
      recibos.add(e.recibo)
      c.estado = 'recibida'
    } else {
      exigir(c.estado === 'en revisión' && !propio && !c.vistos.includes(e.actor), 'Revisión no independiente o fuera de fase')
      exigir((a.tipo === 'tiempo') === (e.tipo === 'atestiguar'), 'La atestación no sustituye una decisión')
      c.vistos.push(e.actor)
      if (c.vistos.length === (a.tipo === 'tiempo' && d.regla === 'par' ? 1 : 2)) {
        libre(a, casos)
        c.estado = a.tipo === 'tiempo' ? 'reconocido' : a.tipo === 'estancia' ? 'reservada' : 'habilitada'
      }
    }
  }
  return [...casos.values()]
}

/** Reintento idéntico: no se agrega. No hay sobrescritura en caso de colisión. */
export function agregar(d: Diario, e: Evento): Diario {
  reconstruir(d)
  comprobar(e)
  const previo = d.eventos[e.id - 1]
  if (previo) {
    exigir(Object.keys(e).every(k => Reflect.get(e, k) === Reflect.get(previo, k)), 'Folio ocupado')
    return d
  }
  const nuevo = { ...d, eventos: [...d.eventos, { ...e }] }
  reconstruir(nuevo)
  return nuevo
}

/** Proyección de uso interno: no serializar como un ValueFlow liquidado ni exponer como vista pública. */
export function balance(d: Diario) {
  const casos = reconstruir(d)
  let minutos = 0, cubiertos = 0, nochesReservadas = 0, enRevision = 0, objetados = 0
  let nochesBloqueadas = 0
  let condicionadas = 0, habilitadas = 0, recibidas = 0
  const titulares = new Set<Persona>()
  const trazas: (Pick<ValueFlow, 'type' | 'actor'> & { folio: number; minutos: number })[] = []
  for (const { alta: a, estado, bloqueada } of casos) {
    if (estado === 'en revisión') enRevision++
    if (estado === 'objetado') objetados++
    if (a.tipo === 'tiempo' && estado === 'reconocido') {
      const duracion = a.fin - a.inicio
      minutos += duracion
      cubiertos += a.cubiertos
      titulares.add(a.titular)
      trazas.push({ type: a.flujo, actor: a.titular, folio: a.id, minutos: duracion })
    }
    if (a.tipo === 'estancia' && estado === 'reservada') nochesReservadas += a.fin - a.inicio
    if (a.tipo === 'estancia' && bloqueada) nochesBloqueadas += a.fin - a.inicio
    if (a.tipo === 'promesa') {
      if (estado === 'en revisión') condicionadas += a.unidades
      if (estado === 'habilitada') habilitadas += a.unidades
      if (estado === 'recibida') recibidas += a.unidades
    }
  }
  return { minutos, cubiertos, sinCobertura: minutos - cubiertos, nochesReservadas, nochesBloqueadas, enRevision, objetados,
    usm: { condicionadas, habilitadas, recibidas }, participantes: titulares.size, trazas }
}

/** Solo para el ejercicio ficticio. Ni la supresión ni las bandas garantizan anonimato. */
export function banda(d: Diario) {
  const b = balance(d)
  return b.participantes < 3 ? 'sin desglose' : b.minutos < 180 ? 'menos de 3 h' : '3 h o más'
}
