# OpenSpec — destroysaas.ai: Collective Software (CS) model + Cell model

**Especificación:** alrac-tq-regen-tribe-destroysaas-cell-model  
**Versión:** 1.0.0  
**Fuente:** https://github.com/ahoward/destroysaas (README.md, docs/philosophy.md, docs/business-model.md, docs/product-vision.md, specs/one-ring-coop.md, COSM License v1.0 draft)  
**Autor:** ara.t.howard + Claude (co-autorado)  
**Ruta origen:** `C:\Users\Isaacko0\Downloads\documentos HSCSG\` (web)  
**Fecha de copia:** 2026-05-29  
**Licencia:** CC0 1.0 (Sistema Alráico) — dominio público.  
**Método:** Síntesis conceptual y arquitectónica, NO reproducción literal de código fuente.  
**Nota de derechos de autor:** el código fuente del repo está bajo COSM License v1.0 draft (copyleft + requisito de gobernanza cooperativa) y AGPL/MIT. Esta asimilación solo reimplementa lógica pura en TypeScript puro; no copia código, assets ni licencias de terceros.

---

## 1. Contexto y alcance

Este OpenSpec define el modelo de **Célula (Cell)** y el modelo **Collective Software (CS)** de destroysaas.ai, integrado con el ecosistema ALRAC/Zeitnus/HSCSG.

Objetivo: proporcionar una especificación abierta e isomórfica para que pymes dejen de alquilar software y empiecen a poseerlo, mediante células —micro-saas cooperativas— legalmente respaldadas (Wyoming LCA + DAO) que financian, poseen y mantienen software compartido.

---

## 2. Triple perspectiva

| Perspectiva | Enfoque | Entidades clave |
|---|---|---|
| **Filosófica/Económica** | Por qué el SaaS está muerto; el verdadero costo del software es mantenimiento (80% TCO), no la build inicial | Philosophie.md, business-model.md |
| **Legal/Organizativa** | Estructura de célula: LCA + DAO + treasury + inventor equity (Wyoming LCA) | business-model.md, one-ring-coop.md, COSM License |
| **Técnica/Plataforma** | Portal: Board (ranking por dólares comprometidos), Pledge (escrow), Marketplace (células certificadas) | product-vision.md, README.md |

---

## 3. Mapeo isomórfico (10 conceptos)

| Concepto fuente | Concepto destino | Relación | Nivel de confianza |
|---|---|---|---|
| Cell (micro-saas cooperativa) | `Cell` | 1:1 directo | Alta |
| LCA (Limited Cooperative Association) | `Cell.lcaId` + `ipOwner: "lca"` | 1:1 directo | Alta |
| DAO (gobernanza operativa) | `Cell.daoId` + `GovernancePhase` | 1:1 directo | Alta |
| Founder / Member / Developer Coop | `CellRole` | 1:1 directo | Alta |
| Inventor equity (fórmula Wyoming LCA) | `InventorEquityConfig` + `calculateInventorEquity()` | 1:1 funcional | Alta |
| Pledge mensual (escrow) | `Pledge` + `TreasuryState.escrow` | 1:1 directo | Alta |
| Board (ranking por committed monthly dollars) | `SoftwareConcept.committedMonthlyDollars` | 1:1 directo | Alta |
| Cell lifecycle (idea→pledging→triggered→building→operating→dissolved) | `CellLifecyclePhase` | 1:1 directo | Alta |
| SLA (uptime, bug resolution) | `SlaMetrics` | 1:1 directo | Alta |
| IP belongs to LCA (no devs, no platform, no VC) | `Cell.ipOwner = "lca"` | 1:1 directo | Alta |
| COSM License (copyleft + gobernanza coop) | `LicenseType.agpl` (solo lógica, no texto de licencia) | Analogía funcional | Media |
| One-ring cooperative model | `Cell` con una sola LCA, dos clases de miembros, voto igualitario | Analogía estructural | Media |

---

## 4. Límites duros

1. **No código de terceros copiado:** todo el TypeScript es reimplementación pura de lógica conceptual. Ningún asset, contrato o implementación del repo destroysaas se copia literalmente (incluido COSM License, AGPL, MIT, Next.js/Supabase code).
2. **Cero dependencias npm nuevas:** solo TypeScript nativo + `fetch` (Node 18+).
3. **`tsc --noEmit`:** 0 errores nuevos en `regen-tribe-destroysaas-cell-model.ts`. Errores preexistentes en `brand-typography.ts`/`brand-voice.ts` no se tocan.
4. **No tocar código ajeno:** `store.ts`, `store.ts.bak`, `vite.config.ts`, `fix-html.js`, `poh.ts` pre-existente de Esparza, `decay-tokens.ts` aparte.
5. **No commitear cambios pre-existentes ajenos.**
6. **Derechos de autor:** los documentos fuente conservan sus licencias originales; este OpenSpec y el código asociado están bajo CC0 1.0 (Sistema Alráico).

---

## 5. Tipos de dominio (especificados en TypeScript)

```ts
export type CellLifecyclePhase =
  | "idea" | "pledging" | "triggered" | "building" | "operating" | "dissolved";

