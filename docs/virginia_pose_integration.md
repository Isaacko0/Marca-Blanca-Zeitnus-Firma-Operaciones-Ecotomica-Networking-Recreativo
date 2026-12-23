# ¿Quién cobra cuando se construye una casa?

**Autoprovisión recíprocamente remunerada · Virginia × PoSE · SPP/0.2**<br>
ZEITNUS / HSCSG · Nota de investigación aplicada · 21 de diciembre de 2026. Desarrollo original para Isaac Ko. No hay transacciones ni resultados territoriales en esta investigación.

## 01 · La cuenta que cambia la decisión

El dato decisivo no es cuántos compradores tendría una red. Es cuánto llega al hogar, para qué puede usarlo y cuándo. Si una comunidad gana $250,000 y los reparte, la familia no puede presupuestar los $250,000 completos salvo que le correspondan, los haya cobrado y pueda destinarlos a la obra.

| Supuesto del ejercicio (MXN) | Brecha final | Pico sin caja inicial |
|---|---:|---:|
| El hogar recibe $250,000 el día 12 | $80,000 | $80,000 |
| Mismo abono, el día 45 | $80,000 | $260,000 |
| $250,000 era el fondo y al hogar le toca la mitad, día 12 | $205,000 | $205,000 |
| No se extingue la obligación en especie; se incurre en su coste | $210,000 | $210,000 |
| Patrocinio condicionado, cuota personal temprana de $250,000 | $180,000 | $180,000 |

**Decisión recomendada:** validar una prestación pequeña que un tercero compraría aunque no existiese la red. No financiar una vivienda con las cifras del ejercicio. Una brecha no es una recomendación de crédito.

El primer producto sería un informe de adaptación y mantenimiento para un huerto de bajo coste. Debe incluir una alternativa de no compra, materiales disponibles, límites de la recomendación, calendario de tareas y un registro reutilizable. La familia decide qué parte comparte. Ni su intimidad ni su permanencia en la vivienda son contraprestaciones.

La ruta de lectura es [ensayo de campo](virginia_pose_protocolo.md), [fuentes](virginia_pose_fuentes.json), [reparto](virginia_pose_resultados.json) y [federación](spp_resultados.json). Las claves Z, R, A, G, C, M y P remiten a fichas; las P son antecedentes, no revisiones nuevas.

## 02 · Qué se compra y qué debe seguir libre

Un servicio de investigación aplicada vende trabajo entregable: comparar dos alternativas bajo restricciones locales, documentar incertidumbre y acompañar una prueba. El coste incluye cómputo, soporte, revisión, fallos, garantía, captación comercial y tiempo de entrega. La participación en el diseño no requiere comprar. Una licencia abierta puede permitir la venta; no obliga a regalar cada servicio ni confiere derechos sobre obras de terceros [P01–04, P28].

**Separar cinco hechos.** Un pago acredita financiación tras conciliación; una bitácora puede acreditar aprendizaje, incluso un fallo. La instalación exige prueba funcional. La autonomía exige uso sostenido contra referencia. La réplica exige un segundo equipo. No son cinco peldaños que el dinero desbloquea. Publicar un resultado negativo y conservar el derecho a no participar son resultados válidos.

| Ejercicio | Cálculo | Lo que falta |
|---|---|---|
| Servicio de $100, variable $60 | Margen de contribución $40 | Fijos, impuestos, retrabajo y capacidad |
| Biblioteca de $5,000 | Con 35 % de $25 netos por compra, mínimo 572 compras | Pago mínimo, comisiones y margen por pedido |
| Capital hipotético | 2 % × $1,000 / $1,000,000 = 0.002 % | Entidad, emisión, títulos, registros y derechos |

El último cálculo sólo ilustra una fracción del capital inicial. No hay entidad acreditada, promesa de reparto, cartera, cambio ni emisión. La vía exploratoria es un comprobante de participación sin rendimiento, no una expectativa accionaria. Una denominación distinta no elimina obligaciones legales.

