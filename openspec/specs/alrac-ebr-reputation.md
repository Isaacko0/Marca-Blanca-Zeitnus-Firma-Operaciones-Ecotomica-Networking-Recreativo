---
spec: alrac-ebr-reputation
version: 1.0.0
layer: 2
credoSet: C_EBR_Reputation
harmony: 0.79
kappa: 0.60
transducesFrom:
  - source: "EBR Teoría Completa — Economía del Don / Crédito Social Positivo (Cap 2.10, 4.10)"
    functor: "F_EBR_Reputation"
  - source: "HSCSG v15 OS — AUT vectors + CDS score + verified work (RAO) + revenue split Amid"
    functor: "F_HSCSG_Reputation"
  - source: "Integral Collective — CDS→OAD→COS→ITC→FRS loop (reputation ≈ ITC)"
    functor: "F_Integral_Reputation"
  - source: "Sensorica OVN — Value Equation (contributions → revenue share)"
    functor: "F_Sensorica_Reputation"
transducesTo:
  - target: "capa-2-interoperabilidad/isaac/reputation.ts"
    functor: "F_Reputation_AUT_CDS"
  - target: "capa-2-interoperabilidad/isaac/verified-work.ts"
    functor: "F_Reputation_VerifiedWork"
  - target: "capa-4-gobernanza-transversal/revenue-split.ts (Amid equation)"
    functor: "F_Reputation_Revenue"
  - target: "capa-0-epistemica/amid/aut-vectors.ts"
    functor: "F_Reputation_AUT"
  - target: "openspec/specs/alrac-ebr-access.md (weights)"
    functor: "F_Reputation_Access"
  - target: "openspec/specs/alrac-ebr-allocation.md (weights)"
    functor: "F_Reputation_Allocation"
verification:
  mental: "typescript types compile + AUT vectors + CDS score + verified work (RAO) + Amid equation"
  simulation: "fast-check: contribution → reputation → AUT/CDS → revenue split (1000+ agent scenarios)"
  laboratory: "deploy Samay: permaculture contributions → reputation score → ZNU flow + AUT/CDS tracked"
antiRules:
  - "FCP: no 'reputation score' único — AUT vectors (multidimensional) + CDS (decision power)"
  - "TAD: no delayed reputation update — γ-CARMIS tick 1000ms actualiza AUT/CDS"
  - "HD: no copiar 'social credit' chino — esto es AUT×CDS soberano (Ley II), no control estatal"
  - "L5: no PI violation — reputation engine DECLARA incapacidadDeclarada[] (subjetividad valor)"
  - "L14: no 'reputation system' como identidad — resolver sovereignty, no naming"
---

# ALRAC-EBR-Reputation: Crédito Social Positivo = AUT Vectors + CDS Score

## Propósito
Implementar la **Economía del Don / Crédito Social Positivo** de la EBR como **soberanía material mensurable**: AUT vectors (autonomía por dominio) + CDS score (poder de decisión) + Verified Work (RAO) → **Revenue Split Amid (αʰ-weighted)**. No es "crédito social" de control, es **Ley II: ganarse vida soberanizando (AUT×CDS)**.

## 𝕮 Reputation / Soberanía (CredoSet)
```typescript
interface ReputationCredoSet {
  id: "C_EBR_Reputation";
  observer: "Nodo Samay + HSCSG Core (Isaac/AUT-CDS)";
  domain: "Soberanía material verificable (Capa 2 - Interoperabilidad/Isaac)";
  elements: [
    "AUTVectors: autonomía por dominio crítico (agua, energía, comida, hábitat, salud, gobernanza, comunicación, finanzas)",
    "CDSScore: poder de decisión vinculante (0-1) = realDecisions × valueFlows",
    "VerifiedWork: contribuciones con RAO (provenance, emitter, permissions, state, revocation)",
    "HarmonyWeighted: αʰ per contribución → revenue split Amid equation",
    "ContributionVectors: qué, cuánto, para quién, con qué κ, con qué γ",
    "SovereigntyThreshold: AUT > 0.7 ∧ CDS > 0.7 = nodo soberano (federable)",
    "AntiHoarding: concentration > 5% ZNU pool → MJ Gate (Ley I anti-acaparamiento)"
  ];
  harmony: 0.79;
  kappa: 0.60;
  incapacidadDeclarada: [
    "Valor de contribución subjetivo — proxy via TQ/ZNU + αʰ (armonía sistémica)",
    "CDS power measurement: decisiones vinculantes difíciles de cuantificar",
    "Cross-node reputation portability: eventual consistency, no strong",
    "Gaming resistance: sybil attacks via RAO provenance + triaxial verification",
    "Equity vs merit tension: allocation weights vs revenue split weights"
  ];
  relations: [
    { to: "C_EBR_Access", type: "weights", strength: 0.8 },
    { to: "C_EBR_Allocation", type: "weights", strength: 0.8 },
    { to: "C_AUT_CDS_Registry", type: "implements", strength: 1.0 },
    { to: "C_Revenue_Split", type: "feeds", strength: 0.95 },
    { to: "C_RAO", type: "verifies", strength: 0.9 }
  ];
}
```

