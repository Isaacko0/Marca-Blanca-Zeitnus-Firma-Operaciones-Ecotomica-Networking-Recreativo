---
name: alrac-capital-basico-universal
version: 0.1.0
status: propuesta-arquitectonica-no-operativa
language: es
transducesFrom:
  title: "Universal Basic Capital: An Idea Whose Time Has Come"
  authors: ["Nicolas Berggruen", "Nathan Gardels"]
  url: "https://www.digitalistpapers.com/vol2/berggruengardels"
  published: "2025-12-11"
  consulted: "2026-12-19"
functor: "Correspondencia de diseño UBC → separación de derechos, patrimonio y flujos; no isomorfismo matemático demostrado"
transducesTo:
  existing: ["RBE capa A", "CaaS", "ecosistema cooperativo", "vesting", "gobernanza ALRAC"]
  implemented: ["análisis original", "experimentos metodológicos sin actuadores"]
  excluded: ["fondo real", "custodia", "API de inversión", "conversión TQ", "duplicación de store"]
verification:
  mental: "Contrato de revisión; requiere decisiones humanas sobre jurisdicción, población e instrumento"
  simulation: "Experimentos sintéticos en scripts/ubc-modelos.mjs; verificar con su batería Node"
  laboratory: "No autorizado; sin población, activos o servicios reales"
harmony: null
kappa: null
---

# Contrato de diseño: capital básico universal y capas económicas HSCSG

## 1. Alcance y semántica de estado

Esta especificación **no activa** propiedad, cuenta, impuesto, renta, préstamo, fondo, token, fideicomiso ni pago. Establece restricciones para una eventual extensión de capacidades existentes, motivada por el ensayo y contrastada en la [integración](../../docs/capital_basico_universal_integration.md).

Los verbos DEBE/NO DEBE se refieren al diseño que tendría que satisfacer una implementación futura. No prueban que el runtime actual ya cumpla esos requisitos. Los únicos cálculos implementados en esta tarea son experimentos propios en UMS, sin conexión al OS; sus supuestos están en [modelos](../../docs/capital_basico_universal_modelos.md).

## 2. Entidades de dominio, sin crear tipos runtime duplicados

| Concepto | Significado y no-equivalencias |
|---|---|
| Población cubierta | Universo definido por una política, con fecha, elegibilidad, recursos de revisión y tratamiento de exclusiones. No es automáticamente el listado de aportantes. |
| Derecho básico de capital | Regla de participación en un patrimonio según instrumento jurídico. No equivale a ingreso periódico, saldo ZNU, TQ, reputación o cuota de cómputo. |
| Patrimonio del fondo | Activos y pasivos valorados en una unidad y periodo definidos, con método y trazabilidad. No es caja inmediatamente distribuible. |
| Caja disponible | Recursos líquidos después de obligaciones y reservas documentadas. No incluye una revalorización sólo por estar registrada. |
| Aporte inicial | Transferencia de capital financiada; registrar contraparte fiscal o patrimonial. No llamarla rendimiento ganado por el beneficiario. |
| Distribución de rendimiento | Flujo sujeto a reglas de gasto, liquidez, riesgos y autorización. Puede ser cero; no se garantiza una renta por nombrar un fondo. |
| Principal recuperable | Deuda con obligación y asignación de pérdidas definidas. No es subvención libre ni patrimonio neto del receptor por el mismo importe. |
| Recompensa contributiva | Flujo suplementario con regla explícita de contribución. No debe reemplazar inadvertidamente el derecho básico universal. |
| Acceso al cómputo | Servicio/capacidad medido en su unidad; no una acción de una empresa salvo instrumento jurídico adicional. |

Si se implementa, los tipos se definirán canónicamente en la capa de dominio pertinente y se reexportarán, no se copiarán entre `lib/` y `state/`. Esta especificación no crea interfaces TypeScript aparentando una API disponible.

## 3. Requisitos y escenarios

### R1 — Universalidad delimitada, no condicionada por mérito

El diseño DEBE declarar población, fecha, exclusiones, procedimiento de admisión/reclamación y autoridad. NO DEBE etiquetar un programa como universal sin mostrar su denominador y cobertura. Dentro del universo básico elegido, NO DEBE derivar el derecho de ahorro previo, empleo, horas, reputación, CDS o capacidad de comprar una participación. Una contribución adicional PUEDE coexistir como capa explícita y separada.

**Escenario:** dos integrantes elegibles difieren en aportes o reputación. El derecho básico no cambia por esos atributos; un complemento contributivo tiene otra base y otro registro. Un excluido requiere motivo y posibilidad de revisión conforme a la política, no la ficción de que nunca existió.

**Evidencia actual:** `equalUniversalAllocation` verifica cuota igual sobre identificadores demo, igualdad ante reordenación, duplicados y conservación de residuo. No verifica identidad, elegibilidad real ni cobertura poblacional.

### R2 — Propiedad, ingreso, contribución y cómputo separados

El diseño DEBE representar por separado instrumento de propiedad, flujos distribuidos, contribuciones y servicios. NO DEBE incrementar una cifra llamada capital y deducir de ella que existe un derecho exigible o un pago realizado. RBE capa A sólo es un punto conceptual de conexión a un piso; no prueba por sí misma una participación accionaria.

**Escenario:** un usuario recibe acceso a un sistema de IA o un saldo de simulación. Sin instrumento jurídico, no aparece como accionista ni acreedor de un fondo real. Una cuota de cómputo no se suma como moneda a un balance.

**Evidencia actual:** inspección de interfaces y dependencias del experimento. El reconocimiento de derechos jurídicos permanece no implementado.

### R3 — Múltiples libros y unidades sin doble conteo

El diseño DEBE separar patrimonio, caja, rentas, deuda, aportes y reservas por unidad, periodo y titular. NO DEBE sumar USD, ZNU, TQ, kWh, reputación o derechos heterogéneos como si fueran dinero fungible. NO DEBE contar simultáneamente el mismo aporte como ingreso libre del receptor y principal ya restituido al fondo.

**Escenario:** el fondo presta una semilla y conserva una cuenta por cobrar. El patrimonio neto del receptor no se calcula ignorando su obligación; una recuperación no se registra además como una nueva aportación sin contrapartida.

**Evidencia actual:** identidades de `reconcileFund` y de subvención/préstamo en `compoundScenario`. No hay contabilidad completa de doble partida ni conciliación bancaria implementada.

### R4 — Distribución limitada por liquidez, reglas y pérdidas

Antes de cualquier distribución, el diseño DEBE verificar caja, obligaciones, reservas, regla legal de gasto y asignación de pérdidas. Una subida de valor de mercado NO DEBE presentarse como efectivo disponible sin operación y conciliación. NO DEBE garantizar retornos positivos ni financiar un piso con una tasa arbitraria configurada como si fuese observada.

**Escenario:** aumenta el valor contable pero no existe caja. No se anuncia un pago disponible. Si una política permite vender activos o consumir principal, esa operación y su autorización se describen como tales, no como dividendo ya realizado.

**Evidencia actual:** contraejemplo de revalorización sin caja y `prudentDistribution`. Esta última es una opción prudencial propia del ejemplo, **no** la política única requerida de todos los fondos; un aporte inicial de capital no se confunde con rendimiento recurrente.

### R5 — Pérdidas, costes y horizonte explícitos

El diseño DEBE incluir retornos negativos, comisiones, inflación, inmovilización, incertidumbre y coste de financiación cuando sean pertinentes. NO DEBE asignar probabilidad a escenarios sintéticos sin modelo/datos que la sostengan. Si un préstamo finaliza con activos inferiores al principal, el faltante conserva un responsable por decidir y NO DEBE borrarse mediante una garantía supuesta.

**Escenario:** una caída de activos impide recuperar el principal. El informe muestra lo recuperable y el faltante; no declara autofinanciación fiscal ni presume condonación al deudor. Un crecimiento nominal puede acompañarse de pérdida de poder adquisitivo.

**Evidencia actual:** escenarios negativos, cero y positivos; sensibilidad a comisiones y deflación. No hay calibración, pronóstico, modelo de financiación pública o recomendación de cartera.

### R6 — Fuente fiscal, dato y privacidad con fundamento independiente

Una contribución presupuestaria, impuesto, transferencia accionaria o dividendo de datos DEBE contar con instrumento, competencia, base, fecha y estado normativo. Una propuesta periodística o simulación de recaudación NO DEBE convertirse en un mandato vigente. El derecho básico NO DEBE exigir vender datos personales ni consentir tratamientos ajenos a la finalidad legal. El diseño DEBE minimizar datos y declarar límites de consentimiento y protección de menores.

**Escenario:** se estudia un impuesto de dependencia de datos. El proyecto conserva el supuesto agregado y su incertidumbre; no factura empresas, captura datos individuales ni atribuye derechos sobre datos de terceros por invocar UBC.

**Evidencia actual:** investigación documental; no existe actuador fiscal ni registro de personas reales.

### R7 — Gobierno no derivado automáticamente de riqueza

El diseño DEBE distinguir derechos patrimoniales, reglas de gasto y derechos de gobierno. NO DEBE introducir silenciosamente más voto por más capital o comprar legitimidad mediante aportes. La relación entre ciudadanía/afiliación, representación, custodia y gobierno —incluido el uso de 1a1v donde proceda— requiere decisión humana y estatutos explícitos; no se infiere del ensayo ni de un score.

**Escenario:** un aporte extraordinario no modifica por defecto la regla de gobierno del piso básico. La política patrimonial y la democrática son decisiones diferentes, con trazabilidad de aprobación y conflictos de interés.

**Evidencia actual:** contrato de revisión. No se alteraron estatutos ni algoritmos del OS.

### R8 — No activar rutas incompatibles por analogía

El diseño NO DEBE conectar UBC a `processMonthlyPayout`, `revenueShare`, una conversión, un vesting o una capa fiat sólo por compartir nombres. El adaptador futuro requiere revisión de financiación, unidades, permisos, idempotencia, persistencia y errores. La función RBE existente registra pagos en un ledger TQ; esa diferencia de dominio bloquea su reutilización automática para propiedad o renta financiera UBC.

**Escenario:** llega una asignación de capital. No se emite TQ, no se usa `priceParity` para fabricar un derecho accionarial y no se puntúa mérito para decidir la cuota básica. Se abre una revisión de diseño antes de cualquier migración.

**Evidencia actual:** los scripts metodológicos sólo importan módulos estándar Node; las pruebas aseguran ausencia de imports de `@core/` y de `fetch`. No se añadió store, pantalla, API, custodia ni conexión.

### R9 — Evidencia, derechos de autor y cambios temporales

El proyecto DEBE separar texto del ensayo, fuente primaria, fecha, proyección, política propuesta, norma vigente e inferencia propia. Las referencias malformadas DEBEN preservarse como tales en el registro; una fuente correcta encontrada independientemente NO DEBE hacer pasar el token original por validado. El análisis no concede permiso para copiar texto, traducciones sustitutivas, imágenes o activos de la fuente.

**Escenario:** la fuente asigna elegibilidad o un dividendo a un programa, pero una fuente oficial acota su alcance. Se conservan la formulación original como afirmación atribuida y la evidencia primaria con fecha; no se borra el desacuerdo ni se presenta una cifra histórica como saldo actual.

**Evidencia actual:** lectura completa y registro de cobertura; los metadatos bibliográficos atribuyen el ensayo a Berggruen/Gardels y registran por separado la byline del CMS.

### R10 — Verificación y autorización por fases

La verificación DEBE distinguir coherencia del contrato, tests del cálculo, regresiones del repo y laboratorio material. Un build o una identidad aritmética NO DEBE certificar titularidad, solvencia, reducción causal de desigualdad, AUT/CDS o capacidad del territorio. Los estudios humanos requieren consentimiento, protocolo, revisión competente y condiciones de parada.

**Escenario:** los tests del experimento pasan pero el runtime económico no se conecta. El resultado se comunica como verificación metodológica local. No se crea un piloto, un fondo, commit, push, PR o merge por completar esta plantilla.

**Evidencia actual:** pruebas y regresiones registradas en el expediente local. `harmony` y `kappa` siguen en `null`; γ-CARMIS real no es calculable sin mediciones y ponderaciones justificadas. Merge automático, publicación y piloto no se autorizan aquí.

## 4. Puertos futuros, no API implementada

Antes de cualquier desarrollo operativo se tendría que acordar, como mínimo:

1. Política de universo y protección de exclusiones, separada de contribución.
2. Instrumento de titularidad y entidad competente; respaldo de activos y pasivos.
3. Libro contable por unidad con conciliación de patrimonio, caja y reservas.
4. Regla de aportes iniciales, gasto, rescate, salida y asignación de pérdidas.
5. Gobierno, conflictos de interés, apelación y revisión de modificaciones.
6. Contrato de adaptador tipado a los módulos existentes tras resolver incompatibilidades; ningún pago por defecto.
7. Auditoría competente, protección de datos y métricas de cobertura/resultados.

No se publica un endpoint ni un JSON aparentemente ejecutable para estos puertos, porque sus decisiones jurídicas, políticas y materiales no están resueltas.

## 5. Trazabilidad de verificación

- Núcleo metodológico: `scripts/ubc-modelos.mjs`.
- Pruebas persistentes: `scripts/ubc-modelos.test.mjs` con `node --test`.
- Resultado determinista: `docs/ubc_escenarios_sinteticos.json`.
- Supuestos y resultados: `docs/capital_basico_universal_modelos.md`.
- Investigación, decisiones y referencias: `docs/capital_basico_universal_integration.md` y `docs/capital_basico_universal_fuentes.json`.

La existencia de estos archivos no equivale a haber ejecutado todos los requisitos futuros. El informe de cierre debe consignar comandos/códigos reales y pendientes. El laboratorio territorial y la validez jurídica permanecen **no verificados**.
