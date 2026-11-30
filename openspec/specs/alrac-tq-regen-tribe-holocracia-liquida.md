# OpenSpec — Holocracia Líquida orientada a la Economía Basada en Recursos (EBR)

**Especificación:** alrac-tq-regen-tribe-holocracia-liquida  
**Versión:** 1.0.0  
**Fuentes:**  
1. `La organizacion holocratica liquida.docx` — Escorihuela "Ulises", J. L. (2016), "La Organización Holocrática", El Camino del Elder. Adaptación sistémico-holística y holocracia líquida.  
2. `La organizacion holocratica liquida.pdf` — EBR Hub – Dario Norberto Ruiz, 2026. Síntesis teórica, ampliación y proyección futura (EBR, IA federada, teoría de sistemas complejos, mente enactiva).  

**Ruta origen:** `C:\Users\Isaacko0\Downloads\documentos HSCSG\`  
**Fecha de copia:** 2026-05-29  
**Licencia:** CC0 1.0 (Sistema Alráico) — dominio público.  
**Método:** Síntesis conceptual y arquitectónica, no reproducción literal. Respeto a derechos de autor y licencias de cada documento fuente.

---

## 1. Contexto y alcance

Este OpenSpec define el modelo de **Holocracia Líquida** orientada a la **Economía Basada en Recursos (EBR)**, integrado con federación de agentes de IA, teoría de sistemas complejos, mente enactiva y cibernética de segundo orden.

Objetivo: proporcionar una especificación abierta e isomórfica para gobernanza organizacional fluida en la modernidad líquida, donde círculos, roles, enlaces y estructuras son constitutivamente temporales, flexibles y reversibles, con propósito metabólico (satisfacer necesidades humanas dentro de límites planetarios) y consentimiento dinámico basado en datos.

---

## 2. Triple perspectiva

| Perspectiva | Enfoque | Entidades clave |
|---|---|---|
| **Epistemológica** | Enfoque sistémico-holístico (von Bertalanffy, Smuts, Koestler) | Sistema vivo, holón, holarquía, emergencia, retroalimentación |
| **Estructural/Gobernanza** | Holocracia líquida (Escorihuela, Bauman, Sociocracia 3.0) | Círculos líquidos, roles líquidos, dobles enlaces líquidos, consentimiento dinámico |
| **Metabólica/Tecnológica** | EBR (Fresco) + IA federada distribuida | Holones metabólicos, veto físico, agentes de IA por holón, software libre, código abierto |

---

## 3. Mapeo isomórfico (10 conceptos)

| Concepto fuente | Concepto destino | Relación | Nivel de confianza |
|---|---|---|---|
| Holón (Koestler) | `LiquidHolon` | 1:1 directo | Alta |
| Holarquía líquida | `LiquidHolon` + `childHolonIds` / `parentHolonId` | 1:1 directo | Alta |
| Círculo estructural / proyecto / espontáneo | `CircleType` | 1:1 directo | Alta |
| Rol líquido vs cargo permanente | `LiquidRole` | 1:1 funcional | Alta |
| Doble enlace (líder operativo + representante) | `LiquidLink` | 1:1 directo | Alta |
| Consentimiento dinámico | `LiquidDecision` + `ConsentState` | 1:1 funcional | Alta |
| Veto físico / límites biofísicos (EBR) | `physicalVeto()` | 1:1 funcional | Alta |
| Holón metabólico (funciones EBR) | `MetabolicFunction` | 1:1 directo | Alta |
| Agente de IA federado por holón | `IAAgent` | 1:1 funcional | Alta |
| Software libre / código abierto (4 libertades) | `LiquidGovernanceConfig.openSourceIA` | 1:1 directo | Alta |
| Principio de salida digna | `LiquidGovernanceConfig.dignifiedExit` | 1:1 directo | Alta |
| Transición cargo → rol | `cargoToLiquidRole()` | 1:1 funcional | Alta |

---

## 4. Límites duros

1. **No código de terceros copiado:** todo el TypeScript es reimplementación pura de lógica conceptual. Ningún asset, contrato o implementación de los documentos fuente se copia literalmente.
2. **Cero dependencias npm nuevas:** solo TypeScript nativo + `fetch` (Node 18+).
3. **`tsc --noEmit`:** 0 errores nuevos en `regen-tribe-holocracia-liquida.ts`. Errores preexistentes en `brand-typography.ts`/`brand-voice.ts` no se tocan.
4. **No tocar código ajeno:** `store.ts`, `store.ts.bak`, `vite.config.ts`, `fix-html.js`, `poh.ts` pre-existente de Esparza, `decay-tokens.ts` aparte.
5. **No commitear cambios pre-existentes ajenos.**
6. **Derechos de autor:** los documentos fuente conservan sus licencias originales; este OpenSpec y el código asociado están bajo CC0 1.0 (Sistema Alráico).

---

## 5. Tipos de dominio (especificados en TypeScript)

```ts
export type CircleType = "structural" | "project" | "spontaneous";
export type CircleLifecycle = "nascent" | "active" | "maturing" | "dissolving" | "dissolved";
export type DecisionPhase = "clarify" | "decide" | "document" | "review";
export type ConsentState = "proposed" | "clarifying" | "consented" | "objected" | "expired" | "reaffirmed";
export type EconomicModel = "monetarism" | "ebr" | "postmonetary";
export type GovernanceModel = "holacracy" | "sociocracy3" | "dao" | "dho";
export type MetabolicFunction = "needs_detection" | "design" | "production" | "distribution" | "monitoring" | "feedback";
export type RoleStatus = "active" | "rotating" | "archived";

