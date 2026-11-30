# Backup — destroysaas.ai: Collective Software (CS) model + Cell model

**Fuente:** https://github.com/ahoward/destroysaas  
- README.md  
- docs/philosophy.md  
- docs/business-model.md  
- docs/product-vision.md  
- specs/one-ring-coop.md (referenciado en commits)  
- COSM License v1.0 draft (referenciado en commits)  

**Autor:** ara.t.howard + Claude (co-autorado, commits co-autorados por Claude Opus 4.6)  
**Fecha de copia:** 2026-05-29  
**Licencia:** CC0 1.0 (Sistema Alráico) — dominio público.  
**Método:** Síntesis conceptual, no reproducción literal. Respeto a derechos de autor y licencias de cada documento fuente.

---

## 1. destroysaas.ai — Visión general

**destroysaas.ai** es un **business portal** donde las pymes (SMBs) proponen software que quieren que exista, reclutan pares con el mismo problema, y colectivamente forman **células** —entidades cooperativas legalmente respaldadas (LCA + DAO)— que financian, poseen y mantienen el software juntas.

- El código es open-source. El hosting es colectivo. La gobernanza es tuya.
- No eres un cliente. Eres un patron-owner.

Flujo:
```
tienes un problema
→ lo propones en el board
→ otros negocios con el mismo problema comprometen dinero
→ cuando se alcanza el umbral, se forma una célula
→ un equipo de desarrollo cooperativo construye y lo mantiene bajo contrato
→ lo posees. para siempre.
```

---

## 2. Filosofía: por qué el SaaS está muerto

(tomado de docs/philosophy.md)

**El verdadero costo del software no es la build inicial, es el mantenimiento (80% del TCO) y la evolución de su interconectividad.** Gen-IA no ha llevado el costo del software a cero; ha alterado la economía acelerando la entropía de integraciones.

- Las megacorporaciones internalizan el desarrollo impulsado por IA en jardines amurallados.
- El espacio de consumo se convierte en una sopa caótica de fragmentos no mantenibles.
- Las fábricas de apps ("app factories") entregan binarios sin código fuente: el DRM definitivo de gen-IA.

**Las dos preguntas que todo paradigma de software debe responder:**
1. ¿Por qué lo poseemos?
2. ¿Cómo lo controlamos?

**El camino medio:** software a escala comunitaria. Herramientas diseñadas para docenas o cientos de usuarios, construidas para las restricciones específicas de un entorno local. Vinculando **LCA** (Limited Cooperative Association) con **DAO** (Decentralized Autonomous Organization) para crear entidades legales y financieras capaces de financiar colectivamente la existencia continua de software compartido.

> Nuestro objetivo es dañar financieramente a los extractores corporativos masivos mediante un nuevo modelo de empoderar a los ciudadanos con tecnología.

---

## 3. Modelo de negocio (CS Model) — docs/business-model.md

### El modelo Collective Software (CS)

destroysaas.ai es una capa comercial construida sobre tres primitivas existentes:

| Primitiva | Función |
|---|---|
| **OpenCollective** | Recaudación transparente, gestión de tesoro, hosting fiscal |
| **LCA (Limited Cooperative Association)** | Entidad legal para patron-owners; puede demandar, firmar contratos, hacer cumplir SLAs |
| **DAO** | Gobernanza operativa, votación, contratos inteligentes de tesoro |

Juntos forman el **modelo CS**: una estructura legal y financiera que permite a grupos de negocios poseer, financiar y gobernar software compartido colectivamente.

### La célula

Una célula es una micro-saas cooperativa formada alrededor de una necesidad de software específica.

| Rol | Quién | Qué |
|---|---|---|
| Cell founder | La pyme que propuso el concepto | Recibe equity fundador; dirige la hoja de ruta inicial |
| Cell members | Pymes co-patrocinadoras | Pagan cuota mensual al tesoro; reciben equity y representación legal |
| Cell developers | Coop de desarrollo certificada | Construye, ejecuta y mantiene el stack bajo SLA |
| Cell governance | LCA + DAO | Entidad legal con poder; vota hoja de ruta, financiamiento y despido |

### Mecánica

1. **La señal:** una pyme envía un concepto de software que necesita urgentemente.
2. **El sindicato:** otras pymes con el mismo problema votan con sus carteras.
3. **El disparador:** cuando suficientes patrocinadores se alinean, se forma la célula y se incorpora una LCA.
4. **La build:** coops de desarrollo certificadas pujan para construir, ejecutar y mantener el stack.
5. **La propiedad:** todo el código es OSS. Todo el hosting es colectivo. La gobernanza es LCA/DAO.