## AUT Vectors (Autonomía Multidimensional)

```typescript
// capa-2-interoperabilidad/isaac/aut-vectors.ts
interface AutonomyVector {
  domain: AutonomyDomain;
  score: number;                // 0-1 (1 = soberanía total en este dominio)
  basis: AutonomyBasis;         // qué sustenta la autonomía
  lastUpdated: string;          // ISO timestamp
  verified: boolean;            // Triaxial verified
}

type AutonomyDomain = 
  | 'water'       // acceso/gestión agua
  | 'energy'      // generación/gestión energía
  | 'food'        // producción/acceso comida
  | 'habitat'     // vivienda/infraestructura
  | 'health'      // salud/bienestar
  | 'governance'  // participación decisión
  | 'communication' // conectividad/datos
  | 'finance';    // recursos monetarios/postmonetarios

interface AutonomyBasis {
  localProduction: number;      // 0-1 (producción local / consumo)
  localStorage: number;         // 0-1 (almacenamiento local / necesidades)
  localKnowledge: number;       // 0-1 (conocimiento local / necesidades)
  localGovernance: number;      // 0-1 (decisión local / decisiones totales)
  externalDependency: number;   // 0-1 (dependencia externa) — INVERSO
  // score = (localProduction + localStorage + localKnowledge + localGovernance) / 4 * (1 - externalDependency)
}

// AUT Score Agregado (por nodo)
interface NodeAUT {
  nodeId: string;
  vectors: AutonomyVector[];    // 8 dominios
  aggregateScore: number;       // media ponderada (pesos por criticidad)
  criticalDomains: AutonomyDomain[]; // dominios con score < 0.5
  lastCalculated: string;
  trend: 'improving' | 'stable' | 'declining';
}

// Pesos por criticidad (configurable por nodo)
const AUT_DOMAIN_WEIGHTS: Record<AutonomyDomain, number> = {
  water: 0.20,      // Crítico: vida
  energy: 0.15,     // Crítico: base material
  food: 0.20,       // Crítico: vida
  habitat: 0.10,    // Importante
  health: 0.10,     // Importante
  governance: 0.10, // Soberanía decisión
  communication: 0.05, // Habilitador
  finance: 0.10     // Postmonetario: ZNU/TQ
};
```

## CDS Score (Poder de Decisión)

```typescript
// capa-2-interoperabilidad/isaac/cds.ts
interface CDSScore {
  nodeId: string;
  score: number;                // 0-1
  components: {
    realDecisions: number;      // count decisiones vinculantes tomadas (weight 0.5)
    valueFlows: number;         // count flujos valor verificados RAO (weight 0.3)
    governanceParticipation: number; // participation rate en liquid-holocracy (weight 0.2)
  };
  lastUpdated: string;
  verified: boolean;            // Triaxial verified
}

// Cálculo CDS (desde Coach.tsx adaptado)
export function computeCDS(nodeId: string, state: AppState): CDSScore {
  const node = state.nodes.get(nodeId);
  if (!node) return { nodeId, score: 0, components: { realDecisions: 0, valueFlows: 0, governanceParticipation: 0 }, lastUpdated: new Date().toISOString(), verified: false };
  
  const realDecisions = node.governance?.bindingDecisions?.length ?? 0;
  const valueFlows = node.valueFlows?.events?.filter(e => e.raoVerified).length ?? 0;
  const govParticipation = node.governance?.participationRate ?? 0;
  
  // Normalizar (heurística Coach.tsx)
  const decisionScore = Math.min(1, realDecisions / 10);      // 10 decisiones = 1.0
  const flowScore = Math.min(1, valueFlows / 50);             // 50 flujos = 1.0
  const participationScore = govParticipation;                // ya 0-1
  
  const score = decisionScore * 0.5 + flowScore * 0.3 + participationScore * 0.2;
  
  return {
    nodeId,
    score,
    components: { realDecisions, valueFlows, governanceParticipation },
    lastUpdated: new Date().toISOString(),
    verified: true // si triaxial passed
  };
}
```

