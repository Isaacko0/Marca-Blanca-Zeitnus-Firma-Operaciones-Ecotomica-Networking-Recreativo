# Lo que el registro no ve: cuidados y acuerdos en comunidades que comparten un lugar

**HSCSG · RGR-2026-01 · v1.0 · corte 2026-12-20 · borrador para revisión**

Síntesis y modelo original preparados con asistencia de IA para el repositorio de Isaac Ko. No son obra de Regen Good Roots ni una evaluación encargada por el servicio. Sin revisión por pares externa ni piloto.

[Fuentes y límites por ficha](regen_good_roots_fuentes.json) · [contrato R1–R8](../openspec/specs/alrac-acuerdos-de-cuidado.md) · [motor](../src/core/lib/acuerdosDeCuidado.ts) · [pruebas](../src/core/lib/acuerdosDeCuidado.test.ts) · [resultados](ensayo_cuidados.json).

## 1. Decisión

**Separar el reconocimiento del cuidado de las decisiones sobre recursos.** Para saber si hay que redistribuir turnos importa el trabajo que no aparece en el libro, no solo el confirmado. Una segunda firma puede filtrar errores, pero también dejar fuera a quien trabaja a solas. Y aunque una actividad sea indiscutible, de ella no se deduce una deuda, un voto extra, el derecho a una cama o una participación sobre el terreno.

El laboratorio de HSCSG permite ensayar esa separación sin usar dinero ni datos de residentes. En una configuración ficticia, dos reglas producen precisiones distintas aun partiendo de los mismos testimonios. En otra, el total registrado es **exactamente correcto por motivos equivocados**. Por eso proponemos revisar omisiones y falsos positivos por separado antes de decidir el umbral local. No proponemos un umbral universal.

| Perspectiva | Pregunta que debe poder contestar | Límite de diseño |
|---|---|---|
| Quien cuida o habita | ¿Qué me están atribuyendo, quién lo confirmó y cómo lo impugno? | Decir que no, omitir un cuidado íntimo o cuestionar una cifra no debe costar comida, alojamiento básico ni voz. |
| Quien facilita, incluida una IA | ¿Qué puedo proponer sin decidir por otra persona? | Solo un borrador estructurado; ni un mensaje ni una clasificación de evidencia sustituyen la voluntad de las partes. |
| Nodo HSCSG / CaaS | ¿Qué información hace falta para organizar turnos y qué efectos están autorizados? | Reutilizar el vocabulario de flujos, no la ruta automática de liquidación; conservar por separado tiempo, ocupación y compromisos. |

## 2. Qué se investigó y qué no

Revisión dirigida de las páginas del proyecto, avisos de uso y privacidad, un boletín del autor, documentos técnicos, disposiciones públicas y literatura sobre monitoreo, motivación y medición del tiempo. Se buscaron además evaluaciones de Regen Good Roots con su nombre, el del fundador y términos de piloto e impacto. Los resultados localizados sobre el producto fueron del propio proyecto o sus canales. **No se localizó una evaluación independiente del producto en esta búsqueda**; no es una revisión sistemática ni prueba de inexistencia. Las fichas distinguen resumen, PDF, metadatos, consulta parcial o error. Las entradas web son mutables y no constituyen una versión de software fijada.