### Inventor equity (fórmula Wyoming LCA)

Este es el incentivo clave. La pyme que propone un concepto no solo obtiene el software, recibe **equity fundador** que se compone a medida que crece la red.

- **Founding grant:** inventor recibe 200,000 acciones clase A en la formación — equity por sudor por resolver el problema de arranque en frío.
- **Co-sponsor buy-in:** cada miembro que se une a la cuota mensual estándar recibe 10,000 acciones clase B.
- **Recruitment bounty:** inventor gana +2,000 clase A por recluta (primeros 10 reclutas).
- **Dilución:** equity es puramente porcentual — el denominador crece conforme crece la red.

### Votación

- Meses 0–18 (fase génesis): ponderado por conteo de acciones — el inventor dirige el barco, evita diseño por comité mientras el MVP se estabiliza.
- Mes 19+ (fase de mantenimiento): invierte permanentemente a uno-miembro-un-voto.

### Salida

- El tesoro de la LCA tiene **derecho de primera oferta** a 24× el ingreso recurrente mensual del tesoro.
- Si se declina: las acciones se transfieren solo a otro miembro patron activo dentro de destroysaas.ai.
- **Sin ventas externas** — las acciones clase B se congelan y entregan después de un período de gracia de 60 días si un miembro deja de pagar.

### Ángulo legal

En el SaaS tradicional, una caída del proveedor te da un crédito de servicio de $12. No tienes posición legal.

En el modelo de célula, las pymes son **co-propietarias**. La LCA les da dientes:
- Tienen **posición legal real** — no solo un ticket en una cola de soporte.
- Pueden **hacer cumplir SLAs** contra su célula vía contrato.
- Pueden **demandar** por violación de términos — los servicios que están alojando son suyos.
- Negocian colectivamente como un **sindicato legal**, no como clientes individuales atomizados escribiendo al vacío.

> SaaS tradicional: eres un cliente. No tienes recurso más allá de los TOS.  
> Modelo de célula: eres un copropietario. Tienes un contrato. Tienes un abogado. Tienes posición legal.

### Capa de célula

La célula es **capital vs. trabajo** — mantenido deliberadamente separado de la gobernanza.

- Las coops de desarrollo son **contratistas independientes**, no dueños de la LCA.
- Están sujetos a un **SLA estricto** con métricas de uptime y resolución de bugs.
- Acceden al tesoro de OpenCollective mensualmente, condicionado a cumplir esas métricas.
- Todo el código es **AGPL/MIT** — la IP pertenece a la LCA, no a los desarrolladores.
- Si una celda abandona el proyecto, la LCA vota (mayoría simple) para cortar el contrato y reroutear el tesoro a una nueva celda.
- **El software sobrevive a la celda. Ese es el punto.**

### Ingresos de destroysaas.ai (capa de marketplace)

destroysaas.ai es la capa de marketplace. Cobra por confianza, andamiaje legal y acceso a la red — no por código.

| Flujo de ingresos | Fase | Descripción |
|---|---|---|
| Cell formation fee | 1 | Fee único por incorporación LCA, setup DAO, onboarding OpenCollective ("coop-in-a-box") |
| Premium listing | 1 | Pymes pagan para impulsar visibilidad de su idea en el board |
| Platform take-rate | 2 | 5–10% del tesoro mensual de cada célula |
| Cell certification | 2 | Vetado y credencialización de coops de desarrollo |
| Inter-cell routing | 3 | Fees de micro-transacción en llamadas API entre células y liquidez de datos |

### Hoja de ruta: Fase 1 → 2 → 3

**Fase 1: El sindicato local (meses 1–6)**
Objetivo: demostrar que los negocios locales pagarán por interconectividad mantenida que poseen.
- Bootstrap con OpenCollective como host fiscal.
- Lanzar primera célula alrededor de un problema de alto dolor, baja complejidad.
- Pymes pagan patrocinio mensual; devs reciben recompensas del tesoro.
- Ingresos destroysaas.ai: fees de formación + listados premium.

**Fase 2: El gran desacoplamiento (meses 6–12)**
Objetivo: escalar separando el protocolo central de las integraciones locales desordenadas.
- Las pymes empiezan a migrar de SaaS tradicional a células maduras.
- La lógica arquitectónica central se extrae en repositorios aislados, forkables.
- Las células locales se convierten en implementaciones de protocolos centrales compartidos.
- Ingresos destroysaas.ai: take-rate de plataforma corta el billete en el MRR de cada célula.

