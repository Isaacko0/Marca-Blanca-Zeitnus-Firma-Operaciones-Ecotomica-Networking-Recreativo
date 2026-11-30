# OpenSpec — Proyecto ZEITNUS: Transición hacia una Civilización Consciente

**Especificación:** alrac-tq-regen-tribe-zeitnus-proyecto  
**Versión:** 1.0.0  
**Fuente:** `pagina google sites PROYECTO ZEITNUS.txt` (Manifiesto ZEITNUS 12 capítulos + epílogo, Arquitectura Latinoamericana para 2076, ¿Qué propone el Proyecto Zeitnus?, De la crítica sistémica a la arquitectura de una alternativa, Informe ZEITNUS, Documento de Propuesta Revisada para 2027).  
**Ruta origen:** `C:\Users\Isaacko0\Downloads\documentos HSCSG\pagina google sites PROYECTO ZEITNUS.txt`  
**Fecha de copia:** 2026-05-29  
**Licencia:** CC0 1.0 (Sistema Alráico) — dominio público.  
**Método:** Síntesis conceptual y arquitectónica, NO reproducción literal de terceros.  
**Nota de derechos de autor:** el documento fuente es de Proyecto ZEITNUS (contacto@zeitnus.org, versión 3.0, diciembre 2026, licencia CC BY-NC-SA 4.0 para distribución). Esta asimilación solo reimplementa lógica pura en TypeScript; no copia texto literal extensivo ni código de terceros.

---

## 1. Contexto y alcance

Este OpenSpec define el marco integrado del **Proyecto ZEITNUS**: una iniciativa experimental de desarrollo comunitario sostenible que busca validar un modelo de organización social basado en **regeneración ecológica, economía circular y gobernanza participativa**, con prototipo funcional en Costa Rica (2027-2037).

Objetivo: proporcionar una especificación abierta e isomórfica para diseñar comunidades autónomas de baja huella ecológica que operen dentro de los límites ecológicos del planeta garantizando bienestar digno para sus miembros.

---

## 2. Triple perspectiva

| Perspectiva | Enfoque | Entidades clave |
|---|---|---|
| **Filosófica/Manifiesto** | Civilización consciente, sistemas que educan, paradigma de incentivos, conciencia ecológica y económica | Manifiesto 12 capítulos, Índice de Contribución Civilizatoria |
| **Institucional/Gobernanza** | Asamblea general, comité de ética externo, consejo de gestión operativa, grupos temáticos autónomos, sociocracia 3.0 | Modelo de gobernanza (2027) |
| **Técnico/Económico/Ambiental** | Infraestructura energética, hídrica, de residuos, construcción, fuentes de ingreso, costos, riesgos, indicadores | Marco de implementación realista 2027-2037 |

---

## 3. Mapeo isomórfico (10 conceptos)

| Concepto fuente | Concepto destino | Relación | Nivel de confianza |
|---|---|---|---|
| Principio de regeneración ecológica | `ZeitnusPrincipleOp.regeneracion_ecologica` | 1:1 directo | Alta |
| Autonomía energética 80% in situ | `EnergyInfrastructure.autonomyBasePercent` | 1:1 directo | Alta |
| Economía circular <5% residuo vertedero | `WaterWasteSystem.inorganicWasteLandfillPercent` | 1:1 directo | Alta |
| Gobernanza sociocracia 3.0 | `GovernanceBodyDef` + `ThematicGroup` | 1:1 directo | Alta |
| Asamblea general | `GovernanceBodyDef.asamblea_general` | 1:1 directo | Alta |
| Comité de ética externo | `GovernanceBodyDef.comite_etica_externo` | 1:1 directo | Alta |
| Consejo de gestión operativa (5 personas, 3 años) | `GovernanceBodyDef.consejo_gestion_operativa` | 1:1 directo | Alta |
| Áreas funcionales (producción, bienestar, relaciones) | `FunctionalArea` | 1:1 directo | Alta |
| Grupos temáticos autónomos (energía, alimentación, construcción, educación, salud) | `ThematicGroup` | 1:1 directo | Alta |
| 5 fuentes de ingreso (educación 35%, agroecología 25%, turismo 15%, consultoría 15%, donaciones 10%) | `IncomeStream` | 1:1 directo | Alta |
| Financiación inicial $4,500,000 | `InitialFinancing.totalUsd` | 1:1 directo | Alta |
| Costos operativos año 3 $1,050,000 | `AnnualOperatingCosts.totalUsd` | 1:1 directo | Alta |
| Huella ecológica per cápita (meta Fase 3 ≤ 1.0 ha global) | `SuccessMetric` | 1:1 directo | Alta |
| Hoja de ruta 4 fases 2027-2037 | `ZEITNUS_PHASES` | 1:1 directo | Alta |
| Riesgos y mitigaciones (7 riesgos) | `IdentifiedRisk` | 1:1 directo | Alta |
| Informe ZEITNUS anual | `diagnoseZeitnusAlignment` + `SuccessMetric` | Analogía funcional | Media |
| Licenciamiento CC BY-NC-SA 4.0 | `Licenciamiento` | 1:1 directo | Alta |