- **Observación pública.** La [portada](https://regengoodroots.org/es/) R01 presenta a Gustavo S. Roa como fundador. Los [términos](https://regengoodroots.org/es/terms/) R03 identifican al operador como Gustavo Ignacio Segovia Roa. Son atribuciones del sitio; no se infiere cesión de derechos de cada colaborador. R02 describe una incorporación guiada. No abrimos cuenta, enviamos formularios, entramos en chats ni descargamos bases de participantes.
- **Condiciones, no prestaciones medidas.** El texto de términos del 20 de noviembre de 2026 presenta un servicio temprano, algunas funciones en diseño y una muestra inventada. La prueba anunciada dura al menos 30 días a partir del aviso de preparación; no equivale al acompañamiento comercial que la portada sitúa en cuatro a seis semanas. La conversación inicial y el servicio posterior tampoco son lo mismo. No se deducen precio final, continuidad operativa ni ahorro.
- **Demostración.** El [índice de Good Roots Village](https://sandbox.regengoodroots.org/) R05 respondió. Sus rutas `daily-care`, `stays`, `decisions`, `contributions`, `funding` y `ledger` (S01–S06) devolvieron HTTP 500 tanto en extracción directa como en consulta pública desde el navegador sin credenciales. El índice anuncia cinco áreas y también una vista del registro. El error no prueba una caída permanente. No validamos transacciones, controles de acceso, exportación del producto, backend, API ni código fuente. El experimento de este informe **no es una simulación del algoritmo de RGR**.
- **Afirmaciones del autor.** La página y el [boletín sobre una cocina compartida](https://regengoodroots.substack.com/p/who-did-the-dishes) R07 sugieren que el reconocimiento y una vista grupal pueden sostener la cooperación. El boletín no es una segunda muestra independiente. El asistente RGR Hyphae se describe como una ayuda para formular y recordar registros, a la vez que se invita a diseñarlo; no se verificó su disponibilidad. Que el servicio diga no gestionar fondos no certifica las operaciones de una comunidad.

### De los cinco ámbitos a decisiones propias

| Problema planteado por la fuente | Decisión de HSCSG y razón | No incorporado o por resolver |
|---|---|---|
| Trabajo cotidiano, comidas, gastos y turnos desatendidos | Medir minutos primarios por intervalos. Mostrar una banda sin nombres en vez de un ranking. Las horas cubiertas se declaran en tiempo, sin inferir tarifa. | No se crean saldos de comida, gastos ni subastas. Aumentar una recompensa por espera podría premiar la demora estratégica: ensayar rotación, ajuste de carga y relevo antes de poner precio. |
| Alojamiento y presencia | Reservar tras decisión específica y volver a comprobar capacidad. Una plaza disputada queda bloqueada hasta retiro. | No se equipara reservar con llegar ni se reparten puntos de presencia. Mapa, precios, identidad de huéspedes, accesibilidad del lugar y estancia real quedan fuera. |
| Decisiones colectivas | Separar testimonio de conformidad. Para plaza o hito se ensayan dos conformidades de no titulares y una vía de objeción. | No es consentimiento pleno del círculo: el silencio de un tercero no prueba acuerdo. Ponderación, convicción y voto cuadrático requieren reglas sobre elegibilidad, concentración, identidad y recurso; no se seleccionan por defecto. |
| Trabajo acordado, revisión por pares y parte no cubierta | La persona acepta, otra atestigua, el diario conserva la controversia. Medir una brecha no determina por sí mismo quién debe pagar. | Sin tarifa por persona, puntuación reputacional, derechos laborales resueltos ni canje por ZNU, CaaS, voto o propiedad. |
| Aportes materiales y financiación por hitos | Una promesa sintética puede pasar de condicionada a habilitada y luego a recepción declarada. No se suman las tres fases como ingresos. | Una donación puede tener destino restringido, un préstamo crea obligaciones, una participación exige estatutos y un terreno requiere acreditar titularidad y uso. No consolidarlos en un saldo ni representarlos como contratos ejecutables. |
| Asistente, memoria y salida del grupo | Aceptar solo propuestas tipadas de tiempo; exportar el ensayo inventado y reconstruirlo sin infraestructura externa. | Sin lectura de conversaciones, mensajería, modelos remotos ni copia de interfaces. Salir de la comunidad no equivale a condonar una obligación ni a autorizar que se conserve todo. |

## 3. Contraste científico

Los estudios que siguen orientan preguntas. Ninguno mide esta aplicación ni autoriza a trasladar efectos causales de bosques a hogares.

1. **Quién observa y a quién responde.** [Cox, Arnold y Villamayor Tomás, 2010](https://doi.org/10.5751/ES-03704-150438) E06 revisan 91 estudios de recursos comunes. Importa distinguir reglas locales, monitoreo y responsabilidad del monitor ante el grupo. El PDF permitió leer la síntesis y su reformulación después de una extracción HTML insuficiente (L01). Una firma identificable facilita preguntar por un error; no prueba independencia social. El titular debe poder solicitar otra revisión y no depender de un allegado del coordinador.
2. **El promedio puede ocultar desplazamiento.** [Slough et al., 2021](https://doi.org/10.1073/pnas.2015367118) E01 informan seis ensayos armonizados, con 400 comunidades asignadas a introducción del monitoreo y otras 347 de control; los efectos agregados fueron modestos. En [Eisenbarth et al., 2021](https://doi.org/10.1073/pnas.2015172118) E02, en 110 aldeas ugandesas, el índice principal no mostró efecto y aumentó relativamente la pérdida forestal fuera de las áreas vigiladas. La interpretación como desplazamiento es tentativa. No se suman publicaciones relacionadas como réplicas independientes. Analogía comprobable: preguntar si se abandonan tareas invisibles al contar las fáciles de observar.
3. **Visibilidad, motivación y pago son variables distintas.** [Ariely, Bracha y Meier, 2009](https://doi.org/10.1257/aer.99.1.544) E03 estudian la interacción entre visibilidad e incentivos. [Deci, Koestner y Ryan, 1999](https://doi.org/10.1037/0033-2909.125.6.627) E04 distinguen en su metaanálisis de 128 estudios recompensas esperadas, contingencias y retroalimentación. No se deduce que todo reconocimiento sea beneficioso ni que un salario sea dañino. Nunca justificar trabajo gratuito o eludir remuneración legal con puntos. La [Alianza Cooperativa Internacional](https://www.ica.coop/en/cooperatives/cooperative-identity) A04 separa control democrático y participación económica; la igualdad de voto de una cooperativa primaria no se reemplaza automáticamente por cuota de trabajo.
4. **El denominador manda.** La [ficha ONU 5.4.1](https://unstats.un.org/sdgs/metadata/files/Metadata-05-04-01.pdf) E05 usa tiempo diario y advierte sobre instrumentos y simultaneidad. Aquí la unidad es el minuto-persona primario de un ciclo y no un porcentaje poblacional del día. Cuidar mientras se cocina es real: el veto al solapamiento evita sumar dos veces el mismo minuto físico, pero puede ocultar intensidad, vigilancia pasiva o cuidado simultáneo. Registrar en investigación una etiqueta secundaria voluntaria, nunca sumarla de nuevo como duración. No llamar ODS 5.4.1 al resultado local.

## 4. Arquitectura y decisiones trazables

Base examinada: [HSCSG / Zeitnus de Isaac Ko, revisión 47f4d61](https://github.com/Isaacko0/Marca-Blanca-Zeitnus-Firma-Operaciones-Ecotomica-Networking-Recreativo/blob/47f4d61e38f5b94c0ab2fef79ea752856b5db499/README.md). El [diseño basado en evidencia del proyecto](research_output/04_Documento_Diseno_Basado_Evidencia_EBD.md) sirve de metodología. Se toman como antecedentes de autonomía por entidad y coordinación las referencias ADSOA de [Pérez-Leguizamo y Godínez-Borja, 2017](https://doi.org/10.1109/ISADS.2017.27) y [Pérez-Leguizamo et al., 2016](https://doi.org/10.1587/transcom.2015ADP0003) A06–A07. Se contrastaron metadatos bibliográficos, no sus resultados experimentales. El prototipo no implementa una red ADSOA ni hereda un nivel de servicio.

**El punto de integración importa.** El [tipo `ValueFlow`](https://github.com/Isaacko0/Marca-Blanca-Zeitnus-Firma-Operaciones-Ecotomica-Networking-Recreativo/blob/47f4d61e38f5b94c0ab2fef79ea752856b5db499/src/core/state/types.ts#L23-L32) exige `znu`. El nuevo núcleo toma únicamente `type` y `actor` mediante `Pick` y restringe el vocabulario con `Extract`. No fabrica un evento económico con valor cero. [NRP-CAS](https://github.com/Isaacko0/Marca-Blanca-Zeitnus-Firma-Operaciones-Ecotomica-Networking-Recreativo/blob/47f4d61e38f5b94c0ab2fef79ea752856b5db499/src/core/lib/nrpCasCore.ts#L231-L282) ya distingue `Booking`, `ContributionLog` y `PeerReview`; el [flujo de reclamaciones](https://github.com/Isaacko0/Marca-Blanca-Zeitnus-Firma-Operaciones-Ecotomica-Networking-Recreativo/blob/47f4d61e38f5b94c0ab2fef79ea752856b5db499/src/core/lib/contributionLogs.ts#L21-L29) incluye disputa e inmutabilidad. Se conserva ese vocabulario como referencia, sin declarar que una propuesta ya sea una reclamación patrimonial.

Hay dos conexiones tentadoras que **no** activamos. En [contributionAccounting](https://github.com/Isaacko0/Marca-Blanca-Zeitnus-Firma-Operaciones-Ecotomica-Networking-Recreativo/blob/47f4d61e38f5b94c0ab2fef79ea752856b5db499/src/core/lib/contributionAccounting.ts#L255-L270), al superar los controles se calculan valores TQ y ZNU y puede actualizarse el saldo si hay núcleo conectado. En [integral](https://github.com/Isaacko0/Marca-Blanca-Zeitnus-Firma-Operaciones-Ecotomica-Networking-Recreativo/blob/47f4d61e38f5b94c0ab2fef79ea752856b5db499/src/core/lib/integral.ts#L20-L33), una banda de evidencia `VERIFIED` puede fijar `decided`. Una evidencia fuerte no sustituye un acuerdo sobre una cama. El laboratorio no llama a ninguna de esas rutas. No se alteró el comportamiento histórico de otros módulos.

```mermaid
flowchart LR
  A[Persona o sugerencia tipada] --> B[Aceptación de titular]
  B --> C{Objeto}
  C -->|tiempo| D[Atestación de pares]
  C -->|estancia| E[Decisión y capacidad]
  C -->|promesa| F[Decisión sobre hito]
  F --> G[Declaración separada de recepción]
  D --> H[Proyecciones de ensayo]
  E --> H
  G --> H
  I[Diario ordenado] --> J[Reproducción y objeciones]
  J --> H
```

El diagrama distingue responsabilidades, no servicios desplegados. Cada paso es un evento antes de tener efecto. El historial se reconstruye al leer; `agregar` valida también el resultado antes de devolverlo. El [modelo de procedencia del W3C](https://www.w3.org/TR/prov-dm/) A01 inspira la separación de actor, acto y antecedente. La [guía de eventos compensatorios](https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing) A02 orienta la corrección; no hay almacén externo. La convención de fin excluido sigue [RFC 5545 §3.6.1](https://www.rfc-editor.org/rfc/rfc5545#section-3.6.1) A03. No hay conector PROV, Azure ni calendario real.

| Decisión propia | Evidencia → requisito | Unidad de implementación → contraste |
|---|---|---|
| D1. Aceptar no equivale a certificar | R01, R07, E06 → R1 | `reconstruir`: probar rechazo de autoatestación, suplantación de rol y par repetido. |
| D2. Evitar doble imputación | E05 → R2 | `libre`, `balance`: fracciones, solapes entre actividades y particiones de tiempo. |
| D3. Suspender y corregir sin heredar votos | A01–A02 → R3 | `sustituye`: probar historial intacto, enlace único y nueva aceptación. |
| D4. Revalidar al decidir | R01, A03 → R4 | `libre`: contraste con conjuntos discretos de noches; carrera de solicitudes y bloqueo por objeción. |
| D5. Hito ≠ ingreso | R03, A04 → R5 | `recepcion`: cuarto rol, monto íntegro y unicidad del recibo; nunca custodia. |
| D6. Limitar exposición | R04, R06, A05, J03 → R6 | `banda`: comprobar supresión de grupos pequeños, campos cerrados y reconstrucción. |
| D7. Buscar cuándo falla el criterio | E01–E06 → R7 | `simular`: comprobar con un recuento independiente por conjuntos, no con el total agregado. |
| D8. Abstenerse de liquidar | R03, J01–J02 y lectura del destino → R8 | Comparar tipos, importaciones y salida reproducible. No hay conexión a fondos reales. |

**Capacidad y coste.** Un único núcleo, sin dependencia nueva, sin persistencia, sin ruta de la app, sin escritura en el store ni conexión de red. El coste de reconstruir puede ser cuadrático en eventos al buscar colisiones; repetirlo al añadir todos los pasos puede ser cúbico. El tope de 512 es un límite de ejercicio, no una garantía de latencia. Una versión multiusuario exigiría control de versión atómico por recurso y por persona, transacción sobre ambos índices, autorización verificable, separación de datos identificadores, mediación, revocación y plan de recuperación. No basta con replicar JSON entre nodos. `agregar` devuelve una nueva historia por convención funcional; no impide que alguien reescriba el archivo fuera del motor.

**Leyes MJ como restricciones.** I: una disputa no habilita reasignar una cama; no penalizar necesidades básicas. II: cada ciclo puede revisarse fuera del proveedor y no emite activos. III: exponer incertidumbre, antecedentes y resultados negativos. No se calculan AUT, CDS, armonía, κ ni γ-CARMIS: faltan pesos, capacidad medida y datos territoriales. Interpretación y revisión de tipos locales, simulación sintética y observación territorial son tres niveles distintos. El último está pendiente.

## 5. Experimento reproducible: la paradoja de pedir otra firma

Se construyeron ocho historias, no tomadas de la demo. Seis son verdaderas en la referencia inventada; una de ellas no se declara y otra no tiene testigos. Dos son falsas: una puede recibir un respaldo y otra dos. No se presupone que el testimonio sea honesto ni que un identificador corresponda a una persona única. El ejemplo contiene errores correlacionados de forma deliberada.

Sea `mᵢ` la duración del relato, `yᵢ` su verdad fijada, `dᵢ` si fue declarado y aceptado, `Pᵢ` sus posibles testigos y `S` el subconjunto disponible. Para umbral `q`:

```text
Rᵢ(q,S) = dᵢ · 1{|Pᵢ ∩ S| ≥ q}
T = Σ mᵢ yᵢ                 V = Σ mᵢ Rᵢ
TP = Σ mᵢ yᵢ Rᵢ             FP = V − TP               FN = T − TP
cobertura = TP/T             precisión = TP/V si V > 0; si no, indefinida
V − T = FP − FN              coste L(q) = a·FN + b·FP + c·atestaciones
```

`T` es positivo en este ejemplo. Para otra investigación sin trabajo de referencia, la cobertura tampoco estaría definida. La inclusión de los conjuntos de registros aceptados al subir el umbral garantiza que TP y FP no aumentan **con estos apoyos fijos**. No implica que su cociente mejore. El programa se detiene al llegar al umbral; el conteo de atestaciones no mide minutos administrativos. Los parámetros de coste tendrían que acordarse antes de observar resultados.

| Testigos disponibles | Umbral | TP | FP | FN | Visible | Cobertura | Precisión | Atestaciones |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ABCD | 1 | 240 | 90 | 60 | 330 | 80 % | 72,7 % | 6 |
| ABCD | 2 | 150 | 30 | 150 | 180 | 50 % | 83,3 % | 10 |
| AC | 1 | 240 | 60 | 60 | 300 | 80 % | 80 % | 5 |
| AC | 2 | 30 | 0 | 270 | 30 | 10 % | 100 % | 6 |
| BD | 1 | 120 | 30 | 180 | 150 | 40 % | 80 % | 3 |
| BD | 2 | 60 | 30 | 240 | 90 | 20 % | 66,7 % | 5 |
| Nadie | 1 | 0 | 0 | 300 | 0 | 0 % | — | 0 |
| Nadie | 2 | 0 | 0 | 300 | 0 | 0 % | — | 0 |

Duraciones en minutos-persona. La columna de disponibilidad indica quién puede **atestiguar**, no quién trabajó. El [JSON](ensayo_cuidados.json) expone referencias, los 16 subconjuntos bajo dos reglas, el recorrido y su diario. Se enumeran posibilidades, no frecuencias ambientales. En 15 de los 16 subconjuntos cae la cobertura. En los diez con precisión definida bajo ambas reglas, esta mejora en ocho y empeora en dos (`BD` y `ABD`). No son estimaciones probabilísticas, no hay selección aleatoria ni corresponden intervalos de confianza.

- **Todos disponibles.** Al pasar de uno a dos testigos se evitan 60 minutos falsos pero se pierden 90 verdaderos y se requieren cuatro atestaciones adicionales. La doble regla solo reduce el coste lineal si `60b > 90a + 4c`. Con coste administrativo nulo, cada minuto falso tendría que pesar más de 1,5 veces un minuto omitido. Es un punto de indiferencia del ejemplo, no una tarifa.
- **Solo A y C.** Una firma arroja 300 minutos visibles, idénticos a los reales: 60 inventados ocultan 60 omitidos. Verificar totales sin revisar composición dejaría pasar el error. Dos firmas elevan la precisión al 100 % a costa de reconocer solo una décima parte del trabajo.
- **Solo B y D.** La segunda firma conserva un falso respaldado por ambos mientras descarta trabajo real. La precisión cae. La alternativa a exigir más confirmaciones es ofrecer revisión confidencial fuera de la misma pareja, sin premiar el volumen ni acusar automáticamente a nadie.

El [segundo ejercicio](../scripts/ensayo-cuidados.mjs) es un recorrido separado de 17 folios. Una rectificación sustituye 80 por 65 minutos, de los que 20 se declararon cubiertos y 45 quedan sin cobertura declarada. La reserva ocupa tres noches. Una promesa de 900 USM tiene recepción declarada únicamente en el último folio. Ningún importe se cobra ni se entrega. El lector puede retroceder y comparar lo que sabía el grupo en cada paso.

## 6. Privacidad, autoría y condiciones de uso

La [privacidad del servicio](https://regengoodroots.org/es/privacy/) R04, fechada el 28 de noviembre de 2026, describe contacto y acceso por correo, conteos de interacción, proveedores y apoyo de IA; distingue datos que se comparten en grupo de respuestas que ve el operador. El [aviso del sandbox](https://sandbox.regengoodroots.org/sandbox/privacy) R06 describe otra superficie: identidad de participación vía Google, nombre visible, actividad pública descargable, saldos y evaluaciones con otras restricciones. Permite retirar determinados textos, pero advierte que no recupera copias previas. No es válido inferir que toda la aplicación sea pública ni que la muestra sea anónima. **Que el lugar de ejemplo sea ficticio no vuelve ficticios los datos de sus visitantes.**

El laboratorio cierra el vocabulario, no guarda texto libre y no recibe datos del visitante. La banda colectiva de tres titulares y el punto de corte de 180 minutos son convenciones del ejercicio, no privacidad diferencial ni anonimización. Diferencias entre publicaciones sucesivas pueden identificar a quien acaba de contribuir. El informe ofrece datos completos solo porque son inventados. Para un piloto: separar directorio de identidades y asientos, evitar datos de salud, menores y localización de camas en la vista común, limitar el acceso por finalidad y plazo, registrar consultas y ofrecer alternativa presencial. Acordar supresión, rectificación y exportaciones segregadas antes de escribir información. Si una obligación de conservación choca con el borrado, detener la captura y resolver el tratamiento; una anotación compensatoria no borra datos personales.

Como referencias de contraste, el [RGPD](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng) A05 y la [LFPDPPP mexicana](https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf) J03 requieren estudiar ámbito, responsable, finalidades, base jurídica, medidas y derechos. El consentimiento para registrar un turno no autoriza publicar un domicilio ni usar un chat para entrenar modelos. Los términos citan ley portuguesa con salvedades; no se decide aquí la ley aplicable a un nodo concreto.

La [OMPI](https://www.wipo.int/en/web/copyright/protection) J01 distingue método y expresión; la [LFDA mexicana](https://www.diputados.gob.mx/LeyesBiblio/pdf/LFDA.pdf) J02 contempla además programas y bases de datos. Se usaron referencias, conceptos generales, análisis propio y ejemplos independientes. No se incluyeron textos extensos, capturas, recursos gráficos, logotipos, testimonios, repositorios ajenos, bases de usuarios ni código de RGR. No se observó una licencia abierta suficiente en los avisos revisados. La atribución no la reemplaza. Antes de distribuir, aclarar la licencia del destino: el README histórico menciona MIT, la API de GitHub no detectó licencia y no se encontró una declaración `license` en el manifiesto raíz ni `LICENSE` o `COPYING` en la raíz de la revisión. No es un dictamen legal ni se asignó una licencia nueva. Véase [atribución](ATTRIBUTIONS.md).

## 7. Cómo ensayarlo con personas, si llegan a autorizarlo

**Cuestión causal pendiente:** ¿una vía voluntaria de revisión confidencial aumenta el reconocimiento de tareas con baja observabilidad sin aumentar coacción ni trabajo administrativo? No condicionar derechos a la participación. Definir qué se considera trabajo, cuándo se solapa y qué nunca debe registrarse con residentes, cuidadores, quienes no usan teléfono y quienes dejan el lugar. Financiar el tiempo de revisión; no asumir que el trabajo administrativo es gratis.

1. **Entrada.** Resolver límites legales, acceso al alojamiento, responsables y recurso independiente. Simular con papel primero. Establecer un acuerdo legible y congelar versión, roles, duración, umbrales y regla de parada antes de iniciar. Distinguir titularidad de tierra de promesas de uso. No ejecutar el ensayo si se exige revelar el cuidado de otra persona para participar.
2. **Medición independiente.** Muestrear días y turnos, incluidos los sin registro. Usar diarios voluntarios de uso del tiempo separados de la aprobación, adjudicación enmascarada donde sea posible y una categoría indeterminada. No usar el propio registro como verdad de referencia. Registrar respuesta faltante, solapamientos y discrepancias, no inferir fraude de la falta de testigo. Reportar análisis de límites al clasificar indeterminados en ambos extremos.
3. **Comparación.** Con varios lugares y consentimiento, asignar la oferta de mediación por lugar, no por individuo dentro de la misma cocina; comparar con el procedimiento habitual igualmente protegido. Prerregistrar estimando por intención de tratar, ventana y efecto mínimo relevante. Calcular tamaño muestral con variabilidad e intraclase observadas en línea base. Con un solo lugar, usar series descriptivas y entrevistas, no afirmaciones causales. Vigilar estacionalidad, aprendizaje, selección y contagio de hábitos entre grupos.
4. **Resultados.** Primario: fracción de minutos de cuidados de baja observabilidad reconocidos respecto de una referencia independiente elegible. Secundarios: tiempo de revisión por turno, discrepancias, impugnaciones resueltas, cobertura por canal, abandono y trabajo desplazado. Interpretar la precisión junto con cobertura y no mezclar personas con minutos. Publicar intervalos por conglomerado únicamente si el diseño lo soporta; evitar subgrupos reidentificables.
5. **Parada y salida.** Interrumpir ante represalias, exposición de identidad, uso para negar un servicio básico, presión para aportar o pérdida de acceso al recurso de apelación. Ofrecer revisión humana, suspender efectos, comprobar exportación por titular, resolver promesas pendientes y aplicar el calendario de supresión. No automatizar reparto de patrimonio o liquidación por cierre. Una mejora de cobertura no compensa un incidente de derechos.

## 8. Reproducción y alcance de las pruebas

Desde la raíz, Node 24, Git Bash. Los dos primeros comandos no requieren instalar dependencias de terceros. Los dos últimos usan TypeScript y Vitest del proyecto.

```bash
node scripts/verificar-cuidados.mjs
node scripts/informe-cuidados.mjs > Cuidados-HSCSG.html
node node_modules/typescript/bin/tsc -p tsconfig.cuidados.json
node node_modules/vitest/vitest.mjs run --maxWorkers=1 --minWorkers=1 src/core/lib/acuerdosDeCuidado.test.ts
```

Abrir el archivo HTML local. Para obtener un JSON nuevo sin reemplazar el de referencia: `node scripts/ensayo-cuidados.mjs > ensayo-local.json`. El verificador recalcula los escenarios y sus relaciones, no comprueba disponibilidad web, autenticidad de testimonios, derechos de autor ni efectos económicos. No instalar un proveedor, cartera o servicio de mensajería.

En la comprobación local se ejecutaron 25 pruebas focales, incluido un barrido de 1 890 particiones del tiempo y 784 parejas de intervalos semanales. El informe autónomo se probó desde archivo sin red, incluyendo exportación y teclado. No es certificación de accesibilidad. En la aplicación completa se conservaron los 212 diagnósticos TypeScript y las cinco pruebas fallidas de la línea base (`detectOverloads`). Vite compiló, pero el arranque del OS en producción local siguió en blanco por `Calculator is not defined`. El prototipo no intenta corregirlos ni depende del arranque del OS. **No apto para uso con datos, reservas o dinero reales.**