Tampoco se revenden claves o créditos de un proveedor. El importe de $5 sirve para estudiar costes de agrupación, no como oferta aplicable a todos los medios [P01–02, P21]. No sumar el presupuesto del producto, el reparto Amid y los círculos: son bases y políticas distintas. Una bitácora audiovisual necesita autorizaciones independientes del trabajo realizado.

## 03 · Cuatro versiones que conviene distinguir

**Virginia nominal [Z01–03].** Con RCE de 1,000 y paridad ilustrativa 10, el ejecutable devuelve 39 posiciones activas, ninguna con nombre asignado, USD 33,000 nominales y 3,300 ZNU. Usar un tercio exacto importa: nueve veces 333.33 dejaría tres centavos menos. El campo `totalRCEs` da 27,000; sumar a su vez acumulados de padres e hijos da 90,000 por solapamiento. Ninguna de estas magnitudes es un estado bancario.

La función de cumplimiento toma como entrada semilla tres RCE y como resultado la suma nominal. Así produce 11 incluso sin ventas registradas. La diferencia nominal de 30,000 no prueba fraude ni pérdida: falta una fuente independiente de activos si se pretende pagar. Un importe inferido no es rentabilidad observada.

**Factores agregados.** En `virginiaRevenueShare`, el multiplicador común K = (0.5 + AUT medio)(0.5 + ics) se cancela en LᵢK / ΣLⱼK para K positivo. La etiqueta CDS usa `ics()`, no una lectura individual. Crucé AUT 0.1 y 0.9 con extremos 0 y 1 de ese indicador; coincidieron los 39 brutos en las cuatro ejecuciones. El redondeo individual produjo 3,300.06 frente a 3,300. No extrapolar a cualquier lógica de retención o puerta MJ.

**Gateway y autogestión [Z05, Z17].** El gateway incorpora actividad de nodo y usa al menos un marcador provisional; no es la función anterior. En el adaptador asociado de otro repositorio, un premio activa una bandera de rendimiento. Es una señal de historial, no evidencia económica.

**WhatMatters no es una sola función.** La compensación de obligaciones de `whatmatters.ts` [Z06] es distinta de los desafíos IE y de una encuesta voluntaria. `mapearNecesidades` acepta un corte por persona y tema; 1,000 señales fabricadas no equivalen a pedidos, clientes únicos observados ni deudas.

## 04 · La corrección que aporta IE

El módulo posterior sí resuelve una parte del problema [Z07–14, Z16]. `ie-protocol-fee.ts` comprueba comisión + neto = bruto. `ie-protocol.ts` comprueba suma de cuotas ≤ tramo. El segundo control admite resto. Ambos pueden pasar sin que haya negocio, dinero cobrado o prestación verificada.

| Bruto en unidades enteras IE | Comisión | Neto | Cuotas 3 : 2 : 1 | Resto |
|---:|---:|---:|---|---:|
| 1 | 0 | 1 | 0 / 0 / 0 | 1 |
| 101 | 10 | 91 | 45 / 30 / 15 | 1 |
| 10,000,000,000 | 1,000,000,000 | 9,000,000,000 | 4,500 / 3,000 / 1,500 millones | 0 |
| 10,000,000,001 | 700,000,000 | 9,300,000,001 | 4,650 / 3,100 / 1,550 millones | 1 |

**Hallazgo de diseño:** el tramo aplica la nueva tasa al importe completo, no sólo a la fracción superior. Una unidad más en este borde cambia el neto en 300,000,001 unidades. Antes de adoptar esa política, decidir expresamente entre tramos integrales y marginales. No se cambió ni se recomienda trasladar la tarifa a vivienda. No son pesos.

La tabla RCE de nivel tres devuelve 27 personas de referencia, 39 posiciones y coeficiente 33. No equivale al denominador de pesos efectivos de una misión. IE usa clase, posición y bonificaciones; la prueba VPR las excluye para no incentivar altas o patrimonio previo. El estado de interfaz contiene comprobaciones de participación y votos; `released` y `claimable` no constituyen recibos. Se ejecutaron funciones aritméticas, no un ciclo contractual en producción.

**Regla para una futura interfaz:** distinguir resultado calculado, autorización humana, envío externo, confirmación, reversión y cierre. Nunca crear una nueva orden por volver a abrir el informe.

