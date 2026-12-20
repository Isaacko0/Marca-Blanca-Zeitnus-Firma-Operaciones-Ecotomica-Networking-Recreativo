# Modelos conceptuales de capital básico universal

**Uso:** investigación y contraste de supuestos. Son modelos originales de HSCSG, no una reproducción de un modelo econométrico de Berggruen/Gardels, una política vigente ni una recomendación financiera. Todos los importes son **unidades monetarias sintéticas indivisibles (UMS)**: no USD, ZNU, TQ, cuotas reales o derechos exigibles.

## 1. Reproducir antes de interpretar

```bash
node --test scripts/ubc-modelos.test.mjs
node scripts/verificar-ubc.mjs
node scripts/ubc-modelos.mjs --json
node scripts/ubc-modelos.mjs --output docs/ubc_escenarios_sinteticos.json
```

No requieren nuevas dependencias, credenciales, red ni acceso a estados del OS. El CLI no reemplaza una salida existente diferente: exige revisarla. El JSON versionado contiene supuestos e historia anual. La batería prueba propiedades del cálculo y casos negativos; no demuestra que una población real obtendría esos resultados.

## 2. Capitalización nominal, comisiones y precios

Para saldo inicial `S`, años enteros `T`, retorno anual `r`, comisión neteada anual `f` e inflación anual `p`, las tasas se expresan en puntos básicos:

$$A_0=S,\qquad A_{t+1}=\left\lfloor A_t\frac{10000+r-f}{10000}\right\rfloor.$$

$$A_T^{real}=\left\lfloor A_T\frac{10000^T}{(10000+p)^T}\right\rfloor.$$

- Redondear ocurre **al final de cada año**, no sólo al final del horizonte. No afirmar identidad con redondear una potencia cerrada general.
- La comisión se netea respecto al saldo previo por convención del experimento; no simula una tarifa contractual concreta.
- Se admiten pérdidas hasta agotar activos; tasas netas que implicarían saldo negativo se rechazan. No se financian descubiertos ni se oculta insolvencia.
- La ejecución usa enteros seguros y BigInt intermedio, y rechaza resultados fuera de precisión segura. Años: de cero a 120; retornos: de -10000 a 10000 pb; comisiones: de cero a 10000 pb; inflación: de -9900 a 10000 pb. Estos límites son del programa, no leyes económicas.

### Escenarios generados, no previsiones

Supuestos comunes: 100000 UMS iniciales, 18 años, inflación de 200 pb y comisión cero. Los valores siguientes proceden del JSON ejecutado:

| Retorno anual supuesto (pb) | Activos nominales finales | Valor a precios iniciales | Residuo tras principal nominal debido | Principal no cubierto por los activos |
|---:|---:|---:|---:|---:|
| -500 | 39716 | 27807 | 0 | 60284 |
| 0 | 100000 | 70015 | 0 | 0 |
| 300 | 170234 | 119190 | 70234 | 0 |
| 500 | 240654 | 168496 | 140654 | 0 |

**No hay probabilidades asignadas ni escenario «más probable».** Las tasas se eligieron para examinar mecanismos, no se estimaron desde datos de mercados o programas públicos.

Con retorno de 300 pb e inflación de 200 pb, cambiar la comisión supuesta de cero a 100 y a 200 pb produce respectivamente 170234, 142816 y 119607 UMS nominales; sus valores reales son 119190, 99993 y 83743 UMS. No es una estimación del coste de un fondo existente. La resolución indivisible contribuye al redondeo, especialmente con saldos pequeños.

## 3. Subvención y préstamo son contratos distintos

Para el ejemplo de una deuda nominal igual a `S`, sin interés y exigible al cerrar el horizonte:

$$pago\_desde\_activos=\min(A_T,S),$$
$$residuo=\max(A_T-S,0),\qquad faltante=\max(S-A_T,0).$$

En una subvención, el saldo del beneficiario es `A_T` sin devolver ese principal. En el préstamo modelado, el residuo y el pago suman `A_T`; no se contabiliza a la vez el mismo principal como subvención libre y deuda recuperada. Un faltante requiere decidir quién lo soporta —deudor, garante o presupuesto—; **no implica condonación, garantía ni financiación fiscal gratuita**. No se modela una obligación de ningún programa vigente.

La comparación mantiene el mismo aporte inicial exógeno para mostrar la diferencia contractual. No estima coste de financiación pública, rentabilidad social, impuestos, igualdad de oportunidades, desplazamiento de otras partidas, recuperaciones posteriores, evasión, fallos de contraparte o equilibrio general. Por ello no permite concluir que un préstamo es fiscalmente autosostenible.

## 4. Patrimonio no equivale a caja ni a renta

La identidad ilustrativa de un fondo, periodo y unidad es:

$$A_{cierre}=A_{apertura}+aportes+resultado\_realizado\_antes\_de\_gastos+revalorizacion\_no\_realizada-gastos-distribuciones.$$

En `reconcileFund`, `realizedResultBeforeExpenses` es el resultado realizado **antes de los gastos declarados en `expenses`**: esas partidas no deben solaparse. Se retiró el nombre ambiguo `realizedNetIncome`; el contrato rechaza ese campo antiguo, tanto solo como junto al nuevo. Por ejemplo, apertura 100 UMS, resultado antes de gastos 10 y gastos 3 cierran en 107 UMS. Introducir un resultado que ya descuenta esos mismos gastos y volver a declararlos sería una entrada semánticamente incorrecta; el programa no puede auditar la contabilidad externa ni detectarlo a partir de dos cifras aisladas.

La batería conserva también el contraejemplo de redondeo: semilla 1 UMS, dos años y retorno de 5000 pb, sin comisiones ni inflación, termina en 1 UMS con redondeo anual, frente a 2 UMS redondeando sólo al final. No se sustituye la recurrencia por una potencia cerrada general.

El experimento de liquidez aumenta el patrimonio contable de 100000 a 200000 UMS por revalorización, pero mantiene caja y excedente realizado en cero: no genera automáticamente capacidad de pago. Vender activos podría producir caja, pero requeriría registrar la venta, sus efectos y la regla legal de gasto; este ejemplo no la ejecuta.

`prudentDistribution` implementa **una opción prudencial propia para el ejemplo**, no una restricción universal de UBC o de todos los fondos:

$$D_{max}=\min\left(\max(excedente\_realizado,0),\max(caja-reserva,0)\right).$$

El aporte inicial de capital y un retiro autorizado de principal son categorías diferentes de un dividendo recurrente. Otras políticas de gasto pueden ser legítimas según el instrumento, pero deben explicitar financiación, liquidez, pérdidas y autorización; no presentarlas como rendimiento ya realizado.

## 5. Universalidad como base, no premio al mérito

`equalUniversalAllocation` recibe sólo presupuesto entero y padrón único de identificadores `demo-*`. No acepta horas trabajadas, ahorro, reputación, CDS o peso de voto. Cada persona recibe la misma cuota entera; el residuo indivisible se conserva en el fondo, no desaparece ni se asigna al operador.

$$cuota=\lfloor B/n\rfloor,\quad distribuido=n\cdot cuota,\quad residuo=B\bmod n.$$

Se prueba conservación, igualdad e independencia del orden de entrada; un padrón vacío no puede recibir presupuesto positivo. Esto demuestra una propiedad del algoritmo sobre una cohorte dada, **no** universalidad poblacional, titularidad jurídica, admisión justa ni identidad verificada. Tales mecanismos requieren decisiones y pruebas propias.

## 6. Desigualdad relativa y brecha absoluta

El Gini implementado es el de riqueza **no negativa** en una población cerrada:

$$G=\frac{\sum_{i=1}^{n}(2i-n-1)x_{(i)}}{n\sum_i x_i}.$$

Se conservan numerador y denominador exactos; el decimal se trunca para presentación. Con todos los saldos en cero se adopta `G=0` por convención. Deudas y riqueza neta negativa quedan fuera del dominio, no se recortan artificialmente a cero.

En el ejemplo, ambos saldos crecen en igual proporción y el Gini relativo sigue en 0.4, aunque crezca la brecha absoluta. No se estima un crecimiento macroeconómico `g`, ni se reproduce o refuta el modelo completo de Piketty. El ejemplo obliga a especificar concentración inicial, ingresos, ahorro, herencias, demografía, fiscalidad y qué desigualdad se pretende explicar antes de convertir `r > g` aislado en predicción universal.

## 7. Frontera con el OS y siguientes pruebas

Los scripts importan únicamente módulos estándar de Node. No llaman `calculateTotalDividend`, `processMonthlyPayout`, `revenueShare`, conversión, custodia o estados persistidos; no activan un fondo, servicio, política fiscal o cuenta real. No añaden una pantalla ni un store que duplique RBE.

El contrato de diseño está en [alrac-capital-basico-universal.md](../openspec/specs/alrac-capital-basico-universal.md). La [integración](capital_basico_universal_integration.md) distingue evidencia externa, reglas propias y deuda técnica del destino. Antes de cualquier adaptación operativa hacen falta fundamento jurídico, definición de la población, instrumentos de propiedad, gobierno, contabilidad, escenarios de liquidez/insolvencia y revisión de las contradicciones de unidades existentes.

No se evalúan aquí AUT/CDS, armonía, κ, retorno esperado, solvencia real o efectos causales. La verificación territorial y la publicación siguen siendo transiciones independientes y no autorizadas por ejecutar este script.
