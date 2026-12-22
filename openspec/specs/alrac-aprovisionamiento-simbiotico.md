---
spec: alrac-aprovisionamiento-simbiotico
version: 0.2.0
layer: 2
date: 2026-12-21
author: Hermes, síntesis técnica para Isaac Ko
status: simulación local no vinculante
transducesFrom:
  - source: acuerdos humanos, retos IE, compromisos CLC y compensación RIF
    functor: distinguir obligación, entrega, aceptación y extinción por expediente
transducesTo: [corteSPP, pruebaFederada, ensayoTQ]
verification:
  mental: procedencia y restricciones
  simulation: pruebas y mallas deterministas
  laboratory: pendiente
---
# Aprovisionamiento simbiótico · SPP/0.2 · capa 2

## Purpose

Construir un corte reproducible sin custodia, sin solicitud de crédito y sin asumir equivalencia entre sistemas. SPP es una propuesta propia, no un estándar aprobado por sus referentes. Proyecciones de sólo lectura y casos ficticios; ninguna conexión externa. No asigna acciones, tokens, saldos ni permisos.

## Requirements

### Requirement: S1 Consentimiento antes de imputar
El cálculo SHALL ligar necesidad, acuerdo, desafío, compromisos, producción, evidencia y conciliación en una misión. Requiere salida sin perder vivienda, reconocimiento humano del cuidado y revisión independiente de daños y disputas. Los resúmenes parciales no satisfacen los prerrequisitos.

#### Scenario: Registro pendiente
- **GIVEN** un hito sin verificar o una objeción
- **WHEN** se calcula `corteSPP`
- **THEN** se muestra caja histórica sin declarar conciliado el expediente ni autorizar pagos.

### Requirement: S2 Una obligación y una vía
El corte SHALL exigir partida única, obligación y hecho únicos por prestación. Un vale presentado o una prestación no aceptada no cuentan. Un registro RIF informativo no genera contraprestación ni tipo de cambio. El coste de cumplir se incluye aun sin éxito.

#### Scenario: Duplicidad CLC y RIF
- **GIVEN** dos vías de liquidación del mismo hecho
- **WHEN** se reconstruye el corte
- **THEN** se rechaza entero, sin mutar la entrada.

### Requirement: S3 Conservación y vencimientos
El modelo SHALL limitar el cobro personal por la cuota Virginia de ese actor y el neto de servicios. Mantener patrocinios no reembolsables separados. Mostrar el máximo déficit temporal con un calendario de vencimientos, sin capital inicial y sin financiarse con anticipos.

#### Scenario: Mismo cierre, caja diferente
- **GIVEN** un abono posterior al vencimiento
- **WHEN** se compara con un abono temprano de igual importe
- **THEN** la brecha final coincide y la necesidad puente puede aumentar.

### Requirement: S4 Contabilidad separada
`ensayoTQ` SHALL verificar partidas simétricas por intercambio y límite local ±500 desde cero, en cada prefijo. Sólo TQ enteros. No implementar cambio ni exportar asientos. El camino de cada intercambio requiere pacto o autorización global explícitos.

#### Scenario: Límite intermedio
- **GIVEN** un uso de 2 000 TQ antes de compensaciones
- **WHEN** se ensaya bajo el límite individual local
- **THEN** no se admite ni se compensa retrospectivamente.

### Requirement: S5 Reproducción y pérdida de nodo
`pruebaFederada` SHALL distinguir cobertura ponderada, críticos y reproducción independiente con continuidad de donantes, sustitución y saldo neto de capacidades.

#### Scenario: Falta una pieza indispensable
- **GIVEN** cobertura de referencia 95 % sin un elemento crítico
- **WHEN** se ensaya la salida del proveedor
- **THEN** la reproducción no se considera compatible aunque el promedio siga alto.

## Alcance

[Contrato Virginia](alrac-virginia-pose.md) · [Módulo](../../src/core/lib/aprovisionamientoSimbiotico.ts) · [Pruebas](../../src/core/lib/aprovisionamientoSimbiotico.test.ts) · [Estudio](../../docs/virginia_pose_integration.md).

Principio anfibio: conservar la capacidad de presupuestar y simular sin transformar TQ físico (convención local 1 TQ = 1 kWh; ±500) en fiat, ZNU, unidades CLC, votos o patrimonio. Amid 35/35/30, CDS, 1a1v, γ-CARMIS y Postulado 4 sin cambio; sin medición de laboratorio. Ley I: veto por daño; II: no pagar por captar; III: ni el registro ni la simulación autorizan liquidación. El mapeo no implica afiliación institucional ni equivalencia matemática.
