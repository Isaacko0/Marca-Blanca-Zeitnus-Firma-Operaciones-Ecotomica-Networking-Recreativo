---
spec: alrac-virginia-pose
version: 1.0.0
layer: 2
date: 2026-12-21
author: Hermes, análisis para Isaac Ko
status: ensayo sintético sin autorización de operación
transducesFrom:
  - source: Virginia IE v2 y cuatro círculos
    functor: separar nominal, caja y cuotas
  - source: PoSE/1 y autoprovisión recíprocamente remunerada
    functor: acotar coincidencia sin imputar causalidad
transducesTo: [virginiaPose, informe-de-mision]
verification:
  mental: contrato, tipado y contraste de la base
  simulation: Vitest y réplica entera independiente
  laboratory: no realizado
---
# Virginia × PoSE · VPR-01 · capa 2, análisis con supervisión de capa 4

## Purpose

Explorar distribución para una misión y un corte. Sin asientos, altas, cobros, derechos residuales ni dictamen de cumplimiento. La palabra functor nombra el mapeo de diseño, no una demostración matemática.

## Requirements

### Requirement: V1 Separación y caja
El modelo SHALL usar solo servicios externos conciliados y entregados menos devoluciones, costes y provisión, en centavos MXN de prueba. Ningún alta, anticipo, cuota, préstamo, subsidio interno o RCE nominal se acepta como servicio. Expediente por corte, sin suma de reevaluaciones.

#### Scenario: Cargo no entregado
- **GIVEN** un servicio no entregado con costes ya comprometidos
- **WHEN** se evalúa `simularVirginia`
- **THEN** el neto del cobro queda pendiente, el coste permanece y el déficit no se reparte.

### Requirement: V2 Atribución y revisión independiente
El modelo SHALL exigir evidencia distinta por actividad, un expediente consolidado por actor y círculo, revisión externa y corte válido. Ponderar E P A R C K V en puntos base por actor y círculo, sin jerarquía. El veto o una impugnación congela toda la propuesta.

#### Scenario: Misma actividad en dos círculos
- **GIVEN** dos referencias al mismo hecho o evidencia
- **WHEN** se calcula una propuesta
- **THEN** se rechaza el lote, incluso si se cambió de beneficiario.

### Requirement: V3 Conservación
La propuesta SHALL distribuir por restos mayores con desempate por clave estable, primero círculos 15/20/35/30 y después participantes. Si no hay peso se retiene el círculo.

#### Scenario: Un centavo
- **GIVEN** un centavo positivo y nadie en C3
- **WHEN** se prorratea el fondo
- **THEN** se mantiene un centavo en espera, no se inventa beneficiario ni se trasvasa a otro círculo.

### Requirement: V4 Intersección PoSE
El adaptador `acotarRetorno` SHALL exigir mismo corte, misión, importes y asignación completa, y tratar el retorno como subconjunto del neto anterior a la provisión. No aumenta caja.

#### Scenario: No hay vínculo individual
- **GIVEN** un retorno compatible menor que el excedente
- **WHEN** la cuota de un actor cabe en el resto no atribuible
- **THEN** el extremo inferior es cero aunque la misión sea compatible; con veto no se emite intervalo.

### Requirement: V5 Transferencia y demanda
`ensayarRed` SHALL contabilizar intentos fallidos, adaptación y recuperación; `mapearNecesidades` agrupa señales voluntarias únicas sin crear obligaciones. `cobertura` usa solo la propuesta del actor y una meta explícita positiva.

#### Scenario: Ninguna transferencia
- **GIVEN** todos los intentos fallan con trabajo de adaptación positivo
- **WHEN** se compara contra trabajo separado
- **THEN** la cooperación puede costar más y la expresión de interés no altera el reparto.

## Fronteras, contrato y pruebas

[Motor](../../src/core/lib/virginiaPose.ts) · [Pruebas](../../src/core/lib/virginiaPose.test.ts) · [Estudio](../../docs/virginia_pose_integration.md) · [Referencia previa](alrac-tq-virginia.md).

Entradas propias: `Corte`, `Aporte`, `ServicioExterno`, `Senal`. No se duplican tipos de estado ni se importa una rama inédita. El adaptador proyecta sólo campos de salida de PoSE/1. Principio anfibio: no se cotiza un servicio en TQ (1 TQ = 1 kWh, límite ±500); no hay puente ni escritura en ZNU/CaaS, `valueDual` o ReFi. Canasta, crédito, caducidad, 1a1v, CDS, reparto Amid 35/35/30 y gobernanza preexistente permanecen fuera. Ley I: veto; II: trabajo y autonomía no son saldo; III: estados desconocidos explícitos. γ-CARMIS y armonía no calculables. No aprobar integración operativa sin revisión humana, licencia, medición territorial y validación triaxial. No ampliar por analogía el Postulado 4.
