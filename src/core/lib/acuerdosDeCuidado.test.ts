import { describe, expect, it } from 'vitest'
import { agregar, balance, banda, reconstruir, type Diario, type Evento } from './acuerdosDeCuidado'

const t = { id: 1, tipo: 'tiempo', actor: 'asistente', titular: 'A', sustituye: 0,
  flujo: 'CareFlow', inicio: 60, fin: 120, cubiertos: 15 } as const
const s = { id: 1, tipo: 'estancia', actor: 'A', titular: 'A', sustituye: 0,
  plaza: 'norte', inicio: 3, fin: 7 } as const
const p = { id: 1, tipo: 'promesa', actor: 'A', titular: 'A', sustituye: 0,
  hito: 'aljibe', unidades: 1200, unidad: 'USM' } as const
const si = { id: 2, tipo: 'aceptar', sobre: 1, actor: 'A' } as const
const par = { id: 3, tipo: 'atestiguar', sobre: 1, actor: 'B' } as const
const v = { ...par, tipo: 'consentir' } as const
const w = { ...v, id: 4, actor: 'C' } as const
const recibir = { id: 5, tipo: 'recepcion', sobre: 1, actor: 'D', recibo: 19, unidades: 1200, unidad: 'USM' } as const
const baja = { ...si, id: 4, tipo: 'retirar' } as const
const obj = { ...par, id: 4, tipo: 'objetar' } as const
function diario(...eventos: Evento[]): Diario { return { esquema: 'cuidados/1', regla: 'par', eventos } }
function invalido(...es: unknown[]) { expect(() => reconstruir(diario(...es as Evento[]))).toThrow() }
const tiempo = diario(t, si, par)
const alojamiento = diario(s, si, v, w)
const compromiso = diario(p, si, v, w)

describe('R1 · permiso y separación de funciones', () => {
  it('la sugerencia no aporta tiempo; aceptar no lo certifica', () => {
    expect(balance(diario(t)).minutos).toBe(0)
    expect(balance(diario(t, si))).toMatchObject({ minutos: 0, enRevision: 1 })
  })
  it('nadie acepta por la titular ni atestigua en su nombre', () => {
    invalido(t, { ...si, actor: 'B' }); invalido(t, { ...si, actor: 'asistente' })
    invalido(t, si, { ...par, actor: 'A' }); invalido(t, si, { ...par, actor: 'asistente' })
    invalido(t, { ...par, id: 2 }); invalido({ ...s, actor: 'asistente' }); invalido({ ...p, actor: 'B' })
  })
  it('doble exige dos personas distintas; una opinión repetida no es quórum', () => {
    const d: Diario = { ...tiempo, regla: 'doble' }
    expect(balance(d).minutos).toBe(0)
    expect(() => agregar(d, { ...par, id: 4 })).toThrow(/independiente/)
    expect(balance(agregar(d, { ...par, id: 4, actor: 'C' })).minutos).toBe(60)
  })
  it('la aprobación no certifica hechos y viceversa', () => {
    invalido(t, si, v); invalido(s, si, par); invalido(p, si, par)
  })
})

describe('R2 · uso del tiempo, no deuda', () => {
  it('conserva la partición y solo proyecta campos no liquidables', () => {
    expect(balance(tiempo)).toMatchObject({ minutos: 60, cubiertos: 15, sinCobertura: 45 })
    expect(balance(tiempo).trazas).toEqual([{ type: 'CareFlow', actor: 'A', folio: 1, minutos: 60 }])
  })
  it('recorre todos los cortes de cobertura para duraciones de 1 a 60 minutos', () => {
    for (let n = 1; n <= 60; n++) for (let pago = 0; pago <= n; pago++) {
      const b = balance(diario({ ...t, inicio: 0, fin: n, cubiertos: pago }, si, par))
      expect([b.cubiertos, b.sinCobertura]).toEqual([pago, n - pago])
    }
  })
  it('rechaza duración, precisión, límites y cobertura excesiva', () => {
    for (const fin of [60, 0, -1, 1501, 40321, 90.1, Infinity, NaN, '61']) invalido({ ...t, fin })
    for (const cubiertos of [-0, -1, 61, null, 0.1]) invalido({ ...t, cubiertos })
    invalido({ ...t, flujo: 'TQ' }); invalido({ ...t, inicio: 40320, fin: 40321 })
  })
  it('un minuto de solape impide doble imputación incluso entre actividades', () => {
    const e = { ...t, id: 4, flujo: 'LaborFlow', inicio: 119, fin: 150 } as const
    const cola = [{ ...si, id: 5, sobre: 4 }, { ...par, id: 6, sobre: 4 }]
    invalido(...tiempo.eventos, e, ...cola)
    expect(balance(diario(...tiempo.eventos, { ...e, inicio: 120 }, ...cola)).minutos).toBe(90)
  })
})