## 05 · Atribuir trabajo sin multiplicar dinero

El ensayo de huerto de Virginia es independiente del de vivienda. Las cuatro líneas de servicios aportan $15,000, $10,000, $10,000 y $5,000. Restar $20,000 de costes deja $20,000. El documento de los círculos usa valor total en ZNU [Z04]; aplicarlo aquí al neto en MXN es una hipótesis explícita y no una paridad.

| Círculo | Bolsa | Expedientes y propuestas en MXN |
|---|---:|---|
| C1 · conocimiento | 3,000 | A 1,836.21 · B 1,163.79 |
| C2 · infraestructura | 4,000 | B 4,000.00 |
| C3 · realización | 7,000 | A 3,798.45 · C 3,201.55 |
| C4 · adopción | 6,000 | C 3,162.79 · D 2,837.21 |

A reúne $5,634.66, frente a $5,000 con reparto igual dentro de cada círculo. No se deduce que la primera distribución sea más justa. C2 tiene un solo perfil: mientras tenga peso positivo, el tamaño de su puntuación no cambia su cuota. Una bolsa pequeña o monopólica puede dominar más que el esfuerzo relativo.

**Vector experimental:** beneficio externo 25, producción 20, mejora de autonomía 15, réplica 15, mantenimiento 10, conocimiento compartido 10 y labor de verificación 5. Cada entrada va de 0 a 10,000; no se premia ser el propio revisor. V es trabajo de verificación sobre otro producto, no autoridad para acreditarse. Son preferencias de diseño, no estimadores causales. Al variar un componente de A en C3 cada vez, su total va de $5,115.49 a $5,810.57 en la malla probada.

Se consolidan expedientes por actor y círculo con hechos distintos. Los restos mayores se asignan primero a bolsas y luego a perfiles, con desempate por clave. Se retiene una bolsa sin peso; una disputa bloquea el conjunto. El desempate puede favorecer claves repetidas: auditar sesgo antes de uso periódico [M02, M06–08].

## 06 · Cuánto del retorno pertenece realmente a A

El margen de una misión no identifica el beneficio de terceros. Un tercero pudo ahorrar gracias al diseño y aun así comprar el mismo servicio que pensaba comprar. Primero hay que medir el ahorro neto contra una alternativa equivalente; después, el gasto adicional atribuible al beneficio recibido. No volver a sumar como externalidad la prestación comprada [P08–09].

**Prueba de intersección.** Sea F el neto antes de reservas, D la propuesta para A y Q la parte del neto ligada a retorno adicional, todos del mismo corte y con la misma base de coste. Si sólo conocemos los totales, la cantidad común X queda entre:

    máximo(0, D + Q − F)  ≤  X  ≤  mínimo(D, Q)

El límite inferior se obtiene asignando primero todo lo no vinculado a A; el superior asignándole primero el retorno vinculado. Es una cota de solapamiento de importes, no un intervalo de confianza. Los extremos individuales de varios participantes no se pueden sumar libremente.

Con F = $20,000, D = $5,634.66 y Q = $8,000, **X puede ser cero** y también llegar a $5,634.66. Se necesita trazar cada encargo hacia una contribución y comparar contra compras ordinarias. Con Q = $19,000 el límite inferior sube a $4,634.66. Con veto o panel incompleto no se da un intervalo.

`acotarRetorno` se contrastó contra `cuenta()` del laboratorio local PoSE/1, sin importarlo al repositorio. Se probaron cinco casos: base, daño, ausencia de medición, compra ordinaria y provisión. Conciliar montos y fecha no autentica folios: dos conjuntos diferentes pueden sumar lo mismo. Exigir cruce transacción a transacción antes de cualquier atribución pública.

El MEP compara beneficio externo neto con el coste total del episodio. El CRE divide el retorno atribuible por la necesidad propia. Un CAR alto puede coexistir con CRE cero. SPP conserva sólo una declaración de PoSE: no transforma cobertura en causalidad.

## 07 · Una prestación, una obligación

