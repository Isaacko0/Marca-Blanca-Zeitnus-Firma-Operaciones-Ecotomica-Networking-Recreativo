// Node 24. Los mundos y su verdad de referencia son ficticios: no calibran a personas.
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { agregar, reconstruir, balance, banda } from '../src/core/lib/acuerdosDeCuidado.ts'

const crear = regla => ({ esquema: 'cuidados/1', regla, eventos: [] })
const anotar = (d, e) => agregar(d, { id: d.eventos.length + 1, ...e })
const paso = (tipo, actor, sobre) => ({ tipo, actor, sobre })
const actividad = (titular, inicio, minutos, cubiertos = 0) => ({ tipo: 'tiempo', actor: 'asistente',
  titular, sustituye: 0, inicio, fin: inicio + minutos, flujo: 'CareFlow', cubiertos })

export function recorrido() {
  let diario = crear('par')
  const pasos = []
  function avanzar(titulo, explicacion, evento) {
    diario = anotar(diario, evento)
    const { trazas, ...resumen } = balance(diario)
    pasos.push({ titulo, explicacion, resumen, banda: banda(diario),
      estado: reconstruir(diario).find(c => c.alta.id === (evento.sobre ?? diario.eventos.length)).estado })
  }
  avanzar('Una tarea sugerida', 'El asistente propone 80 minutos. Nadie ha dicho que ocurrieron.', actividad('A', 120, 80, 20))
  avanzar('Aceptación personal', 'A acepta la propuesta. Falta un testigo distinto.', paso('aceptar', 'A', 1))
  avanzar('Reconocimiento inicial', 'B atestigua. De los 80 minutos, 20 constan como cubiertos. La diferencia no es una deuda.', paso('atestiguar', 'B', 1))
  avanzar('Duración en disputa', 'C objeta. Se suspende el cómputo, pero no se elimina el antecedente.', paso('objetar', 'C', 1))
  avanzar('Retiro del dato', 'A retira la declaración original. Un nuevo asiento podrá corregirla.', paso('retirar', 'A', 1))
  avanzar('Rectificación', 'A propone 65 minutos en lugar de 80. El cambio apunta al primer folio, sin heredar firmas.',
    { ...actividad('A', 120, 65, 20), actor: 'A', sustituye: 1 })
  avanzar('Nuevo consentimiento', 'A ratifica la rectificación, todavía sin efecto en el total.', paso('aceptar', 'A', 6))
  avanzar('Revisión de la corrección', 'D confirma la nueva duración. Se cuentan 65 minutos, no 145.', paso('atestiguar', 'D', 6))
  avanzar('Solicitud de estancia', 'B solicita la plaza norte del día 4 al 7. No se usa el tiempo aportado para asignarla.',
    { tipo: 'estancia', titular: 'B', actor: 'B', inicio: 4, fin: 7, plaza: 'norte', sustituye: 0 })
  avanzar('Solicitud ratificada', 'B confirma las fechas. El calendario sigue disponible.', paso('aceptar', 'B', 9))
  avanzar('Primera conformidad', 'A consiente; un solo voto no reserva.', paso('consentir', 'A', 9))
  avanzar('Reserva, no asistencia', 'C consiente. Quedan reservadas tres noches; no se presume presencia física.', paso('consentir', 'C', 9))
  avanzar('Compromiso propuesto', 'D propone 900 unidades sintéticas para el hito del aljibe. No existe una transferencia.',
    { tipo: 'promesa', titular: 'D', actor: 'D', hito: 'aljibe', unidad: 'USM', unidades: 900, sustituye: 0 })
  avanzar('Promesa condicionada', 'D acepta. Las 900 USM siguen condicionadas al hito.', paso('aceptar', 'D', 13))
  avanzar('Revisión del hito', 'A respalda el hito. No basta su declaración.', paso('consentir', 'A', 13))
  avanzar('Hito aprobado', 'B también consiente. Habilitar la promesa no equivale a recibirla.', paso('consentir', 'B', 13))
  avanzar('Recepción declarada', 'C, que no prometió ni votó, asienta un recibo ficticio. No es una verificación bancaria.',
    { ...paso('recepcion', 'C', 13), unidad: 'USM', unidades: 900, recibo: 17 })
  return { diario, pasos }
}

// Unidades: minutos. El último campo indica quién respaldaría cada relato si estuviera disponible.
const referencia = [
  ['A', 60, true, 'BCD'], ['B', 30, true, 'AC'], ['C', 90, true, 'A'],
  ['D', 60, true, 'AB'], ['A', 30, true, ''], ['D', 30, true, null],
  ['B', 60, false, 'C'], ['C', 30, false, 'BD'],
].map(([titular, minutos, ocurrio, pares], i) => ({ titular, minutos, ocurrio, pares, inicio: i * 120 }))

export function simular(regla, disponibles) {
  let d = crear(regla)
  let reales = 0, reconocidosReales = 0, falsos = 0, sinDeclarar = 0, atestaciones = 0
  for (const x of referencia) {
    if (x.ocurrio) reales += x.minutos
    if (x.pares === null) { if (x.ocurrio) sinDeclarar += x.minutos; continue }
    d = anotar(d, actividad(x.titular, x.inicio, x.minutos))
    const id = d.eventos.length
    d = anotar(d, paso('aceptar', x.titular, id))
    for (const testigo of x.pares) {
      if (!disponibles.includes(testigo)) continue
      d = anotar(d, paso('atestiguar', testigo, id))
      atestaciones++
      if (reconstruir(d).at(-1).estado === 'reconocido') break
    }
    if (reconstruir(d).at(-1).estado === 'reconocido') {
      if (x.ocurrio) reconocidosReales += x.minutos
      else falsos += x.minutos
    }
  }
  const b = balance(d)
  return { regla, disponibles, reales, sinDeclarar, reconocidosReales, falsos,
    omitidos: reales - reconocidosReales, totalVisible: b.minutos, pendientes: b.enRevision, atestaciones,
    cobertura: reconocidosReales / reales, precision: b.minutos ? reconocidosReales / b.minutos : null }
}
export function experimento() {
  const panel = []
  for (let mask = 0; mask < 16; mask++) {
    const personas = [...'ABCD'].filter((_, i) => mask & (1 << i)).join('')
    for (const regla of ['par', 'doble']) panel.push(simular(regla, personas))
  }
  return { id: 'hs-cuidado-sintetico/1', sintetico: true, referencia, panel, ...recorrido() }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.stdout.write(JSON.stringify(experimento(), null, 2) + String.fromCharCode(10))
}