describe('R3 · objeción y corrección', () => {
  it('objetar suspende efecto, nunca borra antecedentes', () => {
    const d = agregar(tiempo, obj)
    expect(balance(d)).toMatchObject({ objetados: 1, minutos: 0 }); expect(balance(tiempo).minutos).toBe(60)
    invalido(...d.eventos, { ...par, id: 5 }); invalido(...d.eventos, { ...baja, id: 5, actor: 'B' })
  })
  it('rectifica por sustitución con nueva autorización, sin heredar el visto bueno', () => {
    const nuevo = { ...t, id: 5, sustituye: 1, actor: 'A', fin: 105 } as const
    const d = diario(...tiempo.eventos, baja, nuevo)
    expect(balance(d).minutos).toBe(0); expect(reconstruir(d)[0].reemplazo).toBe(5)
    expect(balance(diario(...d.eventos, { ...si, id: 6, sobre: 5 }, { ...par, id: 7, sobre: 5 })).minutos).toBe(45)
    invalido(...d.eventos, { ...nuevo, id: 6 }); invalido(...tiempo.eventos, { ...nuevo, id: 4 })
  })
  it('impide corregir tipo o titular o reservar una sustitución automática', () => {
    for (const x of [s, t, { ...t, titular: 'B', actor: 'B' }]) invalido(...tiempo.eventos, baja, { ...x, id: 5, sustituye: 1 })
  })
})

function competir(historial: Diario, cambio: Partial<Extract<Evento, { tipo: 'estancia' }>>) {
  const id = historial.eventos.length + 1
  const peticion = { ...s, actor: 'D' as const, titular: 'D' as const, ...cambio, id }
  return diario(...historial.eventos, peticion, { ...si, actor: peticion.titular, id: id + 1, sobre: id },
    { ...v, id: id + 2, sobre: id }, { ...w, id: id + 3, sobre: id })
}
describe('R4 · reserva por decisión', () => {
  it('una aceptación o un único voto no ocupa una plaza', () => {
    expect(balance(diario(s, si, v)).nochesReservadas).toBe(0)
    expect(balance(alojamiento)).toMatchObject({ nochesReservadas: 4, minutos: 0 })
    invalido(s, si, v, { ...w, actor: 'B' }); invalido(s, si, v, { ...w, actor: 'A' })
  })
  it('valida días y plazas', () => {
    invalido({ ...s, fin: 29 }); invalido({ ...s, fin: 3 }); invalido({ ...s, inicio: -1 }); invalido({ ...s, plaza: 'otra' })
  })
  it('contrasta con conjuntos de noches todas las parejas en una semana', () => {
    const rangos = Array.from({ length: 7 }, (_, i) => Array.from({ length: 7 - i }, (_, j) => ({ inicio: i, fin: i + j + 1 }))).flat()
    for (const a of rangos) for (const b of rangos) {
      const d = competir(diario({ ...s, ...a }, si, v, w), b)
      const noches = Array.from({ length: a.fin - a.inicio }, (_, i) => a.inicio + i)
      if (noches.some(i => i >= b.inicio && i < b.fin)) expect(() => balance(d)).toThrow(/incompatible/)
      else expect(balance(d).nochesReservadas).toBe(noches.length + b.fin - b.inicio)
    }
  })
  it('también impide a una persona ocupar dos plazas simultáneas', () => {
    expect(() => balance(competir(alojamiento, { actor: 'A', titular: 'A', plaza: 'sur' }))).toThrow(/incompatible/)
    expect(balance(competir(alojamiento, { plaza: 'sur' })).nochesReservadas).toBe(8)
  })
  it('dos solicitudes pendientes compiten al resolver; el fallo es atómico', () => {
    const d = diario(s, si, v, { ...s, id: 4, titular: 'D', actor: 'D' }, { ...si, id: 5, actor: 'D', sobre: 4 },
      { ...v, id: 6, sobre: 4 }, { ...w, id: 7 })
    const antes = JSON.stringify(d)
    expect(() => agregar(d, { ...w, id: 8, sobre: 4 })).toThrow(/incompatible/)
    expect(JSON.stringify(d)).toBe(antes); expect(balance(d).nochesReservadas).toBe(4)
  })
  it('una objeción no libera unilateralmente una plaza ya reservada', () => {
    const d = agregar(alojamiento, { ...obj, id: 5 })
    expect(balance(d)).toMatchObject({ nochesReservadas: 0, nochesBloqueadas: 4 })
    expect(() => balance(competir(d, {}))).toThrow(/incompatible/)
    expect(balance(competir(agregar(d, { ...baja, id: 6 }), {})).nochesReservadas).toBe(4)
  })
})