export interface LiquidHolon {
  id: string;
  name: string;
  purpose: string;
  domain: string;
  circleType: CircleType;
  lifecycle: CircleLifecycle;
  members: string[];
  roles: LiquidRole[];
  links: LiquidLink[];
  decisions: LiquidDecision[];
  metabolicFunction?: MetabolicFunction;
  createdAt: number;
  reviewAt: number;
  dissolvedAt?: number;
  parentHolonId?: string;
  childHolonIds: string[];
}

export interface LiquidRole {
  id: string;
  name: string;
  purpose: string;
  domain: string;
  status: RoleStatus;
  holderId?: string;
  successors: string[];
  deliverables: string[];
  reviewAt: number;
  archivedAt?: number;
  holonId: string;
}

export interface LiquidLink {
  id: string;
  fromHolonId: string;
  toHolonId: string;
  type: "operational_leader" | "representative" | "multi_link" | "digital_link";
  rotationPeriodDays: number;
  lastRotationAt: number;
  active: boolean;
}

export interface LiquidDecision {
  id: string;
  holonId: string;
  proposal: string;
  phase: DecisionPhase;
  state: ConsentState;
  proposedBy: string;
  proposedAt: number;
  reviewedAt?: number;
  expiresAt: number;
  objections: LiquidObjection[];
  reaffirmedBy?: string[];
  dataBacked: boolean;
}

export interface LiquidObjection {
  id: string;
  decisionId: string;
  raisedBy: string;
  raisedAt: number;
  reason: string;
  isReasoned: boolean;
  resolved: boolean;
  resolvedAt?: number;
}

export interface LiquidGovernanceConfig {
  economicModel: EconomicModel;
  governanceModel: GovernanceModel;
  consentDynamic: boolean;
  vetoPhysical: boolean;
  openSourceIA: boolean;
  radicalTransparency: boolean;
  roleRotation: boolean;
  dignifiedExit: boolean;
}

export interface IAAgent {
  id: string;
  holonId: string;
  name: string;
  specialization: string;
  dataSources: string[];
  modelVersion: string;
  weightsPublished: boolean;
  createdAt: number;
  reviewedAt: number;
  dissolvedAt?: number;
  autonomyLevel: "local" | "coordinated" | "federated";
}

