# OpenSpec — Regenerative Neighborhoods + PerCon Flow / Potentialism

**Especificación:** alrac-tq-regen-tribe-percon-flow-potentialism  
**Versión:** 1.0.0  
**Fuentes:** Regenerative Neighborhood Framework Report; Need to build self-sufficient Christian Communities (Thomas Poetter); PerCon Flow / Capitalism 6.0 / Potentialism (Thomas Poetter, 3 PDFs).  
**Licencia:** CC0 1.0 (Sistema Alráico) — dominio público.  
**Método:** Síntesis conceptual, no reproducción literal. Respeto a derechos de autor y licencias de los documentos fuente.

---

## 1. Contexto y alcance

Este OpenSpec define el modelo integrado de **vecindarios regenerativos** (RNF) con el modelo socioeconómico **PerCon Flow / Potentialism (Capitalism 6.0)** de Thomas Poetter, y el marco de **comunidades autosuficientes** basado en valores.

Objetivo: proporcionar una especificación abierta y isomórfica para diseñar, implementar y diagnosticar vecindarios regenerativos con una economía post-capitalista basada en el valor neto de beneficio (NBV), UBI, ausencia de intereses y gobernanza distribuida (Holacracia/Sociocracia/DAOs/DHOs).

---

## 2. Triple perspectiva

| Perspectiva | Enfoque | Entidades clave |
|---|---|---|
| **Ecológica** | Regeneración de sistemas vivos en el vecindario | Uso del suelo, energía, agua, residuos, biodiversidad, alimentación, construcción |
| **Técnica/Arquitectónica** | Infraestructura física y digital del vecindario | Hardware, software, nodos, capas, métricas, diagnósticos |
| **Económica/Gobernanza** | Modelo socioeconómico alternativo | Potentialism, NBV, UBI, sin intereses, sin especulación, DAOs/DHOs, Holacracia/Sociocracia |

---

## 3. Mapeo isomórfico (9 conceptos)

| Concepto fuente | Concepto destino | Relación | Nivel de confianza |
|---|---|---|---|
| RNF Categoría Ecology | `NeighborhoodCategory.Ecology` | 1:1 directo | Alta |
| RNF Categoría Hardware | `NeighborhoodCategory.Hardware` | 1:1 directo | Alta |
| RNF Categoría Human Systems | `NeighborhoodCategory.HumanSystems` | 1:1 directo | Alta |
| RNF Categoría Software | `NeighborhoodCategory.Software` | 1:1 directo | Alta |
| RNF Categoría Economy | `NeighborhoodCategory.Economy` | 1:1 directo | Alta |
| Potentialism UBI | `PotentialismConfig.ubiAmount` | 1:1 directo | Alta |
| Potentialism sin intereses | `PotentialismConfig.interestRate = 0` | 1:1 directo | Alta |
| PerCon Flow NBV | `calculateNBV()` | 1:1 funcional | Alta |
| Holacracia/Sociocracia | `CommunityCell.governance` | 1:1 directo | Alta |
| Comunidades autosuficientes | `CommunityCell.selfSufficiencyRatio` | 1:1 funcional | Alta |
| $LAND token (comunidad) | `CommunityCell.currency` | Analogía funcional | Media |
| Sparks of God Village | `CommunityCell.type = "village"` | Analogía estructural | Media |

---

## 4. Límites duros

1. **No código de terceros copiado:** todo el TypeScript es reimplementación pura de lógica conceptual. Ningún asset, contrato o implementación de los documentos fuente se copia literalmente.
2. **Cero dependencias npm nuevas:** solo TypeScript nativo + `fetch` (Node 18+).
3. **`tsc --noEmit`:** 0 errores nuevos en `regen-tribe-percon-flow-potentialism.ts`. Errores preexistentes en `brand-typography.ts`/`brand-voice.ts` no se tocan.
4. **No tocar código ajeno:** `store.ts`, `store.ts.bak`, `vite.config.ts`, `fix-html.js`, `poh.ts` pre-existente de Esparza, `decay-tokens.ts` aparte.
5. **No commitear cambios pre-existentes ajenos.**
6. **Derechos de autor:** los documentos fuente conservan sus licencias originales; este OpenSpec y el código asociado están bajo CC0 1.0 (Sistema Alráico).

---

## 5. Tipos de dominio (especificados en TypeScript)

```ts
export type NeighborhoodCategory = "Ecology" | "Hardware" | "HumanSystems" | "Software" | "Economy";

export interface NeighborhoodNode {
  id: string;
  name: string;
  category: NeighborhoodCategory;
  location?: string;
  active: boolean;
  layers: string[];
  metrics: Record<string, number>;
}

export type RtrnTier = "survival" | "basic" | "comfort" | "abundance" | "sovereign";

export interface NBVResult {
  entityId: string;
  netBenefitValue: number;
  ecologicalScore: number;
  socialScore: number;
  temporalScore: number;
  relationalScore: number;
  timestamp: number;
}

export type EconomicModel = "capitalism5" | "potentialism6" | "postmonetary";

export interface PotentialismConfig {
  ubiAmount: number;
  interestRate: number;
  speculationAllowed: boolean;
  aiManaged: boolean;
  currency: string;
  rewardFunction: string;
}

export interface CommunityCell {
  id: string;
  name: string;
  type: "neighborhood" | "village" | "tribe" | "daos";
  population: number;
  economicModel: EconomicModel;
  selfSufficiencyRatio: number; // 0-1
  governance: "holacracy" | "sociocracy" | "dao" | "dho";
}

export interface NeighborhoodDiagnosis {
  nodeId: string;
  categoryScores: Record<NeighborhoodCategory, number>;
  overallScore: number;
  priorityAreas: NeighborhoodCategory[];
  recommendations: string[];
}
```