## Verified Work (RAO-Backed Contributions)

```typescript
// capa-2-interoperabilidad/isaac/verified-work.ts
interface VerifiedWork {
  workId: string;
  contributorNodeId: string;
  contributionType: ContributionType;
  raoProof: RAOProof;           // RAO que verifica la contribución
  tqValue: number;              // TQ equivalent (kWh)
  znuValue: number;             // ZNU equivalent (postmonetario)
  harmonyContribution: number;  // αʰ aportado al sistema (0-1)
  planetaryImpact: PlanetaryImpact; // κ impact (negativo = regeneración)
  timestamp: string;
  verified: boolean;            // Triaxial verified
}

type ContributionType = 
  | 'resource_regeneration'     // regeneración agua/suelo/biodiversidad
  | 'energy_production'         // energía renovable generada
  | 'food_production'           // comida producida
  | 'infrastructure_build'      // infraestructura construida
  | 'knowledge_share'           // conocimiento compartido
  | 'governance_participation'  // participación decisión vinculante
  | 'care_work'                 // trabajo de cuidado
  | 'tool_fabrication'          // herramientas fabricadas
  | 'waste_absorption'          // residuos absorbidos/transformados
  | 'cross_node_support';       // apoyo a otro nodo

interface RAOProof {
  raoId: string;                // RAO que verifica el trabajo
  provenanceHash: string;       // hash de cadena provenance
  emitterSignature: string;     // firma del emisor (liquid-holocracy circle)
  permissionsUsed: string[];    // permissions ejercitadas
  stateAtTime: 'active' | 'completed';
}

interface PlanetaryImpact {
  boundaryAffected: string;     // ej: 'climate_change', 'biosphere_integrity'
  impactDirection: 'positive' | 'negative' | 'neutral';
  magnitudeTQ: number;          // TQ impact (regeneración = negative TQ cost)
}
```

## Harmony-Weighted Revenue Split (Ecuación Amid)

```typescript
// capa-4-gobernanza-transversal/revenue-split.ts (extendido para EBR)
interface ReputationRevenueSplit {
  period: string;               // período contable (ej: "2026-Q1")
  totalPool: { znu: number; usdc: number; caas: number; tq: number };
  distributions: NodeDistribution[];
  amidEquation: AmidEquation;
}

interface NodeDistribution {
  nodeId: string;
  autScore: number;             // NodeAUT.aggregateScore
  cdsScore: number;             // CDSScore.score
  harmonyWeight: number;        // αʰ_node / Σ αʰ_total
  contributionValue: number;    // Σ VerifiedWork.tqValue + znuValue
  allocated: { znu: number; usdc: number; caas: number; tq: number };
}

// Ecuación Amid (ponderada por armonía)
export function calculateAmidSplit(
  nodes: Map<string, { aut: NodeAUT; cds: CDSScore; contributions: VerifiedWork[] }>,
  totalPool: { znu: number; usdc: number; caas: number; tq: number },
  nodeMode: 'postmonetario' | 'conectado'
): NodeDistribution[] {
  
  // 1. Calcular αʰ per nodo (armonía sistémica)
  const nodeHarmonies = new Map<string, number>();
  for (const [nodeId, data] of nodes) {
    const aut = data.aut.aggregateScore;
    const cds = data.cds.score;
    const contributionValue = data.contributions.reduce((sum, w) => sum + w.tqValue, 0);
    
    // αʰ = Ω · s  (Ω = coherencia interna, s = sincronía externa)
    // Proxy: αʰ = (aut × 0.4 + cds × 0.3 + contributionValue_normalized × 0.3)
    const maxContribution = Math.max(...Array.from(nodes.values()).map(d => 
      d.contributions.reduce((sum, w) => sum + w.tqValue, 0)
    ));
    const contribNorm = maxContribution > 0 ? contributionValue / maxContribution : 0;
    
    const alphaH = aut * 0.4 + cds * 0.3 + contribNorm * 0.3;
    nodeHarmonies.set(nodeId, alphaH);
  }
  
  // 2. Pesos normalizados
  const totalHarmony = Array.from(nodeHarmonies.values()).reduce((a, b) => a + b, 0);
  const weights = new Map<string, number>();
  for (const [nodeId, alphaH] of nodeHarmonies) {
    weights.set(nodeId, totalHarmony > 0 ? alphaH / totalHarmony : 1 / nodes.size);
  }
  
  // 3. Distribuir pool
  const distributions: NodeDistribution[] = [];
  for (const [nodeId, data] of nodes) {
    const weight = weights.get(nodeId) || 0;
    const alphaH = nodeHarmonies.get(nodeId) || 0;
    
    distributions.push({
      nodeId,
      autScore: data.aut.aggregateScore,
      cdsScore: data.cds.score,
      harmonyWeight: weight,
      contributionValue: data.contributions.reduce((sum, w) => sum + w.tqValue, 0),
      allocated: {
        znu: totalPool.znu * weight,
        usdc: nodeMode === 'conectado' ? totalPool.usdc * weight : 0,
        caas: totalPool.caas * weight,
        tq: totalPool.tq * weight
      }
    });
  }
  
  return distributions;
}
```