El protocolo de aprovisionamiento simbiótico (SPP) organiza una **revisión de expediente**. El alias de misión enlaza siete registros. Las estructuras se prueban con datos de laboratorio. Los nombres de organizaciones indican precedentes, no convenios, certificaciones ni acceso a sus servicios.

| Registro | Evidencia mínima y decisión |
|---|---|
| Necesidad | Partida, contrafactual, coste, fecha, trabajo y reserva. No duplicar el ahorro. |
| Acuerdo | Consentimiento previo, uso de tierra, titularidad de mejoras, cuidado y salida protegida. |
| Desafío | Entregable, criterios, responsables, revisores y corte. Un voto no es un depósito. |
| Compromiso | Una vía por obligación, proveedor y receptor, evidencia y coste adicional. |
| Producción | Ventas externas entregadas y conciliadas, devoluciones, costes y provisiones. |
| Evidencia | Funcionamiento, objeciones, daño y declaración PoSE, sin inferir ecoimpacto. |
| Conciliación | Recibo identificable, emisor, origen, restricciones, fecha e importe efectivamente asignado. |

En RGR [G01–03] el asistente propone; la persona acepta y otra confirma. No se delega la custodia. En el laboratorio local de cuidados, una hora propuesta pasa por 0, 0, 60 y 0 minutos reconocidos al proponer, aceptar, atestiguar y objetar. No se borran las horas de trabajo ni el reclamo por una objeción: se suspende la conclusión.

CLC [C01–04] distingue presentación, prestación y extinción. El ensayo local reconoce sustitución sólo cuando el titular confirma el cierre y se cumplen las condiciones de la partida. Cantidad de vales ≠ precio. Una referencia no comprueba calidad. Las prestaciones parciales se separan en partidas disjuntas antes del corte. Un segundo registro RIF del mismo hecho sólo puede ser informativo, nunca otra liquidación.

El ejemplo agregado del insumo cuadra $15,000 = $9,000 + $6,000, pero deja tres compromisos y dos hitos sin justificar. No permite saber si un pago parcial era legítimo: faltan correspondencias por hito y recibos. No migrarlo automáticamente.

## 08 · Qué puede y qué no puede aportar la federación

En la Red de Intercambio Federada (RIF) observé en Go una suma firmada de asientos y persistencia a través de PostgreSQL. Su documentación distingue la piscina multilateral de los acuerdos bilaterales y el código usa la global si no se especifica otra [R03, R06–07]. Un asiento equilibrado dice cómo se distribuyen posiciones, no si llegó una pieza o quedó resuelta la necesidad.

En Automaton [A01–05], el módulo revisado atribuye procedencia a un fork. Hay estructuras en memoria y apuntes que clasifican como bilaterales nodos distintos. No es equivalente a consultar el pacto. La paridad de CaaS tampoco aporta prueba de precios actualizados. **Decisión:** RIF conservaría su libro propio; ZEITNUS lee sólo una conciliación autorizada. No portar el motor ni conectar una tesorería.

| Ejercicio de tres nodos, no asientos RIF | ZAM | FAB | GDL |
|---|---:|---:|---:|
| ZAM recibe de FAB, pacto bilateral | −400 | 400 | 0 |
| FAB recibe de GDL, permiso global | −400 | 100 | 300 |
| GDL recibe de ZAM, permiso global | −200 | 100 | 100 |

El límite local se aplica tras cada movimiento, no al saldo final. El recorrido −2,000 seguido por +3,000 tiene suma aritmética +1,000, pero ambos extremos incumplen ±500 por cuenta [Z15]. Los límites documentales de nodo RIF, por ejemplo 1,000, 5,000 y 20,000 TQ por nivel, no se heredan como líneas individuales [R04, R10]. Nunca fragmentar identidades para eludirlos.

Los catálogos y productos compuestos sirven para identificar materiales [R05]. Para vivienda faltan servicios, reservas, calidad, reposición y capacidad real de entrega. La energía incorporada estimada no es una medición de electricidad útil, carbono evitado o valor social. QR, NFC, terminales y operación local son superficies posibles, no ensayos de conectividad realizados aquí.

