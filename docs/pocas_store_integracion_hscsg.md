# Integración Arquitectónica: pocas.store → HSCSG v15 OS

## 1. Propósito y alcance

Este documento integra la documentación pública de pocas.store (v0.3, 11.2025) en el marco HSCSG v15 OS (Holosociocibersimbiogénesis), respetando los derechos de autor de la fuente (sin licencia declarada → uso bajo cita transformativa y parafraseo, ver `docs/pocas_store_backup.md` y `docs/ATTRIBUTIONS.md` registro 10).

El trabajo cubre:
1. Síntesis técnica de pocas.store (parafraseo, citas ≤ 90 caracteres).
2. Mapa conceptual isomórfico: conceptos de pocas ↔ conceptos HSCSG + ubicación en el repo.
3. Extrapolación formal y científica (modelos de crédito mutuo, compensación multilateral, fondos comunes, red mesh, nodo cibernético, gobernanza, trabajo, incubación MUCHAS, proveedores primarios).
4. Mapeo al stack de código HSCSG v15 OS (Zustand, valueDual, trustlines, caas, loopEngine, integral loop, symbiosky, kleros, automaton, boundaries, proofOfResponse, agentMesh, nostrRelay).
5. Hipótesis operativas comprobables y plan de iteración.
6. Limitaciones y declaración de derechos de autor.

Todo el contenido de este archivo es en español (requisito Spanish-first del repositorio). Los entregables residen **solo localmente** (convención del repo: nunca subir `_backup.md` ni docs sensibles a GitHub sin autorización del titular).

## 2. Fuente y tratado de derechos de autor

- Fuente: Pocas, https://pocas.store/, documentación v0.3 | 11.2025. Acceso: 2026-12-26.
- Licencia en el sitio: no declarada. Se asume "todos los derechos reservados".
- Uso en HSCSG: investigación, comentario y crítica (transformative use). Citas textuales ≤ 90 caracteres. Resto parafraseado.
- No se copia código, imágenes, logos ni texto narrativo completo de pocas.store.
- El mapeo conceptual, las ecuaciones formales, las hipótesis y el plan de iteración de este documento son obra original de HSCSG v15 OS (Isaac Ko / Isaacko0).
- Atribución completa: `docs/pocas_store_backup.md` §4 y `docs/ATTRIBUTIONS.md` registro 10.

## 3. Síntesis técnica de pocas.store (parafraseo)

Pocas propone espacios económicos locales y autónomos donde los miembros se satisfacen mutuamente necesidades: trueque de artículos de segunda mano, compras al por mayor, compartir electrodomésticos, biblioteca, hongos, sopa, jabón, reparación de bicicletas, talleres, etc. Cada espacio opera como sistema de código abierto con flujos de valor y reglas transparentes, gobernados democráticamente por quien participa activamente.

**Protocolitos:** acuerdos voluntarios pequeños, únicos por colaboración, que siguen autonomía individual, autodeterminación, subsidiariedad y justicia restaurativa. Pueden ser normas, procedimientos, reglas de juego, código, unidades de cuenta compartidas o mecanismos de contabilidad. Efectivos cuando aumentan confiabilidad y facilitan aportes con fricción mínima.

**Economías más allá del dinero:** intercambio gratuito o contabilizado en créditos internos, dinero externo o ambos.

**FoCos (fondos comunes):** fondos voluntarios de abajo hacia arriba para gestionar superávit compartido y recursos comunes; aumentan capacidades del grupo y mantienen infraestructura digital, financiera y legal compartida. Tipos: Commons Knowledge, CoFi (finanzas colaborativas), Cyber (cibernética), CoCo. Control individual sobre aportes colectivos (no requiere mayoría).

**Poco crédito (pc):** sistema de crédito mutuo para mercados plurales. Saldo neutro al entrar; satisfacer necesidades genera crédito positivo y deuda negativa equivalente; suma deuda + crédito siempre cero. Límites de crédito definidos colectivamente y relajados con la participación. Tipos de cuenta definidos por usuarias; créditos tiempo (horas de trabajo), vales, suscripciones. Transacciones contabilizadas pero quién compró qué permanece oculto (privacidad).

**Mercados plurales:** espacios de economía mixta donde se ofrecen bienes y servicios por créditos internos, vales, tiempo, dinero externo o combinación. Un artículo puede ofrecerse en varios mercados a distintos tipos; el primero en cumplirse cancela los demás. Pueden puentearse mediante intercambio de créditos o sistemas basados en intención. Control de calidad por pares de la comunidad.

