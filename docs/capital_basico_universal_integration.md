# Capital básico universal: integración crítica en HSCSG

**Fuente de partida:** Nicolas Berggruen y Nathan Gardels, [*Universal Basic Capital: An Idea Whose Time Has Come*](https://www.digitalistpapers.com/vol2/berggruengardels), Digitalist Papers, **11 de diciembre de 2025**. **Corte de consulta:** 19 de diciembre de 2026. **Estado:** investigación y contrato de diseño; no fondo, impuesto, API, custodia, cuenta o piloto operativo.

## 1. Resultado y decisión de alcance

La intuición útil del ensayo es que repartir ingresos y repartir derechos sobre activos son decisiones distintas. Si parte del valor generado por IA queda en manos de propietarios, la arquitectura debe preguntar **quién posee, quién puede decidir, quién recibe flujos, quién financia el acceso y quién absorbe pérdidas**, no sólo cuánto se paga cada mes.

Esto no demuestra que una forma de UBC sea superior a UBI, reduzca causalmente desigualdad o pueda financiarse sin costes. UBC y transferencias universales pueden coexistir; acceso al cómputo no equivale a propiedad de la infraestructura que lo presta. Las valoraciones normativas del ensayo sobre trabajo, solidaridad o transferencias no se importan como hechos comprobados.

**Decisión:** extender el mapa económico y los criterios de revisión de RBE/CaaS/cooperativas/vesting, sin duplicar módulos ni convertir un ensayo en un servicio financiero ficticio. Se incorporan análisis español original, un contrato no operativo y experimentos reproducibles independientes del runtime. No se alteran saldos, reglas de voto, instrumentos legales ni cuentas reales.

## 2. Procedencia, autoría y permisos

- Se leyeron íntegramente las cuatro secciones y las **47 notas** del ensayo. El [registro de fuentes](capital_basico_universal_fuentes.json) clasifica individualmente esas notas: inventariar no equivale a verificar 47 fuentes independientes.
- Los metadatos `citation_author` identifican a Berggruen y Gardels y `citation_publication_date` a 2025/12/11. La byline y el campo `author` del CMS/JSON-LD muestran Matty Smith; se conservan separados, sin convertir una cuenta editorial en coautoría intelectual automática.
- `datePublished` observado: `2025-12-11T01:13:00-0500`; `dateModified`: `2025-12-07T22:23:32-0500`. No se interpreta ese orden como una revisión científica posterior ni se inventa una fecha de edición.
- No se observó licencia abierta en los metadatos, footer o enlaces de derechos revisados. El intento de una ruta de términos devolvió 404; **eso no concede permiso ni prueba que no existan otros términos**.
- El repo recibe análisis, bibliografía factual, requisitos y código metodológico propios. No recibe el artículo, una traducción sustitutiva, imágenes, logos, figuras, bases completas o servicios de terceros. Copias de trabajo y auditorías sensibles permanecen sólo localmente.
- Atribuir, parafrasear o usar «fair use» no certifica cumplimiento. No existe umbral universal de caracteres. El README histórico declara MIT, pero GitHub no detectó una licencia raíz: resolver esa discrepancia corresponde al titular; esta tarea no inventa permisos ni licencia el material ajeno.

## 3. Método y cobertura verificable

Se priorizaron fuentes oficiales, publicaciones de datos fechadas, texto normativo y evidencia académica con alcance identificado. Se separan afirmación del ensayo, observación, modelo, opinión, proyección, cálculo propio e hipótesis. Tres noticias del mismo documento no constituyen tres verificaciones independientes.

El registro reúne **89 entradas de consulta y 84 URLs literales distintas**, incluidas consultas parciales y errores, no 89 fuentes plenamente verificadas. Nueve registros decisivos recibieron una segunda comprobación directa durante la integración. En particular se volvió a descargar el CSV EPI fijado por commit y el ZIP de datos DFA de la Reserva Federal, sin ejecutar código de esas fuentes. Esos bytes y cálculos se preservan en el expediente local, no se redistribuyen como una base propia.

Las notas tienen 15 contrastes materiales, 12 parciales, 14 no verificadas, tres repetidas y tres de contexto no verificado. Estas categorías son **cobertura de esta investigación**, no un score de calidad del ensayo. Las entrevistas no verificadas y referencias contextuales se conservan como tales; no sirven de prueba económica.

El vintage estadístico importa: una tabla revisada de 2026 no reconstruye lo que podía observar una noticia de 2024. Asimismo, una norma de 2026 no convierte retrospectivamente un anuncio de 2025 en un programa ya operativo.

## 4. Afirmaciones económicas: conservar el mecanismo, limitar la conclusión

| Tema del ensayo | Contraste y límite | Decisión para HSCSG |
|---|---|---|
| Concentración bursátil 10%/93% | Axios precisa patrimonio bursátil de hogares, no todo el mercado ni toda la riqueza. DFA usa percentiles de riqueza neta; la rúbrica de acciones/fondos no suma automáticamente pensiones. El vintage original no se recuperó. | Todo indicador declara grupo, activo, denominador, trimestre y edición; no reutilizar 93% como dato actual sin su instantánea. |
| Productividad 86% / remuneración 27% | El archivo EPI de la edición 2025-09-03 da **87,3% y 32,7% para 1979q4–2025q2**. No se identificó el origen exacto de 86/27. Pay incluye prestaciones; productividad neta y compensación de trabajadores privados de producción/no supervisores no son poblaciones idénticas. | Suspender el par del ensayo como dato verificado; conservar brecha descriptiva sin atribuirla íntegramente a IA. |
| IA y 60% del empleo | FMI describe exposición potencial en economías avanzadas y complementariedad; el propio ensayo reproduce esa distinción. No es 60% de empleos eliminados. | No convertir exposición, automatización de tareas, adopción, desplazamiento y desempleo neto en una sola variable. |
| `r > g` | Es un mecanismo condicionado, no condición suficiente universal de desigualdad creciente. Piketty lo aclara; importan ahorro, consumo, impuestos, demografía, herencia y propiedad inicial. | Declarar qué desigualdad se mide y qué mecanismos se modelan. Un ejemplo proporcional no refuta el modelo completo ni estima un `g`. |
| UBI frente a UBC | Flujo y patrimonio son diferentes, pero un fondo colectivo puede pagar transferencias universales; una dotación de capital también requiere financiación redistributiva. | Comparar combinaciones a coste público comparable; no asumir exclusión lógica ni solidaridad automática. |
| Dividendo de datos: 1% / USD 434 millones | Original Blue Sky 2022 y anexos no localizados. El ensayo habla de ingresos territoriales de actividades seleccionadas, no de capitalización bursátil ni todo el valor de datos. | Cifra atribuida **no verificada**: no presupuesto disponible, tasa vigente ni ingreso futuro aprobado. |
| Préstamo semilla retornable | Recuperar principal nominal no cubre necesariamente inflación, financiación, administración o pérdidas. El mecanismo hipotético no es la semilla federal aprobada de Trump Accounts. | Separar subvención, deuda, recuperación, coste fiscal y pasivos contingentes; no fabricar solvencia con circularidad contable. |

### Concentración: comprobación actual sin sustituir el pasado

Para 2023:Q3, la descarga DFA consultada suma TopPt1, RemainingTop1 y Next9 en `Corporate equities and mutual fund shares`, y divide por el total de los cinco grupos. El resultado comprobado es **87,13%** con esa edición, no una reproducción de la instantánea de enero de 2024. La Fed documenta correcciones y revisiones; no se atribuye toda la diferencia al mismo ajuste sin comparar archivos históricos. La concentración sigue siendo fuerte; la precisión del denominador y la edición sigue siendo indispensable. [eco-S03–S05]

### La brecha EPI no identifica por sí sola una causa

La metodología armoniza el deflactor de las series comparadas, y la remuneración típica utiliza prestaciones imputadas. No se importa como explicación que toda diferencia provenga de usar deflactores distintos. La serie no permite aislar la contribución causal de IA frente a negociación, poder de mercado, comercio, fiscalidad, composición o desigualdad salarial. [eco-S06–S10]

## 5. Precedentes institucionales: matriz comparativa

### 5.1 Ocho experiencias internacionales

| Caso | Lo contrastado | Qué no autoriza inferir |
|---|---|---|
| Noruega — GPFG | Patrimonio estatal, ahorro intergeneracional y financiación del presupuesto; reglas de gasto y responsabilidades institucionales. | Cuenta personal, cuota negociable o dividendo directo a cada ciudadano; el retorno real esperado no es garantía. [int-NO01–NO03] |
| Alaska — PFD | Fondo público más dividendo autorizado, con residencia y otros requisitos; las inversiones y apropiación median el pago. | Propiedad rescatable de una cuota del principal, cobertura sin condiciones o dividendos específicamente de IA. [int-AK01–AK03] |
| Singapur — CPF | Seguridad social con cuentas y cotizaciones para colectivos elegibles; usos/retiros dependen de cuenta y reglas. | Acciones universales de un fondo soberano; que todos puedan retirar todo a los 55; que «594» sea USD actual. [int-SG01–SG05] |
| Australia — superannuation | Sistema de múltiples fondos; obligación patronal para trabajadores elegibles, aportes de miembros y acceso condicionado. | Un solo fondo nacional, aportación adicional simétrica obligatoria del trabajador o eficacia causal probada por el tamaño de activos. [int-AU01–AU03] |
| Japón — NISA | Comenzó en 2014; nueva estructura desde 2024. Ventaja fiscal sobre rendimientos elegibles, con límites y productos, no dotación pública inicial. | Deducción fiscal por aportar, universalidad efectiva para quien no puede ahorrar o capital garantizado. [int-JP01–JP03] |
| Reino Unido — Child Trust Fund | Inicio operativo 2005, cohorte histórica y cierre a nuevas cohortes en 2011; las cuentas existentes siguen madurando. | Que 2003 fuera la apertura operativa, que las cuentas se abolieran o que saldo menos aportación estatal sea rendimiento/efecto causal. [int-UK01–UK04] |
| Alemania — Frühstart-Rente | Principios de diseño en diciembre de 2025; ley publicada el **11-12-2026** y entrada general el **01-01-2027**, con reglas por cohortes/retroactividad. | Pago observado desde 2026 a todos los menores de 6–17, exención perpetua o retiro libre a mayoría de edad. [int-DE01–DE04] |
| Trentino-Alto Adige/Südtirol | Incentivo regional estructurado a previsión complementaria infantil, con solicitud, residencia y coaportación para anualidades siguientes. | Sólo Provincia de Trento, un piloto sin reglas, o un valor futuro libremente consumible garantizado. [int-IT01–IT02] |

La nueva ley alemana se verificó en el texto oficial y su artículo de entrada en vigor. La promulgación no demuestra que ya haya pagos o resultados antes del comienzo general. El incentivo italiano pertenece a la Región autónoma; se conserva el 404 del enlace secundario original y se identifica la alternativa oficial, sin «repararlo» como si hubiera funcionado.

### 5.2 Estados Unidos y California

| Mecanismo | Estado y distinción comprobados | Consecuencia de diseño |
|---|---|---|
| TSP/FERS | Plan laboral federal; el 1% automático usa sueldo básico, no el importe ahorrado. | Todo porcentaje necesita base de cálculo explícita; no es una apertura universal. [usa-E01–E02] |
| Extensión inspirada en TSP | S.1526 figura **Introduced**, propone un programa separado con reglas sobre trabajadores e ingreso bruto. | Proyecto, ley, financiación y operación son estados distintos. No confundir el 1% sobre sueldo, ingreso o ahorro. [usa-E03–E05] |
| CalPERS | Beneficio definido y colectivos públicos; apertura al público general es posibilidad del ensayo, no oferta acreditada. | No transformar una pensión en cuenta de inversión abierta mediante una interfaz. Saldo histórico de USD 588 mil millones no corroborado aquí. [usa-E10] |
| CalSavers | Roth IRA posimpuestos, sin aporte/match patronal permitido; ya existe adhesión individual bajo requisitos. | No tratar aportación como deducible ni proponer como inédita toda adhesión fuera del empleador. [usa-E06–E09] |
| CalKIDS | Beca pública con cohortes e incentivos; hasta USD 1500 es máximo condicionado, no importe base de cada alumno. | Beca, cuenta, titular/controlador y beneficiario son roles diferentes; las familias no aportan directamente a la beca. [usa-E11–E13] |
| ScholarShare 529 | Ahorro educativo privado; ventajas sujetas a gastos y reglas aplicables, no exención absoluta para cualquier uso. | Vincular visualmente cuentas no fusiona su régimen jurídico. Agregados de 2025 no corroborados aquí. [usa-E14–E15] |
| Trump Account | Cuenta y piloto de aporte federal tienen elegibilidad diferente. La semilla de USD 1000 requiere ciudadanía, nacimientos **2025–2028**, SSN y elección conforme a reglas. | No asignarla a todo menor de ocho años ni deducir depósito por la mera apertura de cuenta. [usa-E16–E19] |
| Retiros y actualización operativa | La ley no contiene los tramos 18/25/30 ni tributación general como plusvalías de la nota 43. IRS confirma autoinscripción desde octubre de 2026, pero el aporte federal requiere elección separada. | Separar elegibilidad, cuenta creada, reclamada, aporte elegido y dinero depositado. Una actualización de 2026 no describe retrospectivamente el trámite de 2025. [usa-E16–E22] |

No se publica un catálogo tributario para uso individual ni se determina elegibilidad de una persona real. Las reglas tienen fecha/jurisdicción y deben revalidarse para cualquier decisión operativa competente.

## 6. Auditoría bibliográfica sin reescribir la fuente

Los tokens originales y las localizaciones independientes aparecen separados en el registro.

- Nota 1: volumen `18` frente a ficha primaria `128(9)`; no convertir el error de volumen en falsedad de todo el estudio.
- Nota 3: el DOI original `https://doi.org/10.59576/sr.1073` no identifica el trabajo Best/Dogra de informe 1072. El propio PDF oficial imprime la discordancia: no se atribuye únicamente a los ensayistas. La resolución independiente se conserva como tal.
- Notas 4, 8, 19, 30 y 47: hay rutas fallidas o discordancias visibles/href, incluidos espacios. Un resultado encontrado por título no valida el token original.
- Nota 12: el año bibliográfico 2005 difiere de la publicación localizada de 2025; la corrección bibliográfica no valida la magnitud de una predicción laboral.
- Notas 34 y 38: la cifra fiscal y el resumen de encuesta no cuentan con reproducción primaria suficiente en esta revisión.
- Notas 42–43: reglas de propuesta y ley aprobada no son intercambiables; su diferencia es material, no sólo tipográfica.

## 7. Triple perspectiva y correspondencia no equivalente

| Perspectiva | Aporte | Restricción |
|---|---|---|
| Persona/comunidad | Acceder a recursos y capacidad productiva sin depender exclusivamente de empleo o ahorro previo. | Una promesa de activos no cubre necesidades de hoy; no imponer deuda, venta de datos o barreras de acceso encubiertas. |
| Agente | Contrastar evidencias, conservar procedencia, ejecutar cálculos limitados y señalar incompatibilidades. | No certificar ley/solvencia, abrir cuentas, medir armonía intuitivamente o convertir código de ejemplo en institución legítima. |
| HSCSG/CaaS | Separar base material, reglas de derechos, contabilidad y recompensas de contribución. | No absorber propiedad jurídica en ZNU/TQ ni sustituir derecho básico por reputación/CDS; una analogía no es un funtor demostrado. |

Como referencia de trabajo se consultaron las Leyes MJ del vault autorizado: proteger base material, no confundir valor/contribución con saldo y mantener lucidez sobre evidencia y límites. No se republica ese contenido privado ni se afirma que un índice financiero mida autonomía territorial.

## 8. Arquitectura encontrada: reutilizar conceptos, bloquear conexiones automáticas

Base leída: `47f4d61e38f5b94c0ab2fef79ea752856b5db499`. Los números de línea siguientes corresponden a esa base, no a una certificación global de implementación.

| Capacidad existente | Evidencia de código | Aporte aprovechable y límite |
|---|---|---|
| RBE | `src/core/lib/rbe.ts:47–77,334–354` | Distingue capa A de otras capas, pero un cálculo de dividendo no prueba propiedad, cobertura, fondos ni identidad verificada. |
| Pago RBE | `rbe.ts:438–478` | Registra pagos en `tq.balances`/`tq.transactions` desde `RBE_SYSTEM`. **No reutilizar** para financiar UBC: existe una diferencia de dominio y falta conciliar respaldo/caja/derechos. |
| CaaS | `src/core/lib/caas.ts:12–27,50–74` | Tiers y reparto ponderado por flows/AUT/CDS pueden ser complementos contributivos; no son cuota universal ni criterio de admisión de un derecho básico. |
| Cooperativas | `zeitnus-cooperative.ts:16–26,84–119,216–246` | Ya distingue aportes, depósitos, crédito, donación y excedente. Capital social cooperativo no equivale a acciones, depósitos o una cuenta universal. |
| Educación de capitalización | `zeitnus-cooperative.ts:248–338` | Hay calculadora educativa; no se duplica como producto. El experimento independiente tiene otras convenciones explícitas: enteros, redondeo anual, deflación final y comparación de principal. No sustituye silenciosamente esa función. |
| Vesting | `src/core/lib/vesting.ts:9–33,36–70` | Separar asignación y liberación es útil; su schedule específico de ZNU no prueba financiación o idoneidad para una política UBC. |
| Gobernanza y membrana fiat | `openspec/specs/alrac-governance.md`, `alrac-fiat-layer.md` | Son contratos/diseños del repo, no prueba de una entidad autorizada, servicio vivo o instrumento de propiedad. Las contradicciones de unidades deben revisarse antes de conectar. |

El nuevo trabajo modifica documentación y añade scripts metodológicos, **no** el árbol runtime de `src/`, store, rutas, API o dependencias del producto. Los tipos existentes no se copian; un adaptador futuro tendría que resolver primero titularidad, unidades y responsabilidades.

## 9. Decisiones basadas en evidencia — EBD

| ID | Evidencia → decisión propia | Contrato | Archivo/contraste |
|---|---|---|---|
| D1 | Fondos, cuentas y ciudadanía tienen universos distintos → definir población y derecho básico sin mérito, con reclamación. | R1 | `equalUniversalAllocation`; igualdad/conservación sobre padrón demo, no cobertura real. |
| D2 | Propiedad, renta y cómputo no equivalen → separar instrumentos, flujos y servicios. | R2 | Matriz de dominio/spec; no endpoint ficticio. |
| D3 | Préstamo, subvención y saldo no son el mismo recurso → libros y contrapartidas separados. | R3 | `compoundScenario`, `reconcileFund`; identidades de principal y patrimonio. |
| D4 | Revalorización no crea caja → gasto sujeto a liquidez, reservas, pérdidas y regla legal. | R4 | `prudentDistribution` como opción ilustrativa, no ley universal; contraejemplo de caja cero. |
| D5 | Retornos inciertos y costes alteran resultados → incluir pérdidas y sensibilidad sin probabilidades inventadas. | R5 | Escenarios negativos/cero/positivos, inflación/comisiones, faltante visible. |
| D6 | Dividendo de datos y semilla requieren financiación y norma → privacidad y fundamento separados de una cifra propuesta. | R6 | Registro de estado y pendientes; no actuador fiscal. |
| D7 | Ampliar propiedad no determina legitimidad democrática → voto y control se deciden explícitamente. | R7 | Revisión humana de estatutos pendiente; no se cambian reglas vigentes por analogía. |
| D8 | RBE/CaaS usan otras bases y unidades → bloquear integración automática de pagos, pesos, paridad y vesting. | R8 | Scripts sólo estándar Node; test de imports y ausencia de `fetch`. |
| D9 | Fuentes revisadas y políticas cambiantes → conservar vintage, literal original, estado y contraparte primaria. | R9 | JSON de cobertura; EPI fijado por SHA, DFA con descarga fechada, normas/FAQ identificadas. |
| D10 | Tests no demuestran institución ni impacto → verificación por fases y autorización independiente. | R10 | Batería metodológica, regresión global y laboratorio material pendiente. |

## 10. Experimentos ejecutables y extrapolaciones acotadas

Los [modelos](capital_basico_universal_modelos.md) y su [JSON](ubc_escenarios_sinteticos.json) examinan capitalización, inflación, comisiones, deuda, patrimonio/caja, asignación igual y desigualdad relativa. Son originales: no reproducen un modelo econométrico del ensayo ni recomiendan cartera, tasa o beneficiario real.

Resultados ilustrativos ya ejecutados: bajo pérdida nominal supuesta puede quedar principal sin cubrir; con retorno nominal nulo puede bajar el valor real; patrimonio contable creciente puede coexistir con reparto disponible cero; crecimiento proporcional puede mantener el Gini relativo. El [contrato de diseño](../openspec/specs/alrac-capital-basico-universal.md) evita convertir esos resultados en declaraciones de solvencia o eficacia causal.

### Dos adaptaciones posibles, no aprobadas

1. **Participación patrimonial financiera:** exigir entidad/instrumento, aportes y pasivos, custodio, gobierno, cobertura, reservas, pérdidas, liquidez y auditoría competentes. Cualquier relación con la membrana conectada requeriría revisión y autorización específica; esta tarea no la implementa.
2. **Capacidad productiva comunitaria:** estudiar derechos de uso/gobierno de herramientas, energía, espacios o cómputo comunes. No llamarlos acciones financieras ni traducirlos a TQ/equity por semejanza. Acceso a bienes y patrimonio financiero son mediciones y garantías diferentes.

Una base universal puede coexistir con recompensas contributivas separadas. Si el derecho depende de comprar acceso, aportar datos o alcanzar un score, la propuesta ya no satisface el criterio básico elegido, aunque se siga llamando UBC. La fuente de financiación y el coste de oportunidad continúan existiendo incluso bajo el rótulo de pre-distribución.

## 11. Plan falsable y condiciones de parada

| Hipótesis/decisión | Prueba que haría falta | Qué refuta o limita la afirmación |
|---|---|---|
| H1: cobertura no condicionada por mérito | Población/admisión predefinidas; auditoría de excluidos y recursos de reclamación, sin datos sensibles innecesarios. | Un elegible sin ahorro/contribución pierde el derecho por esos atributos. El padrón demo no prueba H1 real. |
| H2: mejor resultado distributivo | Comparar UBI, UBC y combinación a igual coste fiscal total; riqueza neta, liquidez, deuda, brechas absolutas/relativas y grupos relevantes. | Mejorar un saldo medio empeora liquidez/deuda o excluye cohortes; no afirmar dominancia sin comparador. |
| H3: suficiencia financiera | Identificar fuentes, administración, financiación, reservas y garantías; estrés conjunto de ingresos, inflación, costes y pérdidas. | Déficit no financiado o principal impagable refuta suficiencia del escenario, no se oculta con valoraciones. |
| H4: participación en beneficios de IA | Instrumento que vincule ingresos/propiedad a la actividad y estrategia de identificación frente a contrafactual. | Ser inversor pasivo de mercado o tener exposición ocupacional no identifica un dividendo de IA ni causalidad. |
| H5: confianza/agencia | Instrumentos de evaluación previa, consentimiento, hipótesis/umbrales registrados y resultados negativos visibles. | Resultados nulos o adversos impiden afirmar solidaridad automática; no invalidan por sí solos los derechos. |

No se ejecutó una microsimulación poblacional, identificación causal, estudio con personas o piloto material. No se eligen valores de armonía, κ, AUT/CDS o significancia por intuición. La ausencia de medición deja γ-CARMIS real **no calculable**, y merge automático/piloto bloqueados.

## 12. Verificación local y límites de entrega

Comandos propios:

```bash
node --test scripts/ubc-modelos.test.mjs
node scripts/verificar-ubc.mjs
node scripts/ubc-modelos.mjs --json
node scripts/ubc-modelos.mjs --output docs/ubc_escenarios_sinteticos.json
```

La comparación final conserva **exactamente los mismos 212 diagnósticos y los mismos cinco nombres de pruebas fallidas**, con 48 pruebas Vitest aprobadas y build correcto. **No se corrige ese runtime en una tarea documental ni se incorpora sin permiso la rama CLC previa**; eso no acredita salud global. El navegador de producción conserva cuerpo vacío y `Calculator is not defined`. La batería propia termina con **25 pruebas Node aprobadas y diez comprobaciones documentales/metodológicas correctas**, ejecutadas por separado.

Una revisión independiente no encontró bloqueantes aritméticos en su alcance y señaló dos mejoras: el término ambiguo `realizedNetIncome` y un caso de redondeo anual que faltaba fijar como regresión. Se sustituyó el campo por `realizedResultBeforeExpenses`, se documentaron partidas sin solapamiento y se añadieron pruebas que rechazan el campo antiguo y contrastan redondeo anual con redondeo sólo al final. Esas correcciones se comprobaron después con la batería completa; no constituyen auditoría de una contabilidad externa, una segunda revisión independiente del parche o validación empírica.

Las pruebas de los scripts metodológicos se ejecutan aparte de Vitest: que Vitest no descubra esos `.mjs` no significa que fueron probados. El cierre conserva comandos, logs, códigos, diferencia de diagnósticos/nombres y artefactos. La comprobación de licencias de dependencias no acredita derechos del artículo ni resuelve la licencia del anfitrión.

Fuera del conjunto publicable quedan la extracción completa, datos originales descargados, copias de trabajo, CHANGELOG y auditorías sensibles. Sus copias se conservan localmente en home, Documents y Desktop. El trabajo está en `asimilacion/capital-basico-universal-20261219`, separado de CLC y desde la base registrada. El expediente inicial se entregó localmente sin commit o publicación. Después de ese cierre, el titular autorizó el commit de esta rama y un PR en borrador. Esa autorización es distinta de aprobar el diseño económico: **no autoriza merge, despliegue manual ni piloto**. El estado publicado se verifica en la referencia remota y el PR correspondiente; no se infiere de completar esta investigación ni de que pasen los tests.

## 13. Fuentes principales y pendientes decisivos

- [Ensayo original](https://www.digitalistpapers.com/vol2/berggruengardels): argumento e identificación de referencias; no prueba de implementación.
- [EPI, archivo histórico fijado por commit](https://raw.githubusercontent.com/Economic/productivity_pay_gap/5c7afb51d2266c1e7429243a2654da32a8afe6da/release/epi_productivity_pay_gap_web_stats.csv) y [metodología](https://www.epi.org/productivity-pay-gap/): series, poblaciones y definición de remuneración.
- [DFA, datos](https://www.federalreserve.gov/releases/z1/dataviz/download/zips/dfa.zip) y [anuncios/revisiones](https://www.federalreserve.gov/releases/z1/dataviz/dfa/announcements/): niveles, denominadores y vintages.
- [FMI, nota Gen-AI](https://doi.org/10.5089/9798400262548.006): exposición/complementariedad, no desempleo proyectado.
- [Noruega, finalidad del fondo](https://www.regjeringen.no/en/topics/the-economy/the-government-pension-fund/id1441/); [NISA/FSA](https://www.fsa.go.jp/policy/nisa2/know/); [NAO, Child Trust Funds](https://nao.org.uk/reports/investigation-into-child-trust-funds): instrumentos y alcance de precedentes.
- [Congress.gov, S.1526](https://www.congress.gov/bill/119th-congress/senate-bill/1526), [IRS Trump Accounts](https://www.irs.gov/trumpaccounts) y [FAQ](https://www.irs.gov/faqs/trump-accounts-frequently-asked-questions): estado, cuenta y contribución separados.
- [Ley alemana publicada en 2026](https://www.recht.bund.de/bgbl/1/2026/371/regelungstext.pdf?__blob=publicationFile&v=1): promulgación, ámbito y entrada en vigor; no prueba de pagos.
- [Registro completo de consultas y cobertura](capital_basico_universal_fuentes.json): incluye fuentes oficiales adicionales, consultas parciales, enlaces fallidos y límites por nota.

Pendientes: original y anexos Blue Sky, vintage DFA de enero de 2024, origen del par 86/27, agregados históricos no corroborados, revisión jurídica del destino, decisiones de población/instrumento/gobierno y cualquier prueba material. No se rellenan esos huecos con supuestos de modelo.