## 09 · Tres coberturas y una prueba de caja

Base de $750,000: insumos y servicios por $500,000, trabajo por $180,000 y reserva por $70,000. Sin terreno, coste financiero ni cotización local. Los supuestos de diseño, herramientas y fabricación evitan $80,000, $70,000 y $50,000 sobre partidas diferentes. El objetivo baja a $550,000. Si una misma compra aparece en dos ahorros, rechazar la segunda imputación.

El escenario añade una descomposición explícita, no observada: $700,000 cobrados menos $200,000 de costes dejan un fondo de $500,000. Con perfiles únicos en C1 y C3, A reúne la mitad y una constancia sintética registra el abono de $250,000. Un patrocinador distinto aporta $100,000 sin condición. El gasto sustituido por una prestación puntual y extinguida es $130,000; cumplir cuesta $10,000 adicionales. No se valoraron vales a un precio de mercado.

| Medida | Numerador sobre $550,000 | Resultado |
|---|---:|---:|
| CAR comercial personal | $250,000 | 45.45 % |
| CAR de caja con patrocinio | $350,000 | 63.64 % |
| CAR mixto con especie neta | $470,000 | 85.45 % |

La necesidad pagadera es $550,000 − $130,000 + $10,000 = $430,000. No volver a sumarle los ahorros. El pico es el máximo diario de obligaciones vencidas menos abonos utilizables acumulados, con cero inicial y compensación al cierre de día. Día 10: patrocinio. Día 12 o 45: abono. Día 15: coste de cumplir. Día 30: trabajo e insumos. Día 60: reserva. Al retrasar el abono, el pico llega a $260,000 aunque la brecha final se conserve.

En las 240 combinaciones, 120 tienen un pico superior a la brecha final. Ninguna cubre la meta; las brechas van de $80,000 a $635,000. No constituyen frecuencias de mercado. El estado `compatible` sólo describe cobertura y controles del expediente, no PoSE ni una autorización. Un saldo anterior no documentado no entra.

## 10 · Reducir la meta sin borrar el trabajo

La cartera de nueve servicios del insumo plantea ventas de $124,000 mensuales y contribución de $66,450. Antes de costes omitidos, el resultado anual sería $797,400. Si sólo la mitad llega al proyecto, el CAR inicial pasa de 1.0632 a 0.5316. La remuneración de quien produce ya incluida en la obra no debe contarse además como coste comercial por las mismas horas. Usar partes de trabajo separados.

**Revisión del escenario del 90 %.** Cubrir el 90 % del presupuesto completo con recursos internos dejaría $75,000 de caja por conseguir. Pero eso supone que la remuneración y la reserva también se pueden sustituir. Mantenerlas en efectivo y aplicar la reducción sólo a los $500,000 elegibles cambia la conclusión:

| Sustitución de insumos | Caja protegida | Ventas al 40 % de margen y 100 % de asignación | Ventas si llega la mitad del margen |
|---|---:|---:|---:|
| 0 % | $750,000 | $1,875,000 | $3,750,000 |
| 50 % | $500,000 | $1,250,000 | $2,500,000 |
| 90 % | $300,000 | $750,000 | $1,500,000 |

Son umbrales previos a fijos no contemplados. Las contribuciones comunitarias no son mano de obra gratuita por defecto. Esta tabla es otro contrafactual: no la acumules con las reducciones de la página anterior.

Los seis pares de meta e ingreso del insumo también se conservan en `vivienda`: son supuestos, no escalones observados. El ejemplo separado de huerto con ventas de $9,000 y costes de $3,000 arroja un CAR de proyecto de 1.2 sobre $5,000 sólo si se le asigna todo el margen. No es prueba de que una persona haya recibido $6,000. El primer recibo con valor probatorio será un pago conciliado a un beneficiario identificable bajo un acuerdo previo.

## 11 · ¿Es más barato investigar juntos?

Para n equipos con n problemas cada uno, el trabajo separado cuesta n² veces la investigación original t. En la red hay n originales y n(n−1) intentos. Cada intento cuesta a minutos; cada fallo exige rehacer el original. Con k éxitos y h minutos de coordinación, el ahorro es:

    ahorro = k × t − n(n − 1) × a − h