**Free-store:** economía de regalo simple (estantes, perchero, frigorífico; lleva lo que no quieras, toma lo que necesites).

**Coop shop / punto de venta:** productos que no se truecan por crédito mutuo; ventas de otras pocas, cooperativas externas, negocios familiares y empresas de trabajadoras; punto de venta clave para actividad pocas-a-pocas y excedentes de MUCHAS.

**Library of things (cosa-teca):** biblioteca de objetos (herramientas, máquinas, libros, ropa) que siguen siendo propiedad de quien las aporta; se prestan indefinidamente al resto de miembros.

**Pertenencia:** no hay membresía; se pertenece participando. Los no miembros pueden comprar con dinero en mercados plurales y coop-shops, y asistir a actividades abiertas.

**Trabajo:** tareas discretas y roles (agrupaciones de tareas). Jobs balanceados (Parecon): mezclar tareas gratificantes y monótonas; compensación por esfuerzo; cada tienda compila y actualiza lista de tareas y roles accesible vía app, y evalúa dificultad/desirabilidad para fijar compensación. Se reconoce labor reproductiva y de cuidado.

**Autogobierno:** sin policía ni apoyo estatal para resolución de conflictos. Autonomía individual, autodeterminación de cada pocas, subsidiariedad (decidir en el nivel más local posible), responsabilidad colectiva (conversación abierta para entender daño y prevenir repetición), sanciones graduadas, justicia restaurativa, caminos de redención, video encriptado en intervalos de 10 min en bóveda multi-firma de todos los miembros.

**MUCHAS:** organizaciones que evolucionan de una pocas cuando necesitan más espacio o recursos; se convierten en cooperativa o proyecto externo integrado a la red. Ejemplos: Saltaharinas (harinas de insectos), Dulce Dolor (dulces), La farmacia trans+feminista, Pocas Aguas (filtración de agua), Máquinas de hogar (electrodomésticos open-hardware), Vegetales con patas (sustitutos de carne vegetales), Armamente (armas ligeras open-hardware), autocicletas (vehículos autónomos de carga / phantoms), Cuerpo raíz (salud y medicina natural).

**Proveedores primarios:** colectivos descentralizados especializados en bienes esenciales para la mayoría de pocas: harina nixtamalizada, filtración de agua, legumbres, cereales, aceites, precursoros químicos para higiene, levaduras de fermentación, medicinas naturales.

**Espacio cibernético y físico:** cada pocas combina espacio físico con nodos digitales. Requisitos de una pocas store: sistema de filtración de agua, hervidor/cafetera/teteras, baños y duchas neutros, internet rápido y seguro, lugares para sentarse, mesas para trabajar, una "pocas-node" (computadora nodo p2p), espacios de entrega del frente de transporte, estanterías y refrigeración, dispositivos móviles para miembros sin uno.

**Infraestructura común:** herramientas, electrodomésticos, dispositivos y espacios de propiedad colectiva; modelo de compra colectiva con préstamos al 0% de FoCos.

**Etiquetas virtuales:** etiquetas QR y tags de plástico con metadatos digitales de bienes (nombre, lista de aportes proporcionales, descripciones, ingredientes, alergias, historias de origen). Reutilizables; lecturables por app y realidad aumentada; cámaras mapean ubicación de objetos.

**Propiedad de la tierra:** propiedad privada considerada ilegítima; renta como explotación. Objetivo: propiedad y control colectivo del local (compra u ocupación), por participantes o por FoCo sindicato.

**Pocas node:** computadora en sitio como nodo local de la red; nodos ligeros o potentes (almacenamiento, ancho de banda, siempre encendidos); supercomputadores locales de hardware reciclado; nodos de otras redes p2p/web3/fediverse; computo compartido para análisis de datos e IA local.

**Pocas app:** colección de servicios y módulos open-source (no una sola app): dashboard personal, ofertas en espacios de intercambio, reservas de infraestructura, archivo de conocimiento común, toma de decisiones (presencial y asíncrona), servicios y gobernanza de FoCos.