export interface HolonDiagnosis {
  holonId: string;
  autonomyScore: number;
  integrationScore: number;
  liquidityScore: number;
  metabolicEfficiency?: number;
  priorityAreas: string[];
  recommendations: string[];
}
```

---

## 6. Funciones de dominio (especificadas)

| Función | Entrada | Salida | Descripción |
|---|---|---|---|
| `defaultLiquidGovernanceConfig()` | — | `LiquidGovernanceConfig` | Config por defecto: EBR, sociocracia3, consentimiento dinámico, veto físico, IA de código abierto, transparencia radical, rotación de roles, salida digna |
| `createLiquidHolon(...)` | id, name, purpose, domain, circleType, metabolicFunction?, parentHolonId? | `LiquidHolon` | Crea holón líquido con ciclo de vida explícito (revisión 90 días) |
| `createLiquidRole(...)` | id, name, purpose, domain, holonId, deliverables?, reviewDays? | `LiquidRole` | Crea rol líquido con fecha de revisión |
| `proposeDecision(...)` | id, holonId, proposal, proposedBy, reviewDays?, dataBacked? | `LiquidDecision` | Propone decisión con consentimiento dinámico |
| `raiseObjection(...)` | decision, objectionId, raisedBy, reason, isReasoned | `LiquidDecision` | Registra objeción razonada |
| `hasConsent(decision)` | `LiquidDecision` | boolean | Cero objeciones razonadas no resueltas |
| `isDecisionExpired(decision, now?)` | `LiquidDecision`, número | boolean | Consentimiento dinámico: fecha de caducidad |
| `reaffirmDecision(decision, reaffirmedBy, newReviewDays?)` | `LiquidDecision`, string, número | `LiquidDecision` | Reafirma decisión antes de expiración |
| `createIAAgent(...)` | id, holonId, name, specialization, dataSources, modelVersion, autonomyLevel? | `IAAgent` | Crea agente de IA federado para un holón |
| `physicalVeto(decision, ecologicalImpact, thermodynamicLimit)` | `LiquidDecision`, número, número | `{vetoed, reason?}` | Veto físico: límites biofísicos tienen veto |
| `diagnoseHolon(holon)` | `LiquidHolon` | `HolonDiagnosis` | Diagnóstico de autonomía, integración, liquidez del holón |
| `cargoToLiquidRole(cargoName, cargoDomain, holonId)` | string, string, string | `LiquidRole` | Transición de cargo permanente a rol líquido |

---

## 7. KPIs (métricas de éxito)

| KPI | Meta | Fuente de medición |
|---|---|---|
| `tsc --noEmit` errores nuevos | 0 | Terminal |
| Autonomía media de holones | ≥ 0.7 | `diagnoseHolon` |
| Integración media de holones | ≥ 0.6 | `diagnoseHolon` |
| Liquidez de ciclos de vida | 100% de holones con `reviewAt` definido | `createLiquidHolon` |
| Decisiones con veto físico aplicado | 100% cuando `ecologicalImpact > thermodynamicLimit` | `physicalVeto` |
| Agentes IA con pesos publicados | 100% `weightsPublished = true` | `createIAAgent` |
| Roles con fecha de revisión | 100% `reviewAt` definido | `createLiquidRole` |

---

## 8. Vasos comunicantes con corpus existente

| Nodo existente | Relación | Dirección |
|---|---|---|
| `cvnt.ts` | Valor dual (ZNU/USD) ↔ Gobernanza líquida EBR (sin dinero) | Bidireccional |
| `caas.ts` | Economía de asociación ↔ Holones metabólicos EBR | Bidireccional |
| `znu.ts` | Gobernanza 1a1v ↔ Círculos líquidos + consentimiento dinámico | Bidireccional |
| `boundaries.ts` | Límites del nodo ↔ Dominio del holón | Bidireccional |
| `regen-tribe-restore-x402-destroysaas.ts` | Infraestructura de pago ↔ EBR elimina dinero (solo lógica pura) | Unidireccional (solo lógica pura) |
| `regen-tribe-corpus-integral.ts` | Taxonomía 10-Tier ↔ Holones metabólicos (6 funciones) | Isomórfico |
| `regen-tribe-analisis-avanzado.ts` | Análisis SaaS Apocalypse ↔ Tecnoautoritarismo IA centralizada | Contextual |
| `regen-tribe-sovereign-systems.ts` | Jardín forestal / Sovereignty Hub ↔ Holocracia líquida + EBR | Bidireccional |
| `regen-tribe-percon-flow-potentialism.ts` | Vecindarios regenerativos ↔ Holones líquidos + EBR | Bidireccional |

---

## 9. Secuencia de despliegue (meses 1–6)

| Mes | Acción | Entregable |
|---|---|---|
| 1 | Definir holones líquidos por tipo (estructural, proyecto, espontáneo) y función metabólica EBR | `LiquidHolon[]` configurados |
| 2 | Implementar roles líquidos y dobles enlaces líquidos (rotación, multi-enlace, enlace digital) | `LiquidRole[]` + `LiquidLink[]` operativos |
| 3 | Implementar consentimiento dinámico con fecha de caducidad y reafirmación | `LiquidDecision` + `physicalVeto()` |
| 4 | Configurar gobernanza líquida (EBR, sociocracia3, IA de código abierto, transparencia radical) | `LiquidGovernanceConfig` activa |
| 5 | Desplegar federación de agentes IA por holón (holones cognitivos líquidos) | `IAAgent[]` con pesos publicados |
| 6 | Integrar con cvnt.ts, caas.ts, znu.ts, boundaries.ts y regen-tribe-* existentes | Vasos comunicantes verificados |

---

## 10. Derechos de autor y licencias

Este documento y el código TypeScript asociado están bajo **CC0 1.0** (Sistema Alráico): dominio público, sin restricciones.

Los documentos fuente conservan sus licencias originales:
- Escorihuela "Ulises", J. L. (2016): "La Organización Holocrática", El Camino del Elder — derechos del autor
- EBR Hub – Dario Norberto Ruiz (2026): "La Organización Holocrática Líquida y Sistémica" — derechos del autor
- Referencias citadas: Bertalanffy (1968), Smuts (1926), Koestler (1967), Robertson (2006/2007), Bauman (2000), Endenburg (1998), Priest/David/Bockelbrink (2016), Leafe (2013), Fresco (2014), Siegel (2012), Varela/Thompson/Rosch (1991), Wilber (2005), Kay et al. (1999), Laloux (2014), Arrow/McGrath/Berdahl (2000), Buck/Villines (2007), Clark/Chalmers (1998), Stallman, Raymond (1999), Bostrom (2014), Zuboff (2019)

Esta asimilación es **síntesis conceptual y arquitectónica**, no reproducción literal. Se respetan los derechos de autor de cada fuente.