---

## 4. Límites duros

1. **No reproducción literal de terceros:** todo el TypeScript es reimplementación pura de lógica conceptual. Ningún texto, código o licencia del documento fuente se copia literalmente (incluido CC BY-NC-SA 4.0, solo se referencia).
2. **Cero dependencias npm nuevas:** solo TypeScript nativo + `fetch` (Node 18+).
3. **`tsc --noEmit`:** 0 errores nuevos en `regen-tribe-zeitnus-proyecto.ts`. Errores preexistentes en `brand-typography.ts`/`brand-voice.ts` no se tocan.
4. **No tocar código ajeno:** `store.ts`, `store.ts.bak`, `vite.config.ts`, `fix-html.js`, `poh.ts` pre-existente de Esparza, `decay-tokens.ts` aparte.
5. **No commitear cambios pre-existentes ajenos.**
6. **Derechos de autor:** los documentos fuente conservan sus licencias originales; este OpenSpec y el código asociado están bajo CC0 1.0 (Sistema Alráico).

---

## 5. Tipos de dominio (especificados en TypeScript)

```ts
export type ZeitnusPhase = "fase0" | "fase1" | "fase2" | "fase3" | "fase4";

export type ZeitnusPrinciple =
  | "regeneracion_ecologica"
  | "autonomia_energetica"
  | "economia_circular"
  | "gobernanza_participativa"
  | "equidad_acceso"
  | "transparencia_radical"
  | "aprendizaje_abierto"
  | "resiliencia_sistemica";

export type GovernanceBody =
  | "asamblea_general"
  | "comite_etica_externo"
  | "consejo_gestion_operativa"
  | "grupo_tematico_autonomo";

export type AreaFuncional =
  | "produccion_servicios"
  | "bienestar_comunidad"
  | "relaciones_financiamiento";

export type GrupoTematico =
  | "energia" | "alimentacion" | "construccion" | "educacion" | "salud_bienestar";

export type IngresoFuente =
  | "educacion_residencias"
  | "agroecologia"
  | "turismo_responsable"
  | "consultoria_transferencia"
  | "donaciones_subvenciones";

export interface ZeitnusPrincipleOp {
  id: string;
  principle: ZeitnusPrinciple;
  description: string;
  operationalTranslation: string;
  metric: string;
  limit?: string;
}

export interface GovernanceBodyDef {
  id: string;
  body: GovernanceBody;
  composition: string;
  termYears?: number;
  maxConsecutiveTerms?: number;
  responsibilities: string[];
}

export interface FunctionalArea {
  id: string;
  area: AreaFuncional;
  description: string;
}

export interface ThematicGroup {
  id: string;
  group: GrupoTematico;
  description: string;
  autonomousDecision: boolean;
}

export interface IncomeStream {
  id: string;
  source: IngresoFuente;
  sharePercent: number;
  description: string;
}

export interface SuccessMetric {
  id: string;
  name: string;
  baseline: string;
  phase1Target: string;
  phase3Target: string;
  measurementFrequency: "mensual" | "trimestral" | "semestral" | "anual";
}

export interface IdentifiedRisk {
  id: string;
  name: string;
  probability: "baja" | "baja_media" | "media" | "media_alta" | "alta";
  impact: "baja" | "baja_media" | "media" | "media_alta" | "alta";
  mitigation: string;
}

export interface PhaseMilestone {
  id: string;
  phase: ZeitnusPhase;
  description: string;
  verifiable: boolean;
}

export interface InitialFinancing {
  impactInvestorsUsd: number;
  internationalCooperationUsd: number;
  communityCrowdfundingUsd: number;
  presaleEducationUsd: number;
  competitiveGrantsUsd: number;
  totalUsd: number;
}

export interface AnnualOperatingCosts {
  staffUsd: number;
  infrastructureMaintenanceUsd: number;
  energySuppliesUsd: number;
  educationProgrammingUsd: number;
  administrationLegalUsd: number;
  contingencyReserveUsd: number;
  totalUsd: number;
}

export interface EnergyInfrastructure {
  solarKwp: number;
  microHydroKw?: number;
  biomassVariable: boolean;
  batteryStorageKwh: number;
  greenHydrogenKgYear?: number;
  autonomyBasePercent: number;
  autonomyGridOutagePercent: number;
}

export interface WaterWasteSystem {
  rainwaterNonPotablePercent: number;
  graywaterReuseAgriculturePercent: number;
  blackwaterRecoveryPercent: number;
  organicWasteCompostedPercent: number;
  inorganicWasteLandfillPercent: number;
  hazardousWasteImproperDisposalPercent: number;
}

export interface ZeitnusDiagnosis {
  nodeId: string;
  categoryScores: Record<ZeitnusPrinciple, number>;
  overallScore: number;
  priorityAreas: ZeitnusPrinciple[];
  recommendations: string[];
}
```

