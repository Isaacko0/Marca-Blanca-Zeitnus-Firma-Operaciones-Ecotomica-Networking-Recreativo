import { test, expect } from 'vitest'
import { simularVirginia, mapearNecesidades, cobertura, acotarRetorno, ensayarRed, type Corte } from './virginiaPose'
import datos from '../../../docs/virginia_pose_resultados.json'
const caso = () => structuredClone(datos.entrada) as unknown as Corte
test('V1 neto y desglose independientes', () => {
  const x = simularVirginia(caso()); expect(x.fondo).toBe(2000000)
  expect(x.detalle.map(a => a.monto)).toEqual([300000, 400000, 700000, 600000])
  expect(x.actores.map(a => a.monto)).toEqual([563466, 516379, 636434, 283721])
})
test('V1 no reconoce anticipo y conserva coste', () => {
  const x = caso(); x.servicios[0].entregado = false; x.servicios[0].costo = 20
  expect(simularVirginia(x)).toMatchObject({ pendiente: 1500000, fondo: 499980 })
})
test('V1 pérdidas y provisión', () => {const x = caso(); x.provision = 2000001; expect(simularVirginia(x)).toMatchObject({ fondo: 0, deficit: 1 })})
test('V1 devolución', () => {const x = caso(); x.servicios[1].devuelto = 50; expect(simularVirginia(x).fondo).toBe(1999950)})
const invalidos: Record<string, (x: Corte) => void> = {
  autocompra: x => { x.servicios[0].pagador = 'B' },
  reclutamiento: x => { Object.assign(x.servicios[0], { altas: 4 }) },
  semilla: x => { Object.assign(x.servicios[0], { origen: 'capital' }) },
  retiro: x => { x.servicios[0].devuelto = 1500001 },
  fraude: x => { x.aportes[0].revisor = 'D' }, cliente: x => { x.aportes[0].revisor = 'X1' },
  hecho: x => { x.aportes[2].hecho = 'H0' }, evidencia: x => { x.aportes[1].evidencia = 'E0' },
  doble: x => { x.aportes[1].actor = 'A' }, mision: x => { x.aportes[2].mision = 'OTRA' },
  futuro: x => { x.aportes[0].dia = 31 }, fraccion: x => { x.fijo = 1.5 },
  rango: x => { Object.assign(x.aportes[0], { puntos: [0,0,0,10001,0,0,0] }) },
  ausente: x => { Object.assign(x.aportes[0], { puntos: Array(7) }) },
  peligro: x => { x.servicios[0].cobrado = Number.MAX_SAFE_INTEGER }, sinNumero: x => { x.provision = NaN }
}
for (const [n, f] of Object.entries(invalidos)) test('V2 ' + n, () => {const x = caso(); f(x); expect(() => simularVirginia(x)).toThrow()})
test.each(['impugnado', 'pendiente', 'retirado'] as const)('V2 retiene por %s', estado => {
  const x = caso(); x.aportes[0].estado = estado; expect(simularVirginia(x).retenido).toBe(2000000)
})
test('V2 veto', () => {const x = caso(); x.veto = true; expect(simularVirginia(x).propuesto).toBe(0)})
test('V3 un centavo sin C3', () => {
  const x = caso(); x.fijo = 3999999; x.aportes = x.aportes.filter(a => a.circulo !== 'C3'); expect(simularVirginia(x).retenido).toBe(1)
})
test('V3 invariante al orden y cierre exacto en 301 fondos', () => {
  const x = caso()
  for (let i = 0; i <= 300; i++) {
    x.fijo = 4000000 - i; const a = simularVirginia(x); x.aportes = [...x.aportes].reverse(); expect(simularVirginia(x)).toEqual(a); expect(a.propuesto).toBe(i)
  }
})
test('V3 círculo sin peso no se redistribuye', () => {
  const x = caso(); x.aportes[2].puntos = [0,0,0,0,0,0,0]; expect(simularVirginia(x).retenido).toBe(400000)
})
test('V3 regla alternativa', () => {expect(simularVirginia(caso(),'igual').actores[0].monto).toBe(500000)})
test('V4 cota no es una suma', () => {expect(acotarRetorno(caso(), 'A', datos.origen, datos.pose).intervalo).toEqual([0,563466])})
test('V4 cota inferior positiva', () => {expect(acotarRetorno(caso(), 'A', datos.origen, {...datos.pose,retorno:1900000}).intervalo).toEqual([463466,563466])})
test('V4 incompatible', () => {expect(() => acotarRetorno(caso(), 'A', datos.origen, {...datos.pose,costos:1})).toThrow()})
test('V4 no concluyente', () => {expect(acotarRetorno(caso(), 'A', datos.origen, {...datos.pose,pose:'inconcluso',beneficio:null,retorno:null}).intervalo).toBeNull()})
test('V5 cobertura', () => {expect(cobertura(caso(), 'A',75000000).car).toBeCloseTo(0.00751288,10)})
test('V5 dos señales y un permiso', () => {expect(mapearNecesidades([{persona:'A',tema:'AGUA',permiso:true},{persona:'B',tema:'AGUA',permiso:false}])).toEqual([{tema:'AGUA',senales:1}])})
test('V5 mismo interés no se suma', () => {const y={persona:'A',tema:'AGUA',permiso:true}; expect(() => mapearNecesidades([y,y])).toThrow()})
test('V5 límite ideal', () => {expect(ensayarRed(27,702,1,0,0).ahorro).toBe(702)})
test('V5 sensibilidad', () => {expect(ensayarRed(27,237,600,180,16200).ahorro).toBeLessThan(0);expect(ensayarRed(27,238,600,180,16200).ahorro).toBeGreaterThan(0)})