export type CellMemberClass = "class_a" | "class_b";
export type GovernancePhase = "genesis" | "maintenance";
export type CellRole = "founder" | "member" | "developer_coop" | "governance";
export type LicenseType = "agpl" | "mit";
export type TreasuryState = "escrow" | "active" | "severed";

export interface CellMember {
  id: string;
  businessId: string;
  businessName: string;
  memberClass: CellMemberClass;
  shares: number;
  monthlyFee: number;
  joinedAt: number;
  active: boolean;
  recruitedBy?: string;
}

export interface Pledge {
  id: string;
  conceptId: string;
  businessId: string;
  monthlyAmount: number;
  state: TreasuryState;
  pledgedAt: number;
  convertedToMemberAt?: number;
  refundedAt?: number;
}

export interface SoftwareConcept {
  id: string;
  proposerBusinessId: string;
  proposerBusinessName: string;
  title: string;
  description: string;
  problemStatement: string;
  targetUsers: string[];
  monthlyFeeTarget: number;
  minSponsors: number;
  committedMonthlyDollars: number;
  sponsorCount: number;
  state: CellLifecyclePhase;
  createdAt: number;
  triggeredAt?: number;
  lcaId?: string;
  daoId?: string;
}

export interface Cell {
  id: string;
  conceptId: string;
  lcaId: string;
  daoId: string;
  treasuryId: string;
  founder: CellMember;
  members: CellMember[];
  developerCoopId?: string;
  slaMetrics: SlaMetrics;
  license: LicenseType;
  ipOwner: "lca";
  phase: GovernancePhase;
  lifecycle: CellLifecyclePhase;
  formedAt: number;
  dissolvedAt?: number;
  monthlyTreasury: number;
}

export interface SlaMetrics {
  uptimePercent: number;
  bugResolutionHours: number;
  lastReviewedAt: number;
  compliant: boolean;
}

export interface InventorEquityConfig {
  foundingGrantClassA: number; // 200,000
  coSponsorClassB: number; // 10,000
  recruitmentBonusClassA: number; // +2,000 por recluta (máx 10)
  maxRecruitmentBonuses: number; // 10
  genesisMonths: number; // 18
}