**Mesh network:** la mayoría de la infraestructura digital no usa internet; red mesh de routers y dispositivos móviles como nodos replicadores y repetidores; red privada local; local-first (las usuarias poseen sus datos); miembros replican nodos en balcones y ventanas; dispositivos móviles de reparto hacen de repetidores entre tiendas. Menos dependencia de infraestructura estatal/privada, más privacidad y resiliencia ante cortes de internet.

**Internet services:** VPN, TOR y tecnologías de privacidad en cada tienda; ciertas operaciones FoCo con criptomonedas y actualización del archivo de conocimiento común requieren internet global.

**Hipermedia y principio de menor autoridad:** nodos con Linux (NixOS/Guix), stack Goblins Runtime (Guile Scheme) + UI HTMX; replicación de configuración por NixOS; interfaz = capacidad (object capabilities); cada persona solo ve/interactúa con capacidades concedidas.

**Publicidad:** estética familiar y herramientas de marketing accesibles; valores mutualistas como diferenciadores de mercado.

**Frentes de soporte:** Bases (cuidado comunitario, mantenimiento, limpieza, comunicación interna, resolución de conflictos, integridad del espacio), Computo comunal (nodos locales), Software (red distribuida de programadoras/usuarias), Comunicación (materiales públicos), Transport (rutas recurrentes, entregas oportunistas, puntos de entrega, cadena de suministro distribuida).

## 4. Mapa conceptual isomórfico: muchas.store ↔ HSCSG v15 OS

| Concepto de muchas.store | Sección de la fuente | Equivalente HSCSG | Donde vive en el repo | Notas de integración |
|---|---|---|---|---|
| Pocas (espacio económico autónomo) | Aim / Organisational structure | Nodo territorial HSCSG | `docs/hscsg_definition.md` §1.3 | Nodo con autosuficiencia operativa en 7 dominios (alimentación, energía, salud, gobernanza, conocimiento, producción, comunicación, hábitat, finanzas) |
| Protocolitos | Protocolitos | Constitución de acuerdos del nodo | `src/core/lib/integral.ts` (Integral Loop) | Acuerdos voluntarios como propuestas ratificadas en el loop Integral (CDS→OAD→COS→ITC→FRS) |
| FoCos (Común, CoFi, Cyber, CoCo) | Communal funds: FoCos | ZNU (patrimonio) + CaaS (flujos) + Fondo Solarpunk | `src/core/lib/valueDual.ts`, `src/core/lib/caas.ts` | Control individual del aporte colectivo = asignación autónoma sin mayoría |
| Poco crédito (pc) | Poco crédito (pc) | Crédito mutuo bilateral ZNU (trustlines) | `src/core/lib/trustlines.ts` | Suma cero (∑ cᵢ = 0), límites dinámicos por actividad, privacidad de contraparte |
| Pocos pesos (pp) | Pocos pesos FoCo | Stablecoin 1:1 MXN ↔ priceParity oráculo (anfibio) | `src/core/lib/valueDual.ts` (priceParity, NodeMode) + `src/core/lib/usdglo.ts` | Reservas MXN 1:1; conversión solo si contraparte exige moneda nacional; offline ZNU por defecto, conectado USDC·ZNU bajo demanda |
| Mercados plurales | Spaces of exchange / Plural markets | Mercados plurales de ofertas y necesidades | `src/core/lib/pipeline.ts` (Matchmaker) | Oferta en N mercados; primer cumplimiento cancela los demás (intención-based) |
| Economías pluricentricas | Pluricentric economies | Múltiples mercados con puentes de crédito entre nodos | `src/core/lib/trustlines.ts` + `pipeline.ts` | Crédito de mercado A ofrecido como producto en mercado B |
| Free-store | Free-store | Capa postmonetaria pura (ZNU sin contraprestación) | `src/core/lib/valueDual.ts` (znuEmission sin contraparte) | Registro de aportes sin contraparte directa |
| Coop shop | Coop shop / point-of-sale | Punto de venta inter-nodos; excedentes de MUCHAS | `docs/ECOSYSTEM_REVENUE_SHARING.md` | Red de nodos federados; venta de excedentes entre nodos |
| Cosa-teca | Library of things | Biblioteca de infraestructura común; activo compartido | `docs/` (inventario del nodo) | Bienes siguen siendo de quien los aporta; préstamo indefinido |
| Etiquetas virtuales | Virtual labels | Etiquetado de activos/inventario; trazabilidad | `src/core/state/store.ts` (slices de inventario) | Metadatos QR; lectura vía app y AR |
| Mesh network | Mesh network | Red local-first sin internet; nodos replicadores | `src/core/state/agentMesh.ts`, `nostrRelay.ts` | Resiliencia ante cortes; replicadores en bordes del territorio |
| Pocas node | Pocas node | Nodo cibernético comunal; computo local | `docs/` (arquitectura de nodo) | Linux NixOS/Guix; hardware reciclado; IA local |
| Pocas app | Pocas app | Interfaz local-first; dashboard por usuaria | `src/app/` (React + Zustand + i18n + lucide) | Módulos según interacción de cada persona |
| Hypermedia / PoLA | Hypermedia and the Principle of least authority | Interfaz = capacidad; object capabilities | `src/core/lib/boundaries.ts` (fail-closed) | Cada persona ve solo capacidades concedidas |
| Frentes de soporte | Support Fronts | Frentes de soporte del nodo (departamentos) | `docs/DEPARTMENTS_STRUCTURE_SPEC.md` | Bases, Computo, Software, Comunicación, Transporte |
| Espacios de intercambio | Spaces of exchange | Espacios de intercambio físico + cibernético | `src/core/lib/pipeline.ts` | Ofertas/necesidades del nodo |
| Tareas y roles / jobs balanceados | Labor | Contabilidad de aportes; compensación por esfuerzo | `src/core/lib/metrics.ts` (autFromCAC, pgsLM) | Parecon: métrica de esfuerzo y desirabilidad; labor de cuidado reconocida |
| Autogobierno | self-governance | Autogobierno del nodo; subsidiaridad | `src/core/lib/symbiosky.ts`, `delegation.ts` | Democracia líquida; voto commit-reveal; delegación revocable |
| Justicia restaurativa | Restorative justice | Justicia restaurativa del nodo; Fact Bands | `src/core/lib/kleros.ts` | Disputas, evidencia, resoluciones; sanciones graduadas; caminos de redención |
| Video encriptado | Encrypted video-recording | Modelo de evidencia encriptada multi-firma | `docs/` (evidence model) | Intervalos de 10 min; bóveda multi-firma de miembros |
| MUCHAS | MUCHAS | Spin-off incubado; organización externa en red | `docs/` (cuaternidad soberana: capas de producto) | Incubación desde nodo; permanece integrada a la red |
| Proveedores primarios | Primary providers | Cadena de suministro soberana descentralizada | `docs/ALRAC_consortium_model.md` | Harina nixtamalizada, agua, legumbres, cereales, aceites, químicos higiene, fermentación, medicina natural |
| Phantom pocas | Phantom pocas | Piloto territorial sin local permanente (MVP) | `docs/` (despliegue piloto) | Arranque antes de local físico; sistemas digitales operativos desde día 1 |
| Maquinitas / Phantoms / Ambulantes | Phantom pocas | Infraestructura móvil de reparto; nodos ligeros | `docs/` (logística del nodo) | Vehículos autónomos de carga; puntos de entrega |