---

## 6. Funciones de dominio (especificadas)

| Función | Entrada | Salida | Descripción |
|---|---|---|---|
| `defaultZeitnusPrinciples()` | — | `ZeitnusPrincipleOp[]` | 8 principios con traducción operativa y métricas |
| `defaultGovernanceStructure()` | — | `{bodies, areas, groups}` | Asamblea, comité ética, consejo (5 personas, 3 años, máx 2 periodos), 3 áreas funcionales, 5 grupos temáticos |
| `defaultIncomeStreams()` | — | `IncomeStream[]` | 5 fuentes ingreso año 5 (educación 35%, agroecología 25%, turismo 15%, consultoría 15%, donaciones 10%) |
| `defaultSuccessMetrics()` | — | `SuccessMetric[]` | 7 métricas: huella ecológica, autonomía energética, autosuficiencia alimentaria, residuos, balance financiero, satisfacción, alcance |
| `defaultIdentifiedRisks()` | — | `IdentifiedRisk[]` | 7 riesgos con probabilidad, impacto y mitigación |
| `defaultInitialFinancing()` | — | `InitialFinancing` | $4,500,000 Fase 1 (impact investors $2.5M, cooperación $1M, crowdfunding $500k, pre-venta $250k, grants $250k) |
| `defaultAnnualOperatingCosts()` | — | `AnnualOperatingCosts` | $1,050,000 año 3 (personal $450k, infraestructura $200k, energía $50k, educación $150k, admin $100k, contingencia $100k) |
| `defaultEnergyInfrastructure()` | — | `EnergyInfrastructure` | Solar 150 kWp, micro-hidro 25 kW, baterías LiFePO4 500 kWh, hidrógeno verde 100 kg/año (Fase 3), autonomía 85% base / 100% corte de red |
| `defaultWaterWasteSystem()` | — | `WaterWasteSystem` | Agua pluvial 100% no potable, gris 90% reuso agrícola, negra 95% biogás, orgánicos 100% compost, inorgánicos ≤5% vertedero, peligrosos 0% inadecuado |
| `diagnoseZeitnusAlignment(nodeId, scores)` | scores parciales | `ZeitnusDiagnosis` | Diagnóstico de alineación de un nodo con los 8 principios ZEITNUS |

---

## 7. KPIs (métricas de éxito)