**Fase 3: Génesis DAO (año 2+)**
Objetivo: ecosistema autónomo e interoperable de células.
- Los protocolos centrales gobernados por DAO global.
- Las LCA locales pagan una fee de franquicia al DAO central.
- Las células interoperan vía protocolos estándares — software hablando con software.
- Nuevas células pueden formarse en cualquier geografía o vertical, poseyendo infra local.
- Ingresos destroysaas.ai: enrutamiento económico entre células y fees de protocolo.

### ¿Para quién es esto?

destroysaas.ai es explícitamente **NO** para:
- Empresas (construyen internamente y lo acumulan).
- Consumidores individuales (la sopa — demasiado caótico, sin presupuesto de mantenimiento).

Es para **PYMES** — negocios pequeños reales con necesidades reales compartidas, que:
- Se ahogan en inflación de suscripciones SaaS o espirales de costos de API.
- Tienen pares con el mismo problema crítico.
- Agruparían $50–200/mes cada uno por algo sólido, poseído y mantenido.
- Quieren recurso legal, no un crédito de servicio.

---

## 4. Visión de producto — docs/product-vision.md

### Qué es destroysaas.ai

Un portal de negocios donde las PYMES proponen software que quieren que exista, reclutan pares con el mismo problema, forman células cooperativas legalmente respaldadas para financiarlo, y colectivamente lo poseen y mantienen para siempre.

No es una fábrica de apps. No es un marketplace de SaaS. No es un Kickstarter para software.

Es la infraestructura para **poseer tu stack** — con los rieles legales, financieros y operativos para que funcione de verdad.

### El portal

El MVP es despiadadamente simple: tres cosas, una pantalla.

**1. El Board**
Una lista clasificada de conceptos de software propuestos por PYMES reales, ordenada por **dólares comprometidos mensualmente**.
- Cualquiera con una cuenta de negocio verificada puede enviar un concepto.
- Los conceptos se describen en lenguaje sencillo: ¿qué problema resuelve, quién lo necesita, cuánto pagarías mensualmente para tenerlo mantenido y alojado?
- El board es público — clasificado por cuánto dinero ya está comprometido, no por votos o likes.
- "Piel en el juego" es el único algoritmo de ranking que importa.

**2. El Pledge**
Un hook Stripe/OpenCollective que permite a los negocios poner dinero en juego.
- Compromete una cantidad mensual a un concepto que te importe.
- Los fondos se mantienen en escrow hasta que la celda se active (umbral mínimo de patrocinadores).
- Si la celda nunca se forma, recuperas tu dinero.
- Cuando la celda se activa: tu pledge se convierte en una contribución mensual al tesoro y recibes tus acciones clase B en la LCA recién formada.

**3. La aplicación de desarrollo**
Un formulario simple para que coops de desarrollo se postulen para certificación de plataforma.
- Las celdas certificadas son vetadas por competencia técnica, estructura cooperativa y responsabilidad financiera.
- Cuando una celda se activa, las celdas certificadas pueden enviar propuestas para construir y mantener el stack.
- La celda de PYMES selecciona su celda vía voto gobernado.
- La celda seleccionada está sujeta a un contrato SLA estándar (exhibit A del acuerdo operativo de la LCA).

### Ciclo de vida de una célula

```
SMB submite idea
      ↓
idea aparece en el board
      ↓
otras PYMES comprometen cantidades mensuales
      ↓
[umbral alcanzado] → celda se activa
      ↓
LCA se forma (Wyoming) + DAO se inicializa + tesoro OpenCollective activado
      ↓
celdas certificadas envían propuestas
      ↓
celda de PYMES vota → celda seleccionada
      ↓
la build comienza, financiada por el tesoro
      ↓
lanzamiento → mantenimiento continuo bajo SLA
      ↓
la celda opera indefinidamente, autogobernada
```

### La célula MVP: una herramienta de gestión del conocimiento

La primera célula que destroysaas.ai debe formar:

**Concepto:** una alternativa autohospedada y de propiedad propia a Notion/Confluence — basada en grafo, rápida, sin bloqueo de proveedor.