## Funtor Principal: F_REPUTATION_AUT_CDS

```yaml
functor: "F_REPUTATION_AUT_CDS"
source: "C_EBR_Reputation (AUT Vectors + CDS Score + Verified Work + Amid Split)"
target: "C_AUT_CDS_Registry (Capa 2) + C_Revenue_Split (Capa 4)"
creedoSet: "C_Sovereignty"
structurePreserved:
  - "AUT vectors (8 domains) → sovereignty measurement"
  - "CDS score (decisions + flows + participation) → decision power"
  - "VerifiedWork (RAO-backed) → contribution evidence"
  - "Harmony (αʰ) → Amid revenue split weights"
  - "Anti-hoarding (concentration > 5% ZNU) → MJ Gate"
  - "Cross-node portability → eventual consistency via trustlines"
transform: |
  // NO copia valores — transduce estructura de soberanía
  // 1. MEDIR: AUT vectors cada tick (sensor + governance data)
  // 2. CALCULAR: CDS score cada tick (binding decisions + RAO flows)
  // 3. VERIFICAR: VerifiedWork via RAO provenance (triaxial)
  // 4. PONDERAR: αʰ = f(AUT, CDS, contributions) → Amid weights
  // 5. DISTRIBUIR: Revenue split (ZNU postmonetario + USDC N3 opcional)
  // 6. MONITOREAR: γ-CARMIS → concentration > 5% ZNU → MJ Gate (Ley I)
  // 7. FEDERAR: AUT/CDS portability via F_AUT_CDS trustlines
```

## Integración γ-CARMIS (Anti-Hoarding + Soberanía)

```typescript
// En detectOverloads — reputation triggers
export function detectReputationOverloads(st: AppState): Overload[] {
  const overloads: Overload[] = [];
  const nodes = st.nodes || new Map();
  
  for (const [nodeId, node] of nodes) {
    const aut = node.aut?.aggregateScore || 0;
    const cds = node.cds?.score || 0;
    const znuBalance = node.znuPool?.balance || 0;
    const totalZNU = st.znuPool?.total || 1;
    const concentration = znuBalance / totalZNU;
    
    // Trigger 1: Soberanía baja (AUT < 0.7 o CDS < 0.7)
    if (aut < 0.7 || cds < 0.7) {
      overloads.push({
        module: `sovereignty-low-${nodeId}`,
        kappa: 0.7,
        alphaH: Math.min(aut, cds),
        trigger: 'sovereignty-below-threshold',
        nodeId
      });
    }
    
    // Trigger 2: Acaparamiento ZNU (>5% pool) — Ley I anti-acaparamiento
    if (concentration > 0.05) {
      overloads.push({
        module: `znu-hoarding-${nodeId}`,
        kappa: 0.05,
        alphaH: concentration,
        trigger: 'znu-concentration-exceeded',
        nodeId
      });
    }
    
    // Trigger 3: Contribuciones sin verificar (RAO missing)
    const unverifiedWork = node.contributions?.filter(w => !w.verified).length || 0;
    if (unverifiedWork > 10) {
      overloads.push({
        module: `unverified-work-${nodeId}`,
        kappa: 0.3,
        alphaH: unverifiedWork * 0.05,
        trigger: 'unverified-contributions',
        nodeId
      });
    }
  }
  
  return overloads;
}
```

## Verificación Triaxial (Específica Reputation)