| KPI | Meta | Fuente de medición |
|---|---|---|
| `tsc --noEmit` errores nuevos | 0 | Terminal |
| Autonomía energética Fase 3 | 85% | `defaultSuccessMetrics` |
| Huella ecológica per cápita Fase 3 | ≤ 1.0 hectárea global | `defaultSuccessMetrics` |
| Autosuficiencia alimentaria Fase 3 | 70% | `defaultSuccessMetrics` |
| Residuos a vertedero | ≤ 5% | `defaultWaterWasteSystem` |
| Financiación inicial Fase 1 | $4,500,000 | `defaultInitialFinancing` |
| Costos operativos año 3 | $1,050,000 | `defaultAnnualOperatingCosts` |
| Hitos por fase alcanzados | ≥ 80% antes de avanzar | `ZEITNUS_PHASES` |
| Rotación de cargos | Cada 3 años, máx 2 periodos | `defaultGovernanceStructure` |

---

## 8. Vasos comunicantes con corpus existente

| Nodo existente | Relación | Dirección |
|---|---|---|
| `cvnt.ts` | Valor dual (ZNU/USD) ↔ financiamiento e ingresos ZEITNUS | Bidireccional |
| `caas.ts` | Economía de asociación ↔ cooperativa y modelo económico ZEITNUS | Bidireccional |
| `znu.ts` | Gobernanza 1a1v ↔ asamblea general y sociocracia 3.0 | Bidireccional |
| `boundaries.ts` | Límites del nodo ↔ dominio comunitario y bioregional | Bidireccional |
| `regen-tribe-restore-x402-destroysaas.ts` | Infraestructura de pago ↔ fondos y crowdfunding (solo lógica pura) | Unidireccional |
| `regen-tribe-corpus-integral.ts` | Taxonomía 10-Tier ↔ principios y métricas ZEITNUS | Isomórfico |
| `regen-tribe-analisis-avanzado.ts` | Análisis SaaS Apocalypse ↔ crítica al modelo extractivo | Contextual |
| `regen-tribe-sovereign-systems.ts` | Jardín forestal / Sovereignty Hub ↔ complejos habitacionales ecosostenibles | Bidireccional |
| `regen-tribe-percon-flow-potentialism.ts` | Vecindarios regenerativos ↔ prototipo comunitario ZEITNUS | Bidireccional |
| `regen-tribe-holocracia-liquida.ts` | Holones líquidos ↔ grupos temáticos autónomos y consejo operativa | Bidireccional |
| `regen-tribe-destroysaas-cell-model.ts` | Célula LCA/DAO ↔ comunidad económica ZEITNUS y cooperativa | Bidireccional |

---

## 9. Secuencia de despliegue (meses 1–120, 2027–2037)

| Fase | Periodo | Acción principal | Entregable |
|---|---|---|---|
| Fase 0 | Meses 1-12 (2027) | Constitución jurídica, terreno, equipo fundador, diseño, alianzas | 10 hitos verificables (permiso, terreno, plan financiero, etc.) |
| Fase 1 | Meses 13-36 (2028-2029) | Vivienda y servicios 25-30 personas, energía y agua, agricultura piloto | 50% autonomía energética, primer producto comercializable |
| Fase 2 | Meses 37-60 (2030-2031) | Expansión 75-100 personas, diversificación ingresos, gobernanza completa | Autosuficiencia financiera, 85% autonomía energética, 3 productos certificados |
| Fase 3 | Meses 61-96 (2032-2035) | Tercerización, publicación resultados, 2-3 proyectos derivados, protocolos de replicación | Protocolo estandarizado, 3 proyectos acompañados, auditoría externa |
| Fase 4 | Meses 97-120 (2035-2037) | Expansión 150-200 personas, réplicas geográficas, políticas públicas, red descentralizada | Red de nodos, política aprobada, financiamiento sostenible |

---

## 10. Derechos de autor y licencias

Este documento y el código TypeScript asociado están bajo **CC0 1.0** (Sistema Alráico): dominio público, sin restricciones.

Los documentos fuente conservan sus licencias originales:
- Proyecto ZEITNUS (contacto@zeitnus.org): manifiesto, arquitectura latinoamericana 2076, documento de propuesta revisada v3.0 (diciembre 2026) — licencia de distribución Creative Commons BY-NC-SA 4.0 (no copiada; solo lógica pura reimplementada)
- Referencias citadas: CEPAL, Banco Mundial, UNESCO, IPCC, IPBES, Ellen MacArthur Foundation, Sociocracia 3.0 — derechos de sus respectivos autores

Esta asimilación es **síntesis conceptual y arquitectónica**, no reproducción literal. Se respetan los derechos de autor de cada fuente.