---

## 6. Funciones de dominio (especificadas)

| Función | Entrada | Salida | Descripción |
|---|---|---|---|
| `defaultPotentialismConfig()` | — | `PotentialismConfig` | Config por defecto: UBI 1000, interés 0, sin especulación, IA gestionada, moneda POT, recompensa NBV |
| `calculateNBV(...)` | entityId, 4 puntajes, pesos | `NBVResult` | Calcula Net Benefit Value ponderado |
| `rtrnTierForIncome(income)` | número | `RtrnTier` | Clasifica ingreso en 5 niveles (survival→sovereign) |
| `diagnoseNeighborhood(node)` | `NeighborhoodNode` | `NeighborhoodDiagnosis` | Diagnóstico por categoría con áreas prioritarias |
| `selfSufficiencyPath(current, target, monthly)` | ratios | `{months, ratios[]}` | Camino a autosuficiencia con mejora mensual |
| `potentialismTransitionSteps(from, to)` | modelos | `string[]` | Pasos de transición capitalism5 → potentialism6 |

---

## 7. KPIs (métricas de éxito)

| KPI | Meta | Fuente de medición |
|---|---|---|
| `tsc --noEmit` errores nuevos | 0 | Terminal |
| Score general de vecindario | ≥ 0.7 | `diagnoseNeighborhood` |
| Ratio de autosuficiencia | ≥ 0.8 (mes 12) | `selfSufficiencyPath` |
| NBV por entidad | > 0 | `calculateNBV` |
| Nodos activos por categoría | ≥ 5 por categoría | Registro de nodos |
| Transición económica validada | 6 pasos implementados | `potentialismTransitionSteps` |

---

## 8. Vasos comunicantes con corpus existente

| Nodo existente | Relación | Dirección |
|---|---|---|
| `cvnt.ts` | Valor dual (ZNU/USD) ↔ Potentialism UBI | Bidireccional |
| `caas.ts` | Economía de asociación ↔ Comunidad autosuficiente | Bidireccional |
| `znu.ts` | Gobernanza 1a1v ↔ Holacracia/Sociocracia | Bidireccional |
| `boundaries.ts` | Límites del nodo ↔ Fronteras del vecindario | Bidireccional |
| `regen-tribe-restore-x402-destroysaas.ts` | Infraestructura de pago ↔ Moneda POT | Unidireccional (solo lógica pura) |
| `regen-tribe-corpus-integral.ts` | Taxonomía 10-Tier ↔ RTRN 5 niveles | Isomórfico |
| `regen-tribe-analisis-avanzado.ts` | Análisis SaaS Apocalypse ↔ Post-capitalismo | Contextual |
| `regen-tribe-sovereign-systems.ts` | Jardín forestal / Sovereignty Hub ↔ Vecindario regenerativo | Bidireccional |

---

## 9. Secuencia de despliegue (meses 1–6)

| Mes | Acción | Entregable |
|---|---|---|
| 1 | Definir nodos de vecindario por categoría (Ecology, Hardware, Human Systems, Software, Economy) | `NeighborhoodNode[]` configurados |
| 2 | Implementar diagnóstico y NBV por nodo | `diagnoseNeighborhood()` + `calculateNBV()` operativos |
| 3 | Configurar Potentialism (UBI, sin interés, sin especulación) | `PotentialismConfig` activa |
| 4 | Validar transición capitalism5 → potentialism6 | `potentialismTransitionSteps()` ejecutado |
| 5 | Trazar camino de autosuficiencia (meta 0.8 en 12 meses) | `selfSufficiencyPath()` con ratios |
| 6 | Integración con cvnt.ts, caas.ts, znu.ts, boundaries.ts | Vasos comunicantes verificados |

---

## 10. Derechos de autor y licencias

Este documento y el código TypeScript asociado están bajo **CC0 1.0** (Sistema Alráico): dominio público, sin restricciones.

Los documentos fuente conservan sus licencias originales:
- Regenerative Neighborhood Framework Report — derechos de sus autores
- Need to build self-sufficient Christian Communities (Thomas Poetter) — derechos de Thomas Poetter
- PerCon Flow / Capitalism 6.0 / Potentialism (Thomas Poetter, 3 PDFs) — derechos de Thomas Poetter (licencia Creative Commons BY indicada en el documento)

Esta asimilación es **síntesis conceptual y arquitectónica**, no reproducción literal. Se respetan los derechos de autor de cada fuente.