| Eje | Implementación | Criterio Pase |
|-----|----------------|---------------|
| **Mental** | `tsc --noEmit` + reputation.ts + aut-vectors.ts + cds.ts + verified-work.ts + revenue-split.ts | 0 errores, AUT 8 domains, CDS components, RAO proof, Amid equation |
| **Simulación** | `fast-check`: 1000 agent scenarios → contributions → AUT/CDS → Amid split → γ-CARMIS triggers | 100%: split weights = αʰ, concentration trigger at 5%, sovereignty threshold at 0.7 |
| **Laboratorio** | Deploy Samay: permaculture contributions → reputation tracked → ZNU flow + AUT/CDS dashboard | Métricas reales: AUT vectors updated, CDS decisions counted, revenue split executed |

**Comando:** `npm run verify:triaxial -- --module=ebr-reputation`

## KPIs Reputation (No Negociables)

| Métrica | Target | Verificación |
|---------|--------|--------------|
| `aut_aggregate_federated_nodes` | > 0.8 all nodes | AUT registry |
| `cds_score_federated_nodes` | > 0.8 all nodes | CDS registry |
| `amid_split_accuracy` | weights = αʰ ± 0.01 | revenue-split logs |
| `znu_concentration_max` | ≤ 5% per node | γ-CARMIS triggers |
| `verified_work_ratio` | > 90% contributions RAO-verified | RAO logs |
| `cross_node_portability` | AUT/CDS sync < 5s | trustlines logs |
| `triaxial_pass` | 100% (M+S+L) | verify:triaxial logs |

## Vasos Comunicantes

```markdown
[repo:hscsg-ebr-kernel] → [repo:arm-core] (revenue-split, valueDual, trustlines)
[repo:hscsg-ebr-kernel] → [repo:integral] (CDS→OAD→COS→ITC→FRS ≈ AUT/CDS)
[repo:hscsg-ebr-kernel] → [repo:sensorica] (Value Equation ≈ VerifiedWork)
[alraico:loopEngine] → AUT/CDS update cada tick 1000ms
[credo:registro] → C_EBR_Reputation en credoSet.ts
[carmis:trigger|reconfig] → sovereignty-low, znu-hoarding, unverified-work
[triaxial:mental|sim|lab] → verify:triaxial --module=ebr-reputation
[limite:L5] → incapacidadDeclarada[] valor subjetivo contribución
[limite:L14] → naming resuelve sovereignty, no "ReputationSystem"
[functor:F_REPUTATION_AUT_CDS] → Reputation → AUT/CDS Registry
[functor:F_REPUTATION_VERIFIEDWORK] → VerifiedWork → RAO proof
[functor:F_REPUTATION_REVENUE] → Amid Split → Revenue Distribution
[functor:F_REPUTATION_AUT] → AUT Vectors → 8 domains
[functor:F_REPUTATION_ACCESS] → Reputation → Access weights (equityWeight)
[functor:F_REPUTATION_ALLOCATION] → Reputation → Allocation weights (priorityScore)
[functor:F_REPUTATION_AUT_CDS_FED] → Cross-node → F_AUT_CDS trustlines
[capa:2] → Isaac/CaaS/AUT-CDS (Interoperabilidad)
[capa:4] → Gobernanza Transversal (Revenue Split)
[boundary:deny] → concentration>5% ZNU, AUT<0.7, CDS<0.7, unverified>10
[mj:LeyI] → Anti-acaparamiento (concentration gate)
[mj:LeyII] → AUT×CDS = ganarse vida soberanizando
[mj:LeyIII] → Lucidez: triaxial verification obligatoria
[mon:ZNU] → postmonetario split + concentration gate
[mon:TQ] → contributionValue en TQ
[revenue:amid] → αʰ-weighted split
```

## Referencias
- `mapa-mecanica-ebr.md` §3 (Economía del Don / Crédito Social, Cap 2.10, 4.10)
- `remezcla-ebr.md` §3.2 (AUT×CDS = Ley II, Amid equation, anti-hoarding)
- `plan-asimilacion-ebr.md` (PR-2 incluye reputation + allocation + access)
- `openspec/specs/alrac-ebr-access.md` (weights equityWeight)
- `openspec/specs/alrac-ebr-allocation.md` (weights priorityScore)
- `src/core/lib/revenue-split.ts` (Amid equation HSCSG)
- `src/core/lib/credoSet.ts` (AUT/CDS registry)
- `packages/arm-core/src/lib/valueDual.ts` (ZNU/USDC anfibio)
- Integral Collective — CDS→OAD→COS→ITC→FRS loop
- Sensorica OVN — Value Equation (contributions → revenue share)