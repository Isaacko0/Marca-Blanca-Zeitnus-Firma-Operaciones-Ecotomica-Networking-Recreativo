---
spec: alrac-acuerdos-de-cuidado
version: "1.0.0"
layer: 4
status: prototipo_sintetico
credoSet: C_AcuerdosDeCuidado
harmony: null
kappa: null
gammaCARMIS: null
transducesFrom:
  - source: "https://regengoodroots.org/es/"
    functor: "separar_hecho_decision_y_efecto"
  - source: "https://unstats.un.org/sdgs/metadata/files/Metadata-05-04-01.pdf"
    functor: "explicitar_unidad_y_universo"
transducesTo:
  - src/core/lib/acuerdosDeCuidado.ts
  - scripts/ensayo-cuidados.mjs
verification:
  mental: "tsconfig.cuidados.json y revisión de las fronteras"
  simulation: "Vitest y node scripts/verificar-cuidados.mjs"
  laboratory: "sin piloto territorial"
autoMerge: false
---

# Acuerdos de cuidado · contrato de laboratorio

[Investigación](../../docs/regen_good_roots_integration.md) · [motor](../../src/core/lib/acuerdosDeCuidado.ts) · [pruebas](../../src/core/lib/acuerdosDeCuidado.test.ts) · [verificador](../../scripts/verificar-cuidados.mjs).

Correspondencia de diseño, no funtor matemático demostrado. Capa 4 coordina decisiones; no escribe en las capas de contabilidad física o monetaria. Ningún actor del ejemplo representa a una persona identificada. Un evento expresa una declaración, no una prueba de presencia, trabajo o recepción real.

## Vocabulario y límites de entrada

Un `Diario` es un objeto JSON plano para un ciclo sintético de 28 días ordinales, cuatro identidades A–D y regla `par` o `doble`. No hay reloj civil, plazos, zonas horarias, rol conectado ni escrutinio a distancia. `cuidados/1` admite hasta 512 eventos consecutivos numerados desde 1. Los importes son enteros entre 1 y 1 000 000 000 USM (unidades sintéticas de muestra). `sustituye: 0` significa alta inicial. Todo importe tiene como emisor de la promesa al titular; la declaración de recepción tiene su propio autor. Los minutos y noches son medidas, no activos.

- `agregar(diario, evento)` valida la historia y el resultado; no escribe en archivos o almacenes. El cliente conserva la entrada si hay error. Reintentar el mismo folio con idénticos campos es inocuo; una divergencia requiere revisión.
- `reconstruir(diario)` valida y devuelve los casos en orden de alta. Una instantánea es derivada, no autoridad. `balance` es diagnóstico **interno**; `banda` es un resumen limitado, no control de acceso.
- Se asume entrada local JSON ya analizada y un escritor. La API no protege un documento manipulado que siga siendo semánticamente válido, ni detecta claves repetidas que un analizador JSON haya descartado. No admite mezclar diarios, sincronizar nodos, importar archivos de terceros ni autenticar titulares. Los datos de simulación se generan en memoria.

## R1 · Consentimiento y separación de funciones

- Dado un borrador de tiempo sugerido por el asistente, cuando alguien que no sea su titular intenta aceptarlo, entonces se rechaza. La aceptación válida no computa minutos.
- Dado un caso en revisión, cuando lo atestigua el titular, la máquina o dos veces el mismo identificador, entonces se rechaza. La regla simple requiere un tercero y la doble dos distintos. `consentir` y `atestiguar` no son intercambiables.

## R2 · Una sola imputación primaria

- Dado un intervalo en minutos `[inicio, fin)` de duración positiva no superior a 1 440, cuando la cobertura declarada excede su duración o es negativa o fraccionaria, entonces se rechaza. Se admite cobertura completa o nula.
- Dados dos intervalos reconocibles para el mismo titular, si se solapan, aun con actividades distintas, no se reconoce el segundo. Se admiten extremos contiguos. Registrar una actividad simultánea secundaria requiere otro diseño; no fingir que no existe.

## R3 · Objeción y sustitución

- Cuando una persona objeta una propuesta en revisión, reconocida, reservada o habilitada, se suspende su efecto y no se admiten más vistos buenos. Una estancia ya aprobada conserva su bloqueo físico, no su condición de confirmada.
- Solo el titular retira. Una corrección enlaza un único caso retirado del mismo titular y clase, sin heredar votos. Requiere aceptación y revisión nuevas. Las recepciones declaradas son terminales: discrepancia posterior exige escalado externo, no modificación retroactiva.

## R4 · Reserva sin privilegios por aporte

- Si una estancia obtiene una sola conformidad, permanece en revisión. La segunda, de otra persona elegible, vuelve a comprobar tanto la plaza como el ocupante. Conflicto implica rechazo completo del evento.
- Las plazas `norte` y `sur` admiten una persona por noche. Dos intervalos `[a,b)` y `[c,d)` colisionan si `a < d && c < b`. Una reserva no prueba asistencia; una impugnación no permite expulsar y reasignar.

## R5 · Compromisos simulados por hito

- Una promesa activa por titular e hito (`aljibe` o `cocina`). Tras la aceptación se clasifica como condicionada; dos decisiones distintas de no titulares la habilitan, sin ingreso. Cada conformidad se refiere solo a ese folio, no a todas las promesas del mismo hito.
- Únicamente la cuarta persona puede declarar una recepción íntegra, con unidad USM y recibo numérico 1–9 999 no utilizado. Rechazar otra unidad, repetición o recepción parcial. No se procesa ningún pago ni existe saldo gastable.

## R6 · Trazabilidad y divulgación mínima

- Ante un folio no consecutivo, campos extra, esquema, rol o regla desconocidos, el diario falla. Tras serializar y reconstruir una historia válida se obtiene la misma proyección. Un cambio de regla simulado genera otro diario; no prueba la inmutabilidad del original.
- Con menos de tres titulares de tiempo reconocido se devuelve `sin desglose`; en otro caso solo una franja alrededor de tres horas totales. Son cortes de demostración, no umbrales de privacidad validados. El informe muestra el diario completo porque solo contiene ficción.

## R7 · Reproducibilidad y contraejemplos

- Para cada subconjunto de testigos y ambas reglas, un recuento independiente por intersección de conjuntos debe coincidir con los resultados del motor. No definir precisión si el volumen visible es cero.
- Con `AC` y un testigo, minutos omitidos y falsos positivos se cancelan en el total. Con `BD`, dos testigos disminuyen la precisión. Conservar ambos contraejemplos como regresiones; no generalizar su magnitud.

## R8 · Aislamiento y salida

- El único acoplamiento de tipos del motor es `ValueFlow` de HSCSG. Proyecta tipo y actor sin `znu`. Sin importar el store, disparar `contributionAccounting`, crear asientos TQ, determinar acceso básico, conectar mensajería ni descargar datos de RGR.
- El informe generado debe incluir el mismo ensayo que el JSON, sin red ni dependencias de ejecución externas. No exponer su exportación completa a datos personales. Cualquier integración operacional exige autorización, evaluación jurídica y triaxial separada.