describe('R5 · promesa, autorización y recepción separadas', () => {
  it('el mismo importe solo aparece en una fase', () => {
    expect(balance(diario(p)).usm.condicionadas).toBe(0)
    expect(balance(diario(p, si, v)).usm).toEqual({ condicionadas: 1200, habilitadas: 0, recibidas: 0 })
    expect(balance(compromiso).usm).toEqual({ condicionadas: 0, habilitadas: 1200, recibidas: 0 })
    expect(balance(agregar(compromiso, recibir)).usm).toEqual({ condicionadas: 0, habilitadas: 0, recibidas: 1200 })
  })
  it('impide abonos prematuros o con actores no independientes', () => {
    invalido(p, si, v, { ...recibir, id: 4 })
    for (const actor of ['A', 'B', 'C', 'asistente']) invalido(...compromiso.eventos, { ...recibir, actor })
    invalido(...alojamiento.eventos, recibir); invalido(...compromiso.eventos, { ...obj, id: 5 }, { ...recibir, id: 6 })
  })
  it('no admite unidades ajenas, pago parcial, montos inseguros ni duplicar hito', () => {
    invalido({ ...p, unidad: 'ZNU' }); invalido({ ...p, hito: 'otro' }); invalido(p, { ...p, id: 2 })
    for (const unidades of [0, -9, NaN, 0.1, 1e10]) invalido({ ...p, unidades })
    invalido(...compromiso.eventos, { ...recibir, unidades: 1199 }); invalido(...compromiso.eventos, { ...recibir, unidad: 'TQ' })
  })
  it('no revierte ni duplica recepción, ni recicla recibo de otra promesa', () => {
    const d = agregar(compromiso, recibir)
    for (const q of [baja, recibir, obj]) invalido(...d.eventos, { ...q, id: 6 })
    const extra = diario(...d.eventos, { ...p, id: 6, hito: 'cocina' }, { ...si, id: 7, sobre: 6 },
      { ...v, id: 8, sobre: 6 }, { ...w, id: 9, sobre: 6 })
    invalido(...extra.eventos, { ...recibir, id: 10, sobre: 6 })
    expect(balance(agregar(extra, { ...recibir, id: 10, sobre: 6, recibo: 20 })).usm.recibidas).toBe(2400)
  })
})

describe('R6 · diario y vista colectiva', () => {
  it('oculta grupos pequeños y nunca devuelve una lista ordenada de personas', () => {
    const d = diario(...tiempo.eventos, { ...t, id: 4, titular: 'C' }, { ...si, id: 5, actor: 'C', sobre: 4 }, { ...par, id: 6, sobre: 4 })
    expect(banda(d)).toBe('sin desglose')
    for (const fin of [119, 120]) expect(banda(diario(...d.eventos, { ...t, id: 7, titular: 'D', fin },
      { ...si, id: 8, actor: 'D', sobre: 7 }, { ...par, id: 9, sobre: 7 }))).toBe(fin === 119 ? 'menos de 3 h' : '3 h o más')
  })
  it('no acepta texto libre, montos ajenos ni cambios de esquema', () => {
    invalido({ ...t, mensaje: 'ejemplo' }); invalido({ ...t, znu: 2 }); invalido({ ...t, tipo: 'emitir' })
    invalido(t, { ...si, acceso: true }); invalido(null)
    for (const mod of [{ regla: 'auto' }, { esquema: 'otro' }, { autorizada: true }, { eventos: new Array(513) }])
      expect(() => reconstruir({ ...tiempo, ...mod } as Diario)).toThrow()
  })
  it('rechaza saltos, referencias a un paso y cambio de contenido bajo el mismo folio', () => {
    invalido(t, par); invalido(t, si, { ...par, sobre: 2 }); invalido(t, t); invalido(t, { ...si, sobre: 2 })
    expect(() => agregar(tiempo, { ...t, fin: 121 })).toThrow(/ocupado/)
    expect(agregar(tiempo, { ...si })).toBe(tiempo)
  })
  it('reconstruye el historial JSON y una proyección mutada no contamina el origen', () => {
    const d = JSON.parse(JSON.stringify(tiempo))
    const copia = reconstruir(d); copia[0].vistos.pop(); copia[0].alta.titular = 'D'
    expect(reconstruir(d)).toEqual(reconstruir(tiempo))
  })
})