export interface CellDiagnosis {
  cellId: string;
  healthScore: number;
  treasuryRunwayMonths: number;
  slaCompliant: boolean;
  governancePhase: GovernancePhase;
  memberRetentionRisk: "low" | "medium" | "high";
  recommendations: string[];
}
```

---

## 6. Funciones de dominio (especificadas)

| Función | Entrada | Salida | Descripción |
|---|---|---|---|
| `defaultInventorEquityConfig()` | — | `InventorEquityConfig` | Config Wyoming LCA: 200k clase A founding, 10k clase B por co-patrocinador, +2k clase A por recluta (máx 10), 18 meses génesis |
| `createSoftwareConcept(...)` | datos del concepto | `SoftwareConcept` | Crea concepto en el Board (estado "idea") |
| `recordPledge(concept, pledgeId, businessId, monthlyAmount)` | concepto + pledge | `{concept, pledge}` | Registra pledge en escrow; actualiza committedMonthlyDollars; activa "triggered" si alcanza umbral |
| `isCellTriggered(concept)` | `SoftwareConcept` | boolean | Umbral: committedMonthlyDollars ≥ monthlyFeeTarget × minSponsors |
| `createCell(...)` | ids + founder + license | `Cell` | Crea célula tras activación (LCA, DAO, tesoro) |
| `addCellMember(cell, member, equityConfig)` | célula + miembro + config | `Cell` | Añade miembro clase B; pasa a "maintenance" después de 18 meses |
| `calculateInventorEquity(config, directRecruits)` | config + reclutas | `{classA, classB, totalShares}` | Equity del inventor (fórmula Wyoming LCA) |
| `diagnoseCell(cell)` | `Cell` | `CellDiagnosis` | Diagnóstico de salud de la célula |

---

## 7. KPIs (métricas de éxito)

| KPI | Meta | Fuente de medición |
|---|---|---|
| `tsc --noEmit` errores nuevos | 0 | Terminal |
| Células activas | ≥ 5 (mes 6) | `Cell[]` |
| Umbral de activación alcanzado | 100% de células "triggered" → LCA formada | `isCellTriggered()` |
| IP siempre propiedad de la LCA | 100% `ipOwner === "lca"` | `createCell()` |
| SLA cumplido | ≥ 99% uptime, bugs resueltos < 24h | `SlaMetrics.compliant` |
| Retención de miembros | ≥ 8 miembros por célula (riesgo bajo) | `diagnoseCell()` |
| Inventor equity calculado | Fórmula Wyoming LCA aplicada | `calculateInventorEquity()` |

---

## 8. Vasos comunicantes con corpus existente

| Nodo existente | Relación | Dirección |
|---|---|---|
| `cvnt.ts` | Valor dual (ZNU/USD) ↔ tesoro mensual de célula | Bidireccional |
| `caas.ts` | Economía de asociación ↔ célula cooperativa | Bidireccional |
| `znu.ts` | Gobernanza 1a1v (post-génesis) ↔ DAO de célula | Bidireccional |
| `boundaries.ts` | Límites del nodo ↔ dominio de la célula | Bidireccional |
| `regen-tribe-restore-x402-destroysaas.ts` | Infraestructura de pago x402 ↔ pledge/treasury de célula | Unidireccional (solo lógica pura) |
| `regen-tribe-corpus-integral.ts` | Taxonomía 10-Tier ↔ niveles de célula | Isomórfico |
| `regen-tribe-analisis-avanzado.ts` | Análisis SaaS Apocalypse ↔ filosofía "saas is dead" | Contextual |
| `regen-tribe-sovereign-systems.ts` | Jardín forestal / Sovereignty Hub ↔ célula como soberanía tecnológica | Bidireccional |
| `regen-tribe-percon-flow-potentialism.ts` | Vecindarios regenerativos ↔ células de software comunitario | Bidireccional |
| `regen-tribe-holocracia-liquida.ts` | Holones líquidos ↔ células + LCA/DAO | Bidireccional |

---

## 9. Secuencia de despliegue (meses 1–6)

| Mes | Acción | Entregable |
|---|---|---|
| 1 | Definir conceptos de software en el Board con umbrales de patrocinio | `SoftwareConcept[]` |
| 2 | Implementar sistema de pledges en escrow y activación de célula | `recordPledge()` + `isCellTriggered()` |
| 3 | Crear LCA + DAO + tesoro tras activación; asignar IP a la LCA | `createCell()` |
| 4 | Aplicar fórmula de inventor equity (Wyoming LCA) y votación ponderada → 1a1v | `calculateInventorEquity()` + `addCellMember()` |
| 5 | Seleccionar coop de desarrollo certificada bajo SLA; iniciar build | `SlaMetrics` + `developerCoopId` |
| 6 | Operar célula autogobernada; integrar con cvnt.ts, caas.ts, znu.ts, boundaries.ts | `diagnoseCell()` + vasos comunicantes verificados |

---

## 10. Derechos de autor y licencias

Este documento y el código TypeScript asociado están bajo **CC0 1.0** (Sistema Alráico): dominio público, sin restricciones.

Los documentos fuente conservan sus licencias originales:
- destroysaas.ai (ahoward / ara.t.howard): README.md, docs/philosophy.md, docs/business-model.md, docs/product-vision.md — derechos del autor
- COSM License v1.0 draft — derechos del autor (no copiado; solo lógica pura reimplementada)
- Código fuente del repo: AGPL/MIT/COSM — no copiado

Esta asimilación es **síntesis conceptual y arquitectónica**, no reproducción literal. Se respetan los derechos de autor de cada fuente.