En 27 equipos hay 729 problemas y 702 posibles transferencias. El 96.30 % de ahorro es un techo con transferibilidad perfecta y coste de coordinación y adaptación cero. No es una predicción. La difusión en 200 aldeas de Malawi muestra por qué una sola fuente puede no bastar [M01]; no importamos su tasa de adopción.

Con originales de 600 minutos, intentos de 180 y coordinación de 16,200, hacen falta **238 transferencias útiles** para ahorrar tiempo. Con 351, el trabajo baja de 7,290 a 6,156 horas: 1,134 horas menos, 15.56 %. Si no funciona ninguna, se pierden 2,376 horas. Sólo 99 de 225 combinaciones ahorran tiempo. Dinero ahorrado y minutos rescatados no se suman entre sí.

**CAPF:** suma ponderada de la fracción utilizable por insumo, con topes en la demanda y reserva del proveedor descontada. En cada componente se cuentan unidades comparables, y los pesos se fijan antes del ensayo. Truncamiento conservador a millonésimas. La capacidad ofrecida debe ser exclusiva de ese plan; sin control de agenda no puede prometerse a otro proyecto.

Quitar al proveedor de la unión deja 95 % de cobertura y una estructura incompleta. Incluso al 100 % no declarar reproducción si un donante pierde continuidad. La versión estricta exige además prueba independiente y ganancia neta positiva de una capacidad homogénea. Se prueban banderas, no la realidad física. Las 27 fichas de `red` cruzan tres fines, nueve capacidades y tres tipos de experimento, no 27 plazas de afiliación.

## 12 · Fronteras de integración y trazabilidad

**Persona:** recibe un servicio y puede negarse a documentar su vida. **Agente:** propone, resume, compara y mantiene referencias; no se aprueba a sí mismo. **Comunidad:** fija reglas, acuerda titularidad y conserva medios de salida. La prueba prioriza una función material aunque no se venda nada. La arquitectura de subsistemas autónomos es una orientación de diseño, no una equivalencia formal ni una garantía de disponibilidad [P23–24].

| Evidencia | Decisión | Contrato y control |
|---|---|---|
| Z01–06, Z16–17 | No financiar con posición, alta o premio | V1–V3 · `simularVirginia` |
| Z07–14 | Comparar dos conservaciones; nunca llamar pagos | `federacion.cjs`, casos IE |
| G01–03 y C01–04 | Separar autoría, cuidado, aceptación y extinción | S1–S2 · `puentes.cjs` |
| P08–09, M09 | Retorno acotado y doble contrafactual | V4 · `acotarRetorno` |
| M01–03, M07–08 | Señales sin deuda; control de partes iguales | V5 · red y sensibilidad |
| R02–10, Z15, A01–05 | Una liquidación; límites y reservas locales | S2–S5 · `corteSPP`, `ensayoTQ`, `pruebaFederada` |

En una futura interfaz, consultar primero recursos y composición, luego registrar conformidad por fuera de cualquier medio de pago. Ocho rutas de `docs/api.md` [R02]: `/api/products`, `/api/accounts/me`, `/api/store/composite`, `/api/store/composite/{id}/composition`, `/api/ledger/transactions`, `/api/fund/balance`, `/api/federation/balance/{remoteNode}` y `/api/organization/{id}/services`. Crear un compuesto sería escritura; queda excluida. No se probaron peticiones al servicio.

**Sin conexión:** capturar propuestas con identificador estable y versión del acuerdo. No aceptar saldos globales antiguos. Al reconectar comparar contra la autoridad de cada registro, deduplicar, aislar conflictos y corregir por contrapartida. Este diseño de sincronización es futuro; hoy se procesa un único corte en memoria. No se promete entrega única en una red distribuida.

## 13 · Límites científicos y derechos

**Método.** Investigación aplicada y análisis de sensibilidad determinista. Se descompuso el insumo en siete áreas: Cosateca, servicios de cómputo, vivienda, externalidades, Virginia, interoperabilidad comunitaria y federación. Se contrastaron código, licencias, documentación y estudios. No se hizo una revisión sistemática ni se estimó efecto causal. La muestra de campo es inexistente. Los escenarios son deliberados, sin ponderaciones probabilísticas.

