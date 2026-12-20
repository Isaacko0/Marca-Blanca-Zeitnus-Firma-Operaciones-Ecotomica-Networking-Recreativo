import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { compoundScenario, reconcileFund, prudentDistribution, equalUniversalAllocation, wealthConcentration, buildSyntheticExperiments } from './ubc-modelos.mjs'

const params = Object.freeze({ seed: 100_000, years: 18, annualReturnBps: 0, annualFeeBps: 0, annualInflationBps: 0 })
const fund = Object.freeze({ openingAssets: 100_000, contributions: 0, realizedResultBeforeExpenses: 0, unrealizedRevaluation: 0, expenses: 0, distributions: 0 })

test('el horizonte cero conserva principal, nominal y valor real', () => {
  const r = compoundScenario({ ...params, years: 0 })
  assert.equal(r.nominal, params.seed)
  assert.equal(r.realAtInitialPrices, params.seed)
  assert.deepEqual(r.history, [])
})
test('tasas cero no crean retornos y la subvención no es un préstamo', () => {
  const r = compoundScenario(params)
  assert.equal(r.grantRecipientAssets, params.seed)
  assert.equal(r.loanRecipientResidual, 0)
  assert.equal(r.uncoveredPrincipal, 0)
  assert.equal(r.loanRepaymentFromAssets, params.seed)
})
test('capitalización exacta sin redondeo coincide con potencia cerrada', () => {
  const r = compoundScenario({ ...params, years: 3, annualReturnBps: 10_000 })
  assert.equal(r.nominal, Number(BigInt(params.seed) * 2n ** 3n))
})
test('el redondeo anual difiere de redondear sólo la potencia final', () => {
  const r = compoundScenario({ ...params, seed: 1, years: 2, annualReturnBps: 5000 })
  assert.deepEqual(r.history.map(year => year.nominal), [1, 1])
  assert.equal(r.nominal, 1)
  const roundedOnlyAtEnd = 1n * 15_000n ** 2n / 10_000n ** 2n
  assert.equal(roundedOnlyAtEnd, 2n)
  assert.notEqual(BigInt(r.nominal), roundedOnlyAtEnd)
})
test('la pérdida total no promete devolver el principal con activos inexistentes', () => {
  const r = compoundScenario({ ...params, annualReturnBps: -10_000 })
  assert.equal(r.nominal, 0)
  assert.equal(r.loanRepaymentFromAssets, 0)
  assert.equal(r.uncoveredPrincipal, params.seed)
  assert.equal(r.loanRecipientResidual, 0)
})
test('la inflación reduce valor real sin crear una pérdida nominal inventada', () => {
  const r = compoundScenario({ ...params, years: 1, annualInflationBps: 10_000 })
  assert.equal(r.nominal, params.seed)
  assert.equal(r.realAtInitialPrices, params.seed / 2)
})
test('la comisión neteada puede eliminar la rentabilidad supuesta', () => {
  const r = compoundScenario({ ...params, annualReturnBps: 300, annualFeeBps: 300 })
  assert.equal(r.nominal, params.seed)
})
test('las comisiones mayores y los retornos menores no mejoran el resultado con iguales supuestos', () => {
  const highFee = compoundScenario({ ...params, annualReturnBps: 300, annualFeeBps: 100 })
  const lowFee = compoundScenario({ ...params, annualReturnBps: 300 })
  const negative = compoundScenario({ ...params, annualReturnBps: -100 })
  assert.ok(highFee.nominal <= lowFee.nominal)
  assert.ok(negative.nominal <= params.seed)
  assert.deepEqual(params, { seed: 100_000, years: 18, annualReturnBps: 0, annualFeeBps: 0, annualInflationBps: 0 })
})
test('el déficit de principal sigue visible y nunca se suma dos veces la subvención', () => {
  for (const rate of [-500, 0, 300]) {
    const r = compoundScenario({ ...params, annualReturnBps: rate })
    assert.equal(r.loanRepaymentFromAssets + r.uncoveredPrincipal, params.seed)
    assert.equal(r.loanRecipientResidual + r.loanRepaymentFromAssets, r.nominal)
    assert.equal(r.grantRecipientAssets, r.nominal)
  }
})
test('entradas no finitas, fraccionales, inseguras y fuera de límites se rechazan', () => {
  for (const seed of [NaN, Infinity, -1, 0.5, Number.MAX_SAFE_INTEGER + 1, '100', true]) assert.throws(() => compoundScenario({ ...params, seed }))
  for (const years of [-1, 0.5, 121]) assert.throws(() => compoundScenario({ ...params, years }))
  assert.throws(() => compoundScenario({ ...params, annualReturnBps: -10_001 }))
  assert.throws(() => compoundScenario({ ...params, annualReturnBps: -10_000, annualFeeBps: 1 }))
  assert.throws(() => compoundScenario({ ...params, annualInflationBps: -10_000 }))
})
test('el resultado inseguro produce error, no precisión silenciosa', () => {
  assert.throws(() => compoundScenario({ ...params, seed: Number.MAX_SAFE_INTEGER, years: 1, annualReturnBps: 10_000 }), /precisión segura/)
})
test('campos ajenos o ausentes no introducen mérito, probabilidades u oráculos', () => {
  assert.throws(() => compoundScenario({ ...params, probability: 1 }))
  assert.throws(() => compoundScenario({ seed: 1 }))
  assert.throws(() => prudentDistribution({ realizedSurplus: 1, liquidCash: 1, protectedReserve: 0, unrealizedGain: 1 }))
})
test('la identidad del fondo conserva entradas y salidas separadas', () => {
  const input = { ...fund, contributions: 30, realizedResultBeforeExpenses: -10, unrealizedRevaluation: 50, expenses: 3, distributions: 7 }
  const r = reconcileFund(input)
  assert.equal(r.closingAssets, input.openingAssets + input.contributions + input.realizedResultBeforeExpenses + input.unrealizedRevaluation - input.expenses - input.distributions)
  assert.equal(r.netChange, r.closingAssets - input.openingAssets)
})
test('el resultado antes de gastos evita la base neta ambigua y rechaza el campo antiguo', () => {
  const input = { ...fund, openingAssets: 100, realizedResultBeforeExpenses: 10, expenses: 3 }
  assert.equal(reconcileFund(input).closingAssets, 107)
  const { realizedResultBeforeExpenses, ...withoutResult } = input
  assert.throws(() => reconcileFund({ ...withoutResult, realizedNetIncome: 7 }), /Campos ausentes o ajenos/)
  assert.throws(() => reconcileFund({ ...input, realizedNetIncome: 7 }), /Campos ausentes o ajenos/)
  assert.equal(realizedResultBeforeExpenses, 10)
})
test('revalorización sin caja no se convierte en reparto disponible', () => {
  const value = reconcileFund({ ...fund, unrealizedRevaluation: 100_000 })
  assert.ok(value.closingAssets > fund.openingAssets)
  assert.equal(prudentDistribution({ realizedSurplus: 0, liquidCash: 0, protectedReserve: 0 }).maximumDistribution, 0)
})
test('el límite prudencial respeta caja, reservas y excedente realizado', () => {
  for (const surplus of [-10, 0, 10, 100]) for (const liquidCash of [0, 5, 50, 200]) for (const protectedReserve of [0, 10, 500]) {
    const r = prudentDistribution({ realizedSurplus: surplus, liquidCash, protectedReserve })
    assert.equal(r.maximumDistribution, Math.min(Math.max(0, surplus), Math.max(0, liquidCash - protectedReserve)))
  }
})
test('balances negativos, insolvencia fuera del modelo y caja inválida no se ocultan', () => {
  assert.throws(() => reconcileFund({ ...fund, distributions: fund.openingAssets + 1 }), /insolvencia/)
  assert.throws(() => reconcileFund({ ...fund, contributions: -1 }))
  assert.throws(() => prudentDistribution({ realizedSurplus: 1, liquidCash: NaN, protectedReserve: 0 }))
})
test('la cuota es igual, independiente del orden y conserva el residuo no distribuido', () => {
  const ids = ['demo-c', 'demo-a', 'demo-b']
  const a = equalUniversalAllocation(11, ids)
  const b = equalUniversalAllocation(11, [...ids].reverse())
  assert.deepEqual(a, b)
  assert.equal(new Set(a.allocations.map(x => x.amount)).size, 1)
  assert.equal(a.allocated + a.retainedRemainder, 11)
  assert.deepEqual(ids, ['demo-c', 'demo-a', 'demo-b'])
})
test('la conservación de la cuota universal se verifica en un rango determinista', () => {
  for (let n = 1; n <= 10; n++) for (let total = 0; total <= 100; total++) {
    const ids = Array.from({ length: n }, (_, i) => `demo-${i}`)
    const r = equalUniversalAllocation(total, ids)
    assert.equal(r.allocations.reduce((sum, x) => sum + x.amount, 0) + r.retainedRemainder, total)
    assert.equal(r.allocated, r.allocations.reduce((sum, x) => sum + x.amount, 0))
    assert.equal(new Set(r.allocations.map(x => x.amount)).size, 1)
    assert.ok(r.retainedRemainder < n)
  }
})
test('padrón duplicado, no sintético, con huecos o población vacía no recibe activos', () => {
  assert.throws(() => equalUniversalAllocation(1, ['demo-a', 'demo-a']))
  assert.throws(() => equalUniversalAllocation(1, ['persona-real']))
  assert.throws(() => equalUniversalAllocation(1, new Array(1)))
  assert.throws(() => equalUniversalAllocation(1, []))
  assert.deepEqual(equalUniversalAllocation(0, []).allocations, [])
})
test('el Gini es cero para igualdad y para todos-cero según la convención declarada', () => {
  assert.equal(wealthConcentration([10, 10, 10]).gini.decimal, 0)
  assert.equal(wealthConcentration([0, 0]).gini.decimal, 0)
})
test('crecimiento proporcional conserva desigualdad relativa, no necesariamente brecha absoluta', () => {
  const before = wealthConcentration([100, 900]).gini
  const after = wealthConcentration([200, 1800]).gini
  assert.equal(BigInt(before.numerator) * BigInt(after.denominator), BigInt(after.numerator) * BigInt(before.denominator))
  assert.ok((1800 - 200) > (900 - 100))
})
test('el Gini rechaza deudas, huecos y magnitudes inseguras en este modelo restringido', () => {
  for (const input of [[], [-1, 2], [1.5, 2], new Array(1), [Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER]]) assert.throws(() => wealthConcentration(input))
})
test('los experimentos son deterministas, serializables y honestos sobre sus supuestos', () => {
  const a = buildSyntheticExperiments()
  assert.equal(JSON.stringify(a), JSON.stringify(buildSyntheticExperiments()))
  assert.deepEqual(JSON.parse(JSON.stringify(a)), a)
  assert.equal(a.status, 'supuestos_sinteticos_sin_calibracion_sin_probabilidades_sin_pronostico')
  assert.ok(a.conventions.length > 0)
  assert.ok(a.scenarios.some(x => x.uncoveredPrincipal > 0))
})
test('la herramienta no importa actuadores, datos reales ni lógica del runtime económico', () => {
  const source = readFileSync(new URL('./ubc-modelos.mjs', import.meta.url), 'utf8')
  const imports = source.split('\n').filter(line => line.startsWith('import '))
  assert.ok(imports.length > 0)
  assert.ok(imports.every(line => /from 'node:/.test(line)))
  assert.equal(source.includes('fetch('), false)
  assert.equal(source.includes('@core/'), false)
})