## 5. Extrapolación formal y científica (obra original HSCSG)

### 5.1 Modelo de crédito mutuo poco crédito (pc)

Sea C: N → ℝ el vector de saldos de N participantes. Invariante del sistema:

∑ᵢ Cᵢ = 0 (cada crédito se equilibra con una deuda igual y opuesta)

Transacción t(i, j, Δ) con Δ > 0 (i satisface una necesidad de j):

Precondición: Cᵢ − Δ ≥ −Lᵢ, donde Lᵢ = f(activityᵢ, trustᵢ) es el límite de crédito de i (más apretado al inicio, relajado con participación).

Postcondición: Cᵢ' = Cᵢ − Δ ; Cⱼ' = Cⱼ + Δ.

Propiedad de privacidad: el libro de transacciones registra montos públicos, pero el mapeo comprador→comprado permanece ofuscado (equidad contable + privacidad de la persona).

Hipótesis H1: existe un umbral de actividad del nodo A* tal que para A > A* el pc sustituye ≥ 50 % de las transacciones que antes usaban moneda nacional. Medible: % de transacciones sin fiat en el nodo.

### 5.2 Compensación multilateral (FoCo Multilateral Offset)

Grafo G = (V, E) de nodos con saldos bᵥ. Algoritmo periódico: encontrar ciclos de deuda v₁→v₂→…→vₖ→v₁ y cancelar δ = min(|b| a lo largo del ciclo) en cada arista del ciclo. Saldo residual se liquida en fiat o ZNU.

