# Integración — Corpus Regen Tribe + Integral Cooperative Economy + Civilizational Rebuild

**Fuente asimilada:** `docs/regen-tribe-corpus-integral_backup.md` — Corpus de documentos propios del usuario (Telegram Regen Tribe / genesis_zero_bot, análisis de manufactura por escala, civilización rebuild, 10-tier taxonomy, Vanya Zamesin crítico, Farmers IoT Toolkit, POMDP, FATE/SCOPs, Integral Closed-Loop Design, Network Parity, Economic Displacement Protocol, Supply Chain Reconstruction, RTRN+INTEGRAL marco, arquitectura de comunidades regenerativas, Prototown, keyphrases del canal RegenTribes, UN ECE Rec.50).

**Repositorio destino:** `Isaacko0/Marca-Blanca-Zeitnus-Firma-Operaciones-Ecotomica-Networking-Recreativo`

**Estado:** Propuesta de arquitectura. **Lectura parcial** del corpus (síntesis conceptual, no reproducción literal de terceros).

**Rama de trabajo:** `asimilacion/ecc-hermes` (no se toca `main`).

---

## Triple perspectiva de integración

### Perspectiva 1 — Capa de fabricación y soberanía tecnológica

El Manufacturing Domain Map y el Supply Chain Dependency Graph se asimilan como base de datos de soberanía tecnológica: qué puede fabricar una comunidad regenerativa, qué debe stockpilearse, qué requiere diseño alrededor. No se copia implementación de terceros; solo lógica pura reimplementada en TypeScript puro (`src/core/lib/regen-tribe-corpus-integral.ts`).

### Perspectiva 2 — Marco Integral de gobernanza y economía

CDS/OAD/COS/ITC/FRS como núcleo de gobierno del nodo integral. ITC como unidad de contribución no acumulativa (extingue al usarse). Valueflows como vocabulario de modelado de redes económicas complementario a ITC.

### Perspectiva 3 — Inmunidad y desplazamiento económico

FATE/SCOPs como sistema inmunológico del nodo (detecta manipulación de Focus, Authority, Tribe, Emotion y operaciones culturales organizadas). Economic Displacement Protocol (10 puntos) como estrategia para absorber poblaciones y hacer que los sistemas extractivos colapsen por falta de participación, no por prohibición.

---

## Mapeo isomórfico (7 conceptos)

| Concepto fuente (Regen Tribe / Integral / Civilización Rebuild) | Mapeo ALRAC/Zeitnus | Módulo TS correspondiente |
|---|---|---|
| 1. Fabricación por escala 1-5 (manufacturing domain map) | Capacidad de fabricación por dominio y escala | `CAPACIDAD_FABRICACION` |
| 2. Supply chain dependency graph | Tecnologías: fabricable en comunidad vs. debe comprarse | `DEPENDENCIAS_CADENA_SUMINISTRO` |
| 3. Categorías A/B/C (hacer local / stockpile / diseñar alrededor) | Marco de decisión de fabricación | `DECISION_FABRICACION`, `CATEGORIAS_FABRICACION` |
| 4. 10-tier taxonomy de valor real | Clasificación de valor por alineación regenerativa | `TAXONOMIA_VALOR`, `actividadesEssenciales`, `actividadesDestructivas` |
| 5. Puntuación Pareto (7 dimensiones) | Motor de decisión de actividades de ingreso | `calcularPuntuacionPareto` |
| 6. Red federada de nodos integrales (Network Parity) | Nodos con especialización, diseños OAD, habitantes | `NodoRed`, `NODOS_EJEMPLO`, `nodosFederados`, `totalDisenosOAD` |
| 7. Economic Displacement Protocol (10 puntos) | Estrategia de absorción y colapso de sistemas extractivos | `PUNTOS_DESPLAZAMIENTO` |

---

## Límites duros (boundaries.ts)

- **DENY:** trabajo asalariado como única forma de organización económica (propuesto por análisis del dinero y destrucción del modelo asalariado).
- **DENY:** valor de mercado como única unidad de contabilidad (ITC/TQ/CaaS es alternativa; ver `alrac-tq-economia-comunes.md`).
- **DENY:** propiedad privada de medios de producción como modelo por defecto (propiedad social/comunal).
- **DENY:** interés compuesto y creación de deuda como motor del sistema monetario interno (propiedades parasitarias a cortar).
- **DENY:** extracción de atención como modelo de negocio en canales de comunicación (Telegram/Discord/Instagram/TikTok clasificados como evitar).

---

## Vasos comunicantes

`regen-tribe-corpus-integral.ts` ↔ `cvnt.ts` (valor no transaccional), `caas.ts` (acceso por contribución), `znu.ts` (moneda anfibia para nodos bajo presión externa), `boundaries.ts` (límites ecológicos y de propiedad), `regen-tribe-restore-x402-destroysaas.ts` (pago máquina-a-máquina + propiedad colectiva), `regen-knowledge-graph.ts` (grafo de conocimiento del nodo), `alrac-ts` (arquitectura ALRAC base).

---

## KPIs

- `tsc --noEmit` debe reportar 0 errores nuevos en `src/core/lib/regen-tribe-corpus-integral.ts`.
- `resumenCorpus().actividadesEsenciales` debe ser >= 28 (actividades Tiers 1-4, crean capacidad real).
- `resumenCorpus().actividadesDestructivas` debe ser >= 11 (actividades Tier 10, destruyen capacidad).
- `listarDominios()` debe retornar al menos 8 dominios (metales, cerámica y vidrio, polímeros, textiles, electrónica, productos químicos, energía y combustibles, procesamiento de alimentos).

---

## Derechos de autor y licencias

Todo el contenido asimilado es material propio del usuario (documentos generados en el contexto de RegenTribes / Genesis / Integral Cooperative Economy) y síntesis propia del agente. No replica código fuente de repositorios con licencia incompatible (closer-ui CC BY-NC 4.0, proof-of-presence AGPL-1.0, trina-ax AGPL-3.0). Se respetan los avisos de derechos de autor en cada backup correspondiente. Este documento es documentación de arquitectura, no código fuente de terceros.
