import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

// Experimentos conceptuales originales. No importan ni activan el runtime económico.
const BPS = 10_000n
const MAX = BigInt(Number.MAX_SAFE_INTEGER)
function integer(value, name, min = 0, max = Number.MAX_SAFE_INTEGER) {
  if (!Number.isSafeInteger(value) || value < min || value > max) throw new RangeError(`${name}: entero seguro fuera del dominio del modelo`)
  return BigInt(value)
}
function safe(value, name) {
  if (value < -MAX || value > MAX) throw new RangeError(`${name}: resultado fuera de precisión segura`)
  return Number(value)
}
function object(value, keys, required = keys) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('Se requiere un objeto de parámetros')
  if (Object.keys(value).some(key => !keys.includes(key)) || required.some(key => !Object.hasOwn(value, key))) throw new TypeError('Campos ausentes o ajenos al modelo')
}

/** Unidades monetarias sintéticas indivisibles; redondeo hacia abajo al cerrar cada año. */
export function compoundScenario(input) {
  const keys = ['seed', 'years', 'annualReturnBps', 'annualFeeBps', 'annualInflationBps']
  object(input, keys)
  const seed = integer(input.seed, 'seed')
  integer(input.years, 'years', 0, 120)
  const rate = integer(input.annualReturnBps, 'annualReturnBps', -10_000, 10_000)
  const fee = integer(input.annualFeeBps, 'annualFeeBps', 0, 10_000)
  const inflation = integer(input.annualInflationBps, 'annualInflationBps', -9_900, 10_000)
  if (rate - fee < -BPS) throw new RangeError('La tasa neta implicaría activos negativos; el modelo no financia descubiertos')
  let nominal = seed
  const history = []
  for (let year = 1; year <= input.years; year++) {
    nominal = nominal * (BPS + rate - fee) / BPS
    history.push({ year, nominal: safe(nominal, 'nominal') })
  }
  const periods = BigInt(input.years)
  const real = nominal * BPS ** periods / (BPS + inflation) ** periods
  const grantNet = nominal
  const repaymentFromAssets = nominal < seed ? nominal : seed
  const uncoveredPrincipal = seed - repaymentFromAssets
  return {
    unit: 'UMS', assumptions: { ...input }, nominal: safe(nominal, 'nominal'),
    realAtInitialPrices: safe(real, 'real'), grantRecipientAssets: safe(grantNet, 'grant'),
    loanRepaymentDue: safe(seed, 'principal'), loanRepaymentFromAssets: safe(repaymentFromAssets, 'repayment'),
    loanRecipientResidual: safe(nominal - repaymentFromAssets, 'residual'),
    uncoveredPrincipal: safe(uncoveredPrincipal, 'shortfall'), history,
    liabilityNote: 'El faltante no desaparece: la política tendría que asignarlo al deudor, garante o presupuesto. No se modela un préstamo vigente ni una garantía.'
  }
}

/**
 * Identidad de balance de un solo fondo/periodo/unidad. No suma TQ, ZNU o servicios.
 * realizedResultBeforeExpenses: resultado realizado ANTES de los gastos del campo
 * expenses; esos gastos se restan exactamente una vez. El llamador debe construir
 * partidas sin solapamientos; la función no audita su procedencia contable.
 */
export function reconcileFund(input) {
  const keys = ['openingAssets', 'contributions', 'realizedResultBeforeExpenses', 'unrealizedRevaluation', 'expenses', 'distributions']
  object(input, keys)
  const opening = integer(input.openingAssets, 'openingAssets')
  const contributions = integer(input.contributions, 'contributions')
  const income = integer(input.realizedResultBeforeExpenses, 'realizedResultBeforeExpenses', -Number.MAX_SAFE_INTEGER)
  const revaluation = integer(input.unrealizedRevaluation, 'unrealizedRevaluation', -Number.MAX_SAFE_INTEGER)
  const expenses = integer(input.expenses, 'expenses')
  const distributions = integer(input.distributions, 'distributions')
  const closing = opening + contributions + income + revaluation - expenses - distributions
  if (closing < 0n) throw new RangeError('Activos netos negativos: registrar insolvencia fuera de este modelo simplificado')
  return { unit: 'UMS', closingAssets: safe(closing, 'closingAssets'), netChange: safe(closing - opening, 'netChange') }
}

/** Regla prudencial ilustrativa propia, no política de los autores ni recomendación de inversión. */
export function prudentDistribution(input) {
  object(input, ['realizedSurplus', 'liquidCash', 'protectedReserve'])
  const surplus = integer(input.realizedSurplus, 'realizedSurplus', -Number.MAX_SAFE_INTEGER)
  const cash = integer(input.liquidCash, 'liquidCash')
  const reserve = integer(input.protectedReserve, 'protectedReserve')
  const spendableCash = cash > reserve ? cash - reserve : 0n
  const nonnegativeSurplus = surplus > 0n ? surplus : 0n
  return { unit: 'UMS', maximumDistribution: safe(nonnegativeSurplus < spendableCash ? nonnegativeSurplus : spendableCash, 'distribution') }
}