Objetivo: minimizar moneda nacional necesaria para liquidar balances entre nodos (referencias de pocas.store: MTCS, Sardex, FairCoin, Circles UBI, Trustlines, Commitment Pooling).

Hipótesis H2: la compensación multilateral reduce la necesidad de fiat en liquidación inter-nodos ≥ 40 % frente a liquidación bilateral directa. Medible mediante simulación con datos sintéticos (sin datos reales de personas).

### 5.3 FoCo: fondo colectivo con control individual

Cada participante p conserva autonomía total sobre cómo asignar su parte sₚ al propósito del FoCo: actuar sola, juntar fondos con otras para iniciativas mayores, o ahorrar para uso futuro. No se requiere aprobación por mayoría.

Formalización: propósito P del FoCo definido colectivamente; asignación aᵢₚ ≥ 0 con ∑ᵢ aᵢₚ = sₚ para cada p. Modelo de asignación autónoma (no mayoritario).

### 5.4 Pocos pesos (pp) y arquitectura anfibia HSCSG

pp: criptomoneda estable 1:1 con el peso mexicano, respaldada por reservas de MXN custodiadas por el FoCo. pp se convierten a MXN solo cuando la contraparte requiere pago en moneda nacional (renta, servicios, parte del salario de trabajadoras). El FoCo paga renta y servicios de cada tienda para reducir carga burocrática.

Mapeo anfibio HSCSG (principio del modo anfibio: postmonetario ZNU por defecto offline; conectado USD/USDC vía oráculo priceParity, nivel 3 ReFi):

- Modo postmonetario (default offline): ZNU con demurrage 5 % / 28 días, emisión por umbrales de AUT, sin dinero externo.
- Modo conectado: priceParity oráculo USDC→ZNU; CaaS con revenue share; Fondo Solarpunk.

pp es la interfaz de moneda nacional del nodo (análogo al modo conectado), mientras ZNU opera en modo postmonetario.

### 5.5 Red mesh: topología y resiliencia

Matriz de adyacencia A de nodos replicadores (balcones, ventanas) y relayers móviles (dispositivos de reparto). Conectividad del territorio = f(densidad de nodos, alcance). Resiliencia R = f(redundancia, ancho de banda local) bajo cortes de internet.

Hipótesis H3: un nodo con red mesh local mantiene operaciones internas ≥ 24 h ante corte de internet. Medible en despliegue piloto sin datos reales.

### 5.6 Arquitectura del nodo cibernético pocas

- Computadora nodo p2p en sitio; nodos ligeros o potentes (almacenamiento, ancho de banda, siempre encendidos).
- Supercomputadores locales de hardware reciclado donado por miembros.
- Nodos de otras redes p2p/web3/fediverse; computo compartido para análisis de datos e IA local.
- Stack de referencia del sitio: Linux (NixOS/Guix), Goblins Runtime (Guile Scheme), UI HTMX, replicación por NixOS, object capabilities, hypermedia = interfaz.

### 5.7 Gobernanza del nodo

Autogobierno sin policía ni estado. Principios: autonomía individual, autodeterminación de cada pocas, subsidiariedad (nivel más local posible; escalar solo si no se resuelve localmente), responsabilidad colectiva, sanciones graduadas, justicia restaurativa, caminos de redención.

Tecnologías HSCSG afines: voto commit-reveal (symbiosky), democracia líquida con delegación revocable (delegation.ts), disputas con Fact Bands (kleros.ts), reglas fail-closed (boundaries.ts), gate del Materialismo Jerárquico (automaton.ts), prueba de respuesta (proofOfResponse.ts), mensajería Nostr (nostrRelay.ts), mesh de agentes (agentMesh.ts).

### 5.8 Trabajo: tareas, roles y compensación por esfuerzo

Tareas discretas con inicio y fin; roles como agrupaciones de tareas con continuidad. Jobs balanceados (Parecon): mezclar tareas empoderantes y monótonas. Compensación por esfuerzo: cada tienda compila lista de tareas y roles accesible vía app; evalúa dificultad y desirabilidad; compensa diferentemente. Reconocimiento explícito de labor reproductiva, de cuidado y organizativa.

Métricas HSCSG: autFromCAC, pgsLM, survivalCredit en `src/core/lib/metrics.ts` alimentan el store global y el loopEngine.

### 5.9 Incubación MUCHAS