**Por qué es la célula correcta:**
- Las PYMES se ahogan en inflación de suscripciones Notion/Confluence y aterran de que sus datos propietarios vivan en servidores de terceros.
- Requiere alojamiento persistente, mantenimiento robusto y tiempo de actividad cero — demostrando el modelo de célula de inmediato.
- El problema es universal suficiente para atraer 10–15 patrocinadores fácilmente, pero específico suficiente para enviar un v1 enfocado.
- Como base de conocimiento, acumula los datos de negocio más sensibles — la propiedad no es solo financiera, es existencial.

**Patrocinadores objetivo:** 10–15 pequeñas agencias, consultorías o PYMES tech-adyacentes a $100/mes cada una  
**Tesoro inicial:** ~$1,000–1,500/mes  
**Alcance de la celda:** app Rails/Bun contenedorizada, backend SQLite, alojada en infra compartida propiedad de la LCA

### Principios de marca

| Principio | Descripción |
|---|---|
| El código es libre. La red es el valor. | Todo el software construido a través de destroysaas.ai es open-source. Cualquiera puede hacer fork. Pero hacer fork del código no te da la infraestructura compartida acumulada, la posición legal, la red de confianza o las instancias en ejecución. El foso es la red, no el binario. |
| Dueño, no cliente | Cada miembro de una celda es un copropietario. Tiene equity, tiene un voto, tiene un abogado. Esta es la inversión de la relación SaaS. No eres un usuario del producto de otro — eres un dueño del tuyo. |
| La celda es trabajo, no gobernanza | Los desarrolladores construyen y mantienen el stack. No poseen la visión. Los copropietarios PYMES gobiernan la dirección. Esta separación es intencional e importante — es la misma razón por la que contratas a un contratista para construir tu casa y no le dejas decidir dónde va tu cocina. |
| Todo es reemplazable excepto la red | La celda puede ser despedida. El alojamiento puede moverse. El código puede hacer fork. Lo que no puede reemplazarse es la red de confianza, la historia legal compartida y el mantenimiento acumulado de la LCA. Ese es el valor duradero — y vive con la comunidad, no con el proveedor. |
| Lo pequeño es una característica, no un error | Las celdas están diseñadas para docenas a cientos de usuarios, no millones. Esta es una fortaleza. Problemas hiper-locales obtienen soluciones hiper-locales. El software para gestionar cadenas de suministro de chile verde en Albuquerque debería ser diferente del software que gestiona distribución de carne halal en Dearborn. Uno-tamaño-para-todos es la enfermedad del SaaS. Custom-fit-for-us es la cura. |

### Qué es el éxito

**Año 1:**
- 5–10 celdas activas, cada una con 8–15 miembros PYMES
- ~$50–100k ingresos anuales de plataforma
- Un puñado de celdas certificadas construyendo reputación e ingresos recurrentes
- El boilerplate de LCA y el onboarding son tan fluidos que "coop-in-a-box" es real

**Año 2:**
- 50+ celdas en múltiples verticales (gestión del conocimiento, comunicación de equipo, inventario, programación)
- Celdas empezando a interoperar — la celda brane hablando con la celda comms
- Celdas compitiendo por calidad de reputación, no solo por precio
- destroysaas.ai es el lugar al que vas cuando has decidido que el SaaS no es la respuesta

**Año 3:**
- Un DAO global gobernando protocolos compartidos
- LCA locales franquiciando protocolo central con participación de ingresos upstream
- Los proveedores corporativos de SaaS tienen un nuevo problema: sus clientes PYMES se van por software que poseen

---

## 5. Stack tecnológico

| Componente | Propósito |
|---|---|
| Next.js | Frontend del portal |
| Supabase | Auth, base de datos, tiempo real |
| OpenCollective | Tesoro y hosting fiscal |
| Wyoming LCA | Wrapper legal para celdas |
| DAO | Gobernanza y votación |

---

## 6. Estado

🔴 Temprano. El scaffolding del portal está en vivo en [destroysaas.coop](https://destroysaas.coop/). La primera célula se está planificando.

---

## 7. Derechos de autor y licencias

Todo el contenido de este documento es síntesis conceptual, no reproducción literal de terceros. Respeto a derechos de autor y licencias de los documentos fuente.

Este documento está bajo **CC0 1.0** (Sistema Alráico): dominio público, sin restricciones.

Los documentos fuente conservan sus licencias originales:
- destroysaas.ai (ahoward / ara.t.howard): README.md, docs/philosophy.md, docs/business-model.md, docs/product-vision.md — derechos del autor
- COSM License v1.0 draft — derechos del autor (no copiado; solo lógica pura reimplementada)
- Código fuente del repo: AGPL/MIT/COSM — no copiado