/** Padrón exclusivamente sintético; todos reciben igual cuota, sin evaluar mérito o ahorro. */
export function equalUniversalAllocation(total, beneficiaries) {
  const amount = integer(total, 'total')
  if (!Array.isArray(beneficiaries) || beneficiaries.length > 10_000 || Array.from(beneficiaries).some(id => typeof id !== 'string' || !/^demo-[a-z0-9-]{1,58}$/.test(id))) throw new TypeError('El padrón debe contener identificadores demo válidos')
  if (new Set(beneficiaries).size !== beneficiaries.length) throw new TypeError('Padrón duplicado')
  const ids = [...beneficiaries].sort()
  if (!ids.length) {
    if (amount !== 0n) throw new RangeError('No distribuir con padrón vacío')
    return { unit: 'UMS', allocations: [], retainedRemainder: 0, allocated: 0 }
  }
  const n = BigInt(ids.length), perPerson = amount / n
  return { unit: 'UMS', allocations: ids.map(id => ({ id, amount: safe(perPerson, 'allocation') })), retainedRemainder: safe(amount % n, 'remainder'), allocated: safe(perPerson * n, 'allocated') }
}

/** Gini de riqueza no negativa en una población cerrada; all-zero = 0 por convención. */
export function wealthConcentration(values) {
  if (!Array.isArray(values) || !values.length || values.length > 10_000) throw new TypeError('Población no vacía de hasta 10000 observaciones')
  const sorted = Array.from(values, (value, i) => integer(value, `wealth[${i}]`)).sort((a, b) => a < b ? -1 : a > b ? 1 : 0)
  const n = BigInt(sorted.length), total = sorted.reduce((sum, v) => sum + v, 0n)
  safe(total, 'totalWealth')
  if (total === 0n) return { total: 0, gini: { numerator: '0', denominator: '1', decimal: 0 } }
  const numerator = sorted.reduce((sum, v, i) => sum + (2n * BigInt(i + 1) - n - 1n) * v, 0n)
  const denominator = n * total
  return { total: Number(total), gini: { numerator: String(numerator), denominator: String(denominator), decimal: Number(numerator * 1_000_000n / denominator) / 1_000_000 } }
}

export function buildSyntheticExperiments() {
  const common = { seed: 100_000, years: 18, annualFeeBps: 0, annualInflationBps: 200 }
  const scenarios = [-500, 0, 300, 500].map(annualReturnBps => compoundScenario({ ...common, annualReturnBps }))
  const feeSensitivity = [0, 100, 200].map(annualFeeBps => compoundScenario({ ...common, annualReturnBps: 300, annualFeeBps }))
  const before = wealthConcentration([100_000, 900_000])
  const after = wealthConcentration([200_000, 1_800_000])
  return {
    schema: 'hscsg-ubc-thought-experiments-v1', unit: 'UMS',
    status: 'supuestos_sinteticos_sin_calibracion_sin_probabilidades_sin_pronostico',
    sourceDiscussed: 'https://www.digitalistpapers.com/vol2/berggruengardels',
    authorOfModels: 'Implementación metodológica original para HSCSG; no modelos reproducidos de Berggruen/Gardels',
    conventions: ['Retorno y comisión anuales neteados en puntos básicos sobre el saldo previo; no simula una tarifa contractual concreta.', 'Redondeo nominal hacia abajo por año y deflación al final; la resolución indivisible puede importar en saldos pequeños.', 'Aporte inicial por persona exógeno: el origen fiscal y su coste de oportunidad no se omiten de la discusión, pero no se estiman.', 'Se omiten impuestos, retiros, aportes posteriores, impagos de contrapartes y riesgos macroeconómicos; no atribuir eficacia causal.', 'Préstamo y subvención no se suman como dos activos independientes; el faltante de principal conserva asignación pendiente.', 'Cohorte fija e identificadores demo: no demuestra cobertura poblacional ni una identidad verificada.'],
    scenarios, feeSensitivity,
    liquidityCounterexample: { balance: reconcileFund({ openingAssets: 100_000, contributions: 0, realizedResultBeforeExpenses: 0, unrealizedRevaluation: 100_000, expenses: 0, distributions: 0 }), distribution: prudentDistribution({ realizedSurplus: 0, liquidCash: 0, protectedReserve: 0 }), interpretation: 'Aumentar el valor contable no crea por sí solo flujo de caja distribuible.' },
    equalEntitlementExample: equalUniversalAllocation(11, ['demo-c', 'demo-a', 'demo-b', 'demo-d', 'demo-e']),
    relativeInequalityCounterexample: { before, after, interpretation: 'El crecimiento proporcional uniforme deja el Gini relativo constante aunque suba la brecha absoluta. No refuta el modelo completo de Piketty ni estima un g macroeconómico; impide tratar r > g aislado como condición suficiente universal.' }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = process.argv.slice(2)
  const json = JSON.stringify(buildSyntheticExperiments(), null, 2) + '\n'
  if (args.length === 0 || (args.length === 1 && args[0] === '--json')) process.stdout.write(json)
  else if (args.length === 2 && args[0] === '--output') {
    // Artefacto generado: sólo escribir sobre salida previamente idéntica o archivo nuevo.
    const target = resolve(args[1])
    let old
    try { old = readFileSync(target, 'utf8') } catch (error) { if (error.code !== 'ENOENT') throw error }
    if (old !== undefined && old !== json) throw new Error('La salida existente difiere; revisar antes de reemplazarla')
    writeFileSync(target, json)
    process.stdout.write(`Experimentos sintéticos generados: ${target}\n`)
  } else throw new Error('Uso: node scripts/ubc-modelos.mjs [--json | --output ruta]')
}