Cuando productos o servicios de una pocas requieren espacio o recursos significativos, se incuban como MUCHA: organización externa, cooperativa o proyecto más allá de la tienda, con fuerte integración a la red y acceso a servicios FoCo. Resultado: se libera espacio en la tienda para otras personas o nuevos miembros.

Hipótesis H4: la compensación por esfuerzo y los jobs balanceados mejoran la retención de aportes de cuidado y reproductivos (medir horas reconocidas vs. horas totales).

### 5.10 Proveedores primarios y cadena de suministro soberana

Colectivos descentralizados especializados en bienes esenciales: harina nixtamalizada, filtración de agua, legumbres, cereales, aceites, precursoros químicos para higiene y limpieza, levaduras de fermentación, medicinas naturales. Compuestos por MUCHAS y productores externos que proveen a la red a cambio de bienes dentro de pocas.

## 6. Mapeo al stack de código HSCSG v15 OS

| Capacidad de muchas.store | Módulo HSCSG | Archivo | Función clave |
|---|---|---|---|
| Crédito mutuo pc (suma cero, límites dinámicos) | trustlines | `src/core/lib/trustlines.ts` | `openTrustline`, `increaseDebt`, `debitTransfer`, `getDebt` (simetría) |
| Stablecoin anclada + oráculo | valueDual / usdglo | `src/core/lib/valueDual.ts`, `src/core/lib/usdglo.ts` | `priceParity`, `NodeMode`, `displayValue`, `canMint`, `mintHeadroom` |
| ZNU emisión + demurrage | valueDual | `src/core/lib/valueDual.ts` | `znuEligible`, `znuEmission`, `znuDecayOnBalance` (5 %/28 días) |
| CaaS (flujos recurrentes, revenue share) | caas | `src/core/lib/caas.ts` | 5 niveles, `tierEligible` (AUT/CDS), `runCaasPayout`, `revenueShare` |
| Fondos comunes + asignación autónoma | store (slices) | `src/core/state/store.ts` | ZNUState, acciones de fondo, `proposeAction` |
| Mercados plurales + matchmaking | pipeline | `src/core/lib/pipeline.ts` | `computeCapabilities`, `collectNeeds`, Matchmaker, `dispatchMatch` |
| Red local sin internet + replicadores | agentMesh / nostrRelay | `src/core/state/agentMesh.ts`, `nostrRelay.ts` | Red mesh de agentes, eventos Nostr, consulta local |
| Interfaz = capacidad (PoLA) | boundaries | `src/core/lib/boundaries.ts` | `governAction`, `evaluateBoundary`, fail-closed |
| Autogobierno + democracia líquida | symbiosky / delegation | `src/core/lib/symbiosky.ts`, `delegation.ts` | Voto commit-reveal, `delegatePower`, `revokeDelegation` |
| Justicia restaurativa + disputas | kleros | `src/core/lib/kleros.ts` | `openDispute`, `addEvidence`, `castVote`, `resolveDispute`, Fact Bands |
| Loop de decisión del nodo | integral loop | `src/core/lib/integral.ts` | `raiseIssue`, `validateProposalScore`, `ratifyDecision`, `certifyDesign`, `awardCredits` |
| Tick del nodo + reconfiguración γ-CARMIS | loopEngine | `src/core/lib/loopEngine.ts` | `runAlraicoTick`, 6 loops de mantenimiento, `detectResonances` |
| Gate Materialismo Jerárquico | automaton | `src/core/lib/automaton.ts` | `evaluateMJGate` (Leyes I/II/III), `soulDrift`, `survivalTier` |
| Evidencia encriptada | proofOfResponse | `src/core/state/proofOfResponse.ts` | `issueRequest`, `respond`, `proveFailure`, `isSatisfied` |
| Mensajería entre nodos | nostrRelay | `src/core/lib/nostrRelay.ts` | `buildEvent`, `verifyEventShape`, `queryLocal` (NIP-50) |
| Contabilidad de aportes y esfuerzo | metrics | `src/core/lib/metrics.ts` | `autFromCAC`, `pgsLM`, `survivalCredit`, `ics`, `population` |

## 7. Hipótesis operativas comprobables