En la malla comercial 48 de 300 casos no tienen fondo. Los 35 cambios individuales de puntuación no cubren correlaciones. Los modelos financieros presuponen costes conocidos sin inflación ni valor temporal; no incluyen disponibilidad de suelo, permisos, carga de cuidados no detectada o simultaneidad entre misiones. La literatura sobre vivienda asistida y bibliotecas de objetos respalda estudiar estos problemas, no extrapolar resultados locales [P06, P16, P19]. No se han calculado AUT, CDS, armonía, κ ni γ-CARMIS territoriales.

**Derechos.** RIF [R01], LPF 1.0, atribuye a discapacidad5 y nombra `https://github.com/discapacidad5/red-de-intercambio-federada` como repositorio principal, diferente del enlace consultado. Revisar con el titular cualquier reutilización, acceso por red, venta, bifurcación, atribución, compatibilidad, hospedaje y combinación. El §7 se refiere a ingresos brutos anuales por hospedaje del software, no al margen de cada taller. El §12 no equivale a un permiso general para una marca blanca propietaria. Esta propuesta no incluye código, interfaces gráficas ni textos íntegros de esos proyectos.

En México no tratar los círculos como reparto estatutario de cooperativas de productores: art. 28 LGSC [M04]. Verificar consumo, privacidad, titularidad, servicios financieros, vivienda y permisos antes de operar [P30–36]. La ausencia de reclutamiento es una condición, no dictamen de legalidad [M05]. Ni el acceso público ni la atribución sustituyen permisos. No hay afiliación, despliegue ni piloto aprobados.

## 14 · Cómo comprobarlo en el repositorio

Base de contraste `47f4d61e38f5b94c0ab2fef79ea752856b5db499`. Usar la instalación de desarrollo revisada con Node 24, TypeScript, esbuild, Vitest y Python 3. Los experimentos son deterministas y no requieren datos externos. No instalar dependencias de otros proyectos. Desde la raíz:

```sh
node node_modules/typescript/bin/tsc -p tsconfig.virginia-pose.json
node node_modules/vitest/vitest.mjs run src/core/lib/virginiaPose.test.ts src/core/lib/aprovisionamientoSimbiotico.test.ts
node scripts/virginia/ensayo.cjs --comprobar
node scripts/virginia/federacion.cjs --comprobar --visor Casa.html
python -X utf8 scripts/virginia/validar.py
```

No omitir `--comprobar` al auditar: sin ella se regeneran las instantáneas. `--visor` crea una página independiente; no se registra como nueva ruta del OS. Opcionales sólo con archivos locales revisados: añadir `--pose RUTA_TS` al primer ensayo para contrastar `cuenta`; `node scripts/virginia/puentes.cjs RUTA_CUIDADOS_TS RUTA_CLC_TS` compara transiciones originales de laboratorios locales. No son clientes de proveedores. El segundo necesita también sus tipos vecinos.

**Diccionario.** `caja`: escala %, costes y provisión en MXN, línea diferida (−1 ninguna), ingresos, pendiente, déficit, fondo y A–D en centavos. `red` de Virginia: tamaño, tasa objetivo, éxitos enteros, adaptación, coordinación, separados, compartidos, ahorro en minutos y mínimo útil. `sensibilidad`: componente desde 0, puntuación y A–D. `malla` SPP: fase, día de prestación, día de cobro, patrocinio condicionado, fondo MXN, % del ahorro supuesto; luego efectivo, especie neta, ajustado, brecha y pico en centavos, y pendientes. `metas` y `cartera` están en pesos y fracciones; IE en enteros propios. Los extremos no se acumulan.

Los dos contratos son [Virginia](../openspec/specs/alrac-virginia-pose.md) y [SPP](../openspec/specs/alrac-aprovisionamiento-simbiotico.md). El verificador Python compara por fila y por beneficiario; los registros de prueba no contienen datos de hogares.
