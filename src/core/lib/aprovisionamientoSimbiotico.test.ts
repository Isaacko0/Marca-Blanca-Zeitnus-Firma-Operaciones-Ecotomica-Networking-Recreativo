import { expect, test } from 'vitest'
import { corteSPP, ensayoTQ, pruebaFederada, type ExpedienteSPP, type Intercambio, type Recurso } from './aprovisionamientoSimbiotico'
import datos from '../../../docs/spp_resultados.json'
const caso = () => structuredClone(datos.ejemplo) as unknown as ExpedienteSPP
const tx = () => structuredClone(datos.intercambios) as Intercambio[]
const red = datos.recursos as Recurso[]
test('S3 reproduce el escenario sin sentar pagos', () => {
  expect(corteSPP(caso())).toMatchObject({ efectivo: 35000000, ajustado: 55000000, netoEspecie: 12000000, brecha: 8000000, pagoAutorizado: false })
})
test('S3 la cuota propuesta no se cobra sola', () => {
  const x = caso(); x.conciliacion = []
  expect(corteSPP(x)).toMatchObject({ cuota: 25000000, personal: 0, brecha: 43000000 })
})
test('S3 diferir cambia el pico no el cierre', () => {
  const x = caso(); x.conciliacion[0].dia = 45
  expect(corteSPP(x)).toMatchObject({ pico: 26000000, brecha: 8000000 })
})
test('S3 con patrocinio suficiente se cubre pero no se demuestra PoSE', () => {
  const x = caso(); x.conciliacion[1].centavos += 8000000
  expect(corteSPP(x)).toMatchObject({ compatible: true, pagoAutorizado: false, declaracionPoSE: 'pendiente' })
})
test('S3 patrocinio condicionado no es efectivo', () => {
  const x = caso(); x.conciliacion[1].condicionado = true
  expect(corteSPP(x).brecha).toBe(18000000)
})
test('S2 sin extinción siguen los costes', () => {
  const x = caso(); x.compromisos[0].fase = 'aceptada'
  expect(corteSPP(x)).toMatchObject({ netoEspecie: -1000000, brecha: 21000000, pendientes: 1 })
})
test('S2 atraso no sustituye el gasto vencido', () => {
  const x = caso(); x.compromisos[0].dia = 31; expect(corteSPP(x).especie).toBe(0)
})
for (const [nombre, mutar] of Object.entries<(x: ExpedienteSPP) => void>({
  disputa: x => { x.acuerdo.objetado = true }, salida: x => { x.acuerdo.salidaProtegida = false },
  cuidados: x => { x.acuerdo.cuidados = false }, hito: x => { x.desafio.revisados-- },
  dano: x => { x.evidencia.dano = true }, veto: x => { x.evidencia.retorno = 'veto' },
  prototipo: x => { x.evidencia.funciona = false }, faltaAcuerdo: x => { x.acuerdo.confirmado = false }
})) test('S1 no confunde saldo con permiso: ' + nombre, () => {
  const x = caso(); x.conciliacion[1].centavos += 8000000; mutar(x)
  const r = corteSPP(x); expect(r.compatible).toBe(false); expect(r.bloqueos.length).toBeGreaterThan(0)
})
const invalidos: Record<string, (x: ExpedienteSPP) => void> = {
  doble: x => { x.compromisos.push({ ...x.compromisos[0], via: 'RIF' }) },
  hechoDuplicado: x => { x.compromisos[0].hecho = 'H0' },
  otroFolioMismaPartida: x => { x.compromisos.push({ ...x.compromisos[0], via: 'RIF', hecho: 'D2', constancia: 'PRUEBA', obligacion: 'OTRA' }) },
  dobleRecibo: x => { x.conciliacion.push({ ...x.conciliacion[1] }) }, exceso: x => { x.conciliacion[0].centavos++ },
  coste: x => { x.compromisos[0].costeCumplir = -1 }, saldoNegativo: x => { x.compromisos[0].sustitucion = 25000001 },
  autor: x => { x.evidencia.revisor = 'A' }, sinConfirma: x => { x.compromisos[0].aceptadaPor = '' },
  autocompra: x => { x.conciliacion[1].emisor = 'A' }, fuera: x => { x.conciliacion[0].dia = 61 },
  previa: x => { x.conciliacion[0].dia = 7 }, otra: x => { x.mision = 'OTRA' },
  ahorroLaboral: x => { x.necesidad[3].evitado = 1 }, reserva: x => { x.necesidad[4].evitado = 1000 },
  canje: x => { Object.assign(x.compromisos[0], { tipoDeCambio: 1 }) }, inicio: x => { x.acuerdo.dia = 9 },
  precision: x => { x.necesidad[0].base = Number.MAX_SAFE_INTEGER }
}
for (const [n, f] of Object.entries(invalidos)) test('S2–3 rechazo sin mutación: ' + n, () => {
  const x = caso(); f(x); const antes = structuredClone(x); expect(() => corteSPP(x)).toThrow(); expect(x).toEqual(antes)
})
test('S4 Tres nodos sin conversión', () => { expect(ensayoTQ(tx())).toEqual(datos.libro) })
test('S4 No se absorben saldos intermedios', () => { const a = tx()[0]; expect(() => ensayoTQ([a, { ...a, folio: 'OTRA' }, ...tx().slice(1)])).toThrow() })
test('S4 Sin acuerdo ni permiso global', () => {const xs = tx(); xs[0].bilateral = false; expect(() => ensayoTQ(xs)).toThrow()})
test('S4 No acepta dos veces', () => {expect(() => ensayoTQ([...tx(), ...tx()])).toThrow()})
test.each([0, -1, 0.5, 501, 2000, NaN])('S4 no admite %s TQ', tq => { expect(() => ensayoTQ([{ ...tx()[0], tq }])).toThrow() })
test('S4 borde simétrico', () => {expect(ensayoTQ([{ ...tx()[0], tq: 500 }]).saldos).toEqual([['ZAM', -500], ['FAB', 500]])})
test('S5 promedio no resuelve crítico', () => {expect(pruebaFederada(red, true, true, 1, 'GDL')).toMatchObject({ capf: 0.95, compatible: false, faltan: ['UNION'] })})
test('S5 no se consume la reserva', () => {const r = structuredClone(red); r[1].ofertas[0].reservaLocal++; expect(pruebaFederada(r, true, true, 1).capf).toBe(0.95)})
test('S5 salida de nodo inexistente', () => {expect(() => pruebaFederada(red, true, true, 1, 'NADIE')).toThrow()})
test('S5 réplica insuficiente sin continuidad', () => {expect(pruebaFederada(red, true, false, 1).compatible).toBe(false)})
test('S5 sin ganancia neta', () => {expect(pruebaFederada(red, true, true, 0).compatible).toBe(false)})
test('S5 sin reproducción', () => {expect(pruebaFederada(red, false, true, 1).compatible).toBe(false)})