| Hipótesis | Enunciado | Cómo verificarse (sin datos reales) |
|---|---|---|
| H1 | Umbral de actividad A* donde pc sustituye ≥ 50 % de transacciones en moneda nacional | Simulación del nodo con transacciones sintéticas; medir % sin fiat |
| H2 | Offset multilateral reduce necesidad de fiat en liquidación inter-nodos ≥ 40 % | Simulación de grafo de deudas; comparar liquidación bilateral vs. ciclo-cancelación |
| H3 | Nodo con mesh local opera ≥ 24 h sin internet | Despliegue piloto de red local; medir disponibilidad de servicios internos |
| H4 | Jobs balanceados + compensación por esfuerzo retienen aportes de cuidado | Métricas de horas reconocidas vs. horas totales en entorno de simulación |

## 8. Plan de iteración (fases)

**F1 — Documentación (esta entrega).** `docs/pocas_store_backup.md` + `docs/pocas_store_integracion_hscsg.md`; registros en `docs/fuentes_indice.json` (id 134) y `docs/ATTRIBUTIONS.md` (registro 10); filas en `docs/DOCUMENTATION_INDEX.md` §9. Verificación: revisión del titular.

**F2 — Mapeo a código.** Identificar módulos HSCSG que implementan cada capacidad de muchas.store (tabla §6); escribir interfaces tipo para pc-ZNU y offset multilateral; sin modificar gates, CI ni dependencias.

**F3 — Prototipo de módulo pc-ZNU.** Implementar transacción t(i,j,Δ) con invariante ∑ Cᵢ = 0 y límites Lᵢ = f(activity, trust) en entorno local; pruebas unitarias con datos sintéticos.

**F4 — Simulación de compensación multilateral.** Grafo de deudas entre nodos; algoritmo de detección de ciclos y cancelación δ; medir reducción de fiat (H2). Datos sintéticos únicamente.

**F5 — Piloto territorial (sin datos ni fondos reales).** Despliegue ligero de nodo piloto tipo "phantom pocas" (sin local permanente); red mesh local; medir H3 y H4. No validación de campo con datos personales.

**F6 — Revisión del titular y autorización de publicación.** Antes de commit, push, PR o despliegue a producción: titular revisa licencias, alcance y créditos. No se fusiona ni despliega sin encargo nuevo.

## 9. Limitaciones y declaración de derechos de autor

- muchas.store no declara licencia; el texto original permanece bajo todos los derechos reservados de sus autoras/es.
- Este repo utiliza pocas.store únicamente bajo cita transformativa (≤ 90 caracteres por cita) y parafraseo, con atribución completa.
- No se afirman permisos sobre la fuente; el clasificador/generador da pistas, no valida teorías ni permisos (patrón Cosateca del repo).
- Los modelos formales, ecuaciones, hipótesis y el plan de iteración son obra original de HSCSG v15 OS, no copia de muchas.store.
- Los entregables residen solo localmente; publicación a GitHub requiere autorización expresa del titular.

## 10. Índice de anclas de muchas.store (para navegación)

#origin-intention, #non-capitalist-inspiration, #liberatory-computing, #protocolitos, #physical-cybernetic-space, #phantom-pocas, #pocas-store, #common-infrastructure, #virtual-labels-containers-automated-cataloging, #land-ownership, #pocas-node, #pocas-app, #mesh-network, #internet-services, #hypermedia-principle-least-authority, #pocas-advertisement, #support-fronts, #spaces-of-exchange, #living-in-the-spread, #plural-markets, #poco-crédito-pc, #pluricentric-economies, #free-store, #coop-shop, #library-of-things-cosa-teca, #belonging, #non-members, #labor, #tasks-roles, #balanced-jobs-compensation-for-effort, #pocas-care-takers, #mascot, #self-governance, #individual-autonomy, #recognition-of-self-determination, #subsidiarity, #collective-accountability, #graduated-sanctions, #restorative-justice, #paths-for-redemption, #encrypted-video-recording, #muchas, #primary-providers, #communal-funds-focos-fondos-comunes, #individual-control-over-collective-funds, #commons-knowledge-foco, #collaborative-finance-foco, #cybernetic-foco, #pocas-app (cybernetic commons).

## 11. Registro de cambios de esta entrega

- 2026-12-26: creación de `docs/pocas_store_backup.md` y `docs/pocas_store_integracion_hscsg.md`; registro fuente id 134 en `docs/fuentes_indice.json`; registro 10 en `docs/ATTRIBUTIONS.md`; fila en `docs/DOCUMENTATION_INDEX.md` §9.
