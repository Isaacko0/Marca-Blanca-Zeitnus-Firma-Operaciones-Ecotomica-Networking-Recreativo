---
spec: alrac-ebr-holocracy
version: 1.0.0
layer: 4
credoSet: C_EBR_Gov
harmony: 0.81
kappa: 0.55
transducesFrom:
  - source: "EBR Teoría Completa — Holocracia Líquida (Cap 2.13, 4.8) + Commons (Ostrom, Cap 2.8)"
    functor: "F_EBR_Holocracy"
  - source: "HSCSG v15 OS — triaxial-arbiter + decision-ladder + license-audit + revenue-split (Capa 4)"
    functor: "F_HSCSG_Holocracy"
  - source: "Integral Collective — CDS→OAD→COS→ITC→FRS (gobernanza distribuida)"
    functor: "F_Integral_Holocracy"
  - source: "DisCO — Valueflows + care work + feminist economics governance"
    functor: "F_DisCO_Holocracy"
transducesTo:
  - target: "capa-4-gobernanza-transversal/liquid-holocracy.ts"
    functor: "F_Holocracy_Circles"
  - target: "capa-4-gobernanza-transversal/triaxial-arbiter.ts"
    functor: "F_Holocracy_Arbiter"
  - target: "capa-4-gobernanza-transversal/decision-ladder.ts"
    functor: "F_Holocracy_Decisions"
  - target: "capa-4-gobernanza-transversal/license-audit.ts"
    functor: "F_Holocracy_Licenses"
  - target: "openspec/specs/alrac-ebr-access.md (governs)"
    functor: "F_Holocracy_Access"
  - target: "openspec/specs/alrac-ebr-reputation.md (weights)"
    functor: "F_Holocracy_Reputation"
  - target: "openspec/specs/alrac-9-fronteras.md (constrains)"
    functor: "F_Holocracy_Planetary"
verification:
  mental: "typescript types compile + circles + roles + consent + triaxial arbiter + decision ladder + incapacidadDeclarada[]"
  simulation: "fast-check: proposal → consent → decision → execution → audit (1000+ scenarios × nested circles)"
  laboratory: "deploy Samay: permaculture circle → consent decision → water access policy → RAO granted + audit trail"
antiRules:
  - "FCP: no 'consensus' falso — consent = no objeciones parametrizadas (range voting), no unanimidad"
  - "TAD: no delayed decisions — decision ladder: proposal → 48h consent → execute ∨ escalate"
  - "HD: no copiar 'holacracia' sin triaxial — funtor F_HOLOCRACY_TRIAXIAL obligatorio"
  - "L5: no PI violation — governance DECLARA incapacidadDeclarada[] (complejidad social)"
  - "L14: no 'governance platform' como identidad — resolver participation, no naming"
---

# ALRAC-EBR-Holocracy: Holocracia Líquida + Triaxial Arbiter + Decision Ladder

## Propósito
Implementar la **Holocracia Líquida** de la EBR como **gobernanza distribuida ejecutable**: círculos anidados (Ostrom), roles dinámicos, consentimiento parametrizado, **triaxial arbiter** para disputas, **decision ladder** con timeouts, y **license audit** integrada — todo verificable triaxialmente y federado via trustlines.

## 𝕮 Liquid Holocracy (CredoSet)
```typescript
interface HolocracyCredoSet {
  id: "C_EBR_Gov";
  observer: "Nodo Samay + HSCSG Core (Capa 4 Gobernanza)";
  domain: "Gobernanza distribuida verificable (Capa 4 - Transversal)";
  elements: [
    "NestedCircles: círculos anidados (Ostrom) — cada nodo = círculo raíz, sub-círculos por dominio",
    "DynamicRoles: roles no fijos — asignados por consentimiento, revocables, con accountability",
    "ParametrizedConsent: no unanimidad — objeciones parametrizadas (range voting 0-100), threshold configurable",
    "DecisionLadder: proposal → 48h consent → execute ∨ escalate to parent circle ∨ triaxial arbiter",
    "TriaxialArbiter: disputas → mental (spec) + sim (agent) + lab (real) = binding resolution",
    "LicenseAudit: cada decisión verifica licencia (CC BY-NC-ND → isolate, MIT → integrate)",
    "PolicyRegistry: políticas versionadas, inmutables, triaxial verified, federadas",
    "CrossCircleFederation: trustlines + RAO sync + γ-CARMIS federado monitoring"
  ];
  harmony: 0.81;
  kappa: 0.55;
  incapacidadDeclarada: [
    "Consent parametrizado: threshold óptimo desconocido (calibrar por círculo)",
    "Escalation path: nested circles → parent → arbiter → ¿quién decide última instancia?",
    "Cross-node policy sync: eventual consistency, conflict resolution no trivial",
    "Accountability enforcement: ¿cómo forzar cumplimiento roles? → reputation + CDS",
    "Power asymmetry: círculos grandes vs pequeños — weighted consent?"
  ];
  relations: [
    { to: "C_EBR_Access", type: "governs", strength: 0.9 },
    { to: "C_EBR_Reputation", type: "weights", strength: 0.85 },
    { to: "C_Triaxial_Arbiter", type: "implements", strength: 1.0 },
    { to: "C_Decision_Ladder", type: "implements", strength: 1.0 },
    { to: "C_License_Audit", type: "implements", strength: 0.95 },
    { to: "C_Gamma_Carmis_Federated", type: "monitored_by", strength: 0.9 }
  ];
}
```

## Estructura de Círculos (Nested Circles - Ostrom)

```typescript
// capa-4-gobernanza-transversal/liquid-holocracy.ts
interface GovernanceCircle {
  circleId: string;
  name: string;
  parentCircleId: string | null;  // null = círculo raíz (nodo)
  domain: CircleDomain;           // dominio de responsabilidad
  members: CircleMember[];        // miembros actuales
  roles: CircleRole[];            // roles activos
  policies: PolicyRef[];          // políticas vigentes
  consentThreshold: number;       // 0-1 (ej: 0.8 = 80% no objeciones)
  createdAt: string;
  status: 'active' | 'dormant' | 'archived';
  verified: boolean;              // Triaxial verified
}

type CircleDomain = 
  | 'water_governance'      // gestión agua
  | 'energy_governance'     // gestión energía
  | 'food_governance'       // gestión comida
  | 'land_governance'       // gestión tierra
  | 'health_governance'     // gestión salud
  | 'infrastructure'        // infraestructura
  | 'knowledge'             // conocimiento/datos
  | 'external_relations'    // relaciones inter-nodos
  | 'economics'             // ZNU/TQ/revenue split
  | 'root';                 // círculo raíz (todo el nodo)

interface CircleMember {
  nodeId: string;             // nodo miembro (o agentId para sub-círculos)
  role: 'participant' | 'facilitator' | 'secretary' | 'representative';
  joinedAt: string;
  consentWeight: number;      // 0-1 (weight en consent, default 1.0)
  reputationScore: number;    // de C_EBR_Reputation (affects weight)
}

interface CircleRole {
  roleId: string;
  name: string;
  purpose: string;            // propósito del rol
  accountabilities: string[]; // qué responde
  domain: CircleDomain;       // dominio
  assignedTo: string | null;  // nodeId/agentId asignado
  term: { start: string; end: string | null }; // plazo
  selectionMethod: 'consent' | 'election' | 'rotation' | 'volunteer';
  revocable: boolean;         // siempre true en liquid holocracy
}
```

## Consentimiento Parametrizado (No Unanimidad)

```typescript
// Consent = no objeciones parametrizadas (range voting)
interface ConsentProcess {
  proposalId: string;
  circleId: string;
  proposal: Proposal;
  threshold: number;          // ej: 0.8 = 80% weighted consent needed
  votes: ConsentVote[];
  status: 'open' | 'consented' | 'objected' | 'escalated' | 'withdrawn';
  openedAt: string;
  closesAt: string;           // 48h default (decision ladder)
  result: ConsentResult | null;
}

interface ConsentVote {
  voterId: string;            // nodeId
  weight: number;             // consentWeight × reputationScore
  position: number;           // 0-100 (0 = strong objection, 100 = full support)
  objection: ParameterizedObjection | null;
  votedAt: string;
}

interface ParameterizedObjection {
  parameter: string;          // qué parámetro objetar
  currentValue: unknown;
  proposedValue: unknown;     // valor alternativo
  reason: string;             // por qué
  severity: 'block' | 'concern' | 'suggestion'; // block = veto si > threshold
}

interface ConsentResult {
  consented: boolean;
  weightedSupport: number;    // Σ weight × position / Σ weight
  blockingObjections: ParameterizedObjection[];
  concerns: ParameterizedObjection[];
  executedAt: string | null;
}
```

## Decision Ladder (Timeouts + Escalation)

```typescript
// capa-4-gobernanza-transversal/decision-ladder.ts
interface DecisionLadder {
  rung: number;               // 0=proposal, 1=circle consent, 2=parent circle, 3=triaxial arbiter, 4=execution
  proposalId: string;
  currentRung: number;
  history: LadderStep[];
  timeoutAt: string;          // deadline para siguiente rung
  status: 'climbing' | 'resolved' | 'stalled' | 'escalated';
}

interface LadderStep {
  rung: number;
  action: 'proposed' | 'consented' | 'objected' | 'escalated' | 'arbitrated' | 'executed';
  actor: string;
  timestamp: string;
  details: Record<string, unknown>;
}

// Timeouts por rung (configurables)
const DECISION_LADDER_TIMEOUTS: Record<number, string> = {
  0: 'immediate',      // proposal submitted
  1: '48h',            // circle consent period
  2: '72h',            // parent circle review
  3: '168h',           // triaxial arbitration (1 week)
  4: 'immediate'       // execution upon binding decision
};

// Escalation automática
export async function processDecisionLadder(ladder: DecisionLadder): Promise<DecisionLadder> {
  const now = new Date();
  const timeout = new Date(ladder.timeoutAt);
  
  if (now > timeout) {
    switch (ladder.currentRung) {
      case 1: // Circle consent timeout → escalate to parent
        return escalateToParent(ladder);
      case 2: // Parent circle timeout → escalate to triaxial arbiter
        return escalateToArbiter(ladder);
      case 3: // Arbiter timeout → binding decision (default: reject)
        return arbitratorBindingDecision(ladder, false);
      default:
        return ladder;
    }
  }
  return ladder;
}
```

## Triaxial Arbiter (Disputas → Binding Resolution)

```typescript
// capa-4-gobernanza-transversal/triaxial-arbiter.ts
interface TriaxialArbiterCase {
  caseId: string;
  type: 'policy_dispute' | 'access_conflict' | 'allocation_challenge' | 'license_violation' | 'circle_boundary';
  parties: string[];            // nodeIds en disputa
  circleId: string;             // círculo donde surgió
  proposalId: string | null;    // propuesta original
  evidence: ArbiterEvidence[];
  status: 'filed' | 'mental_phase' | 'sim_phase' | 'lab_phase' | 'deliberation' | 'decided' | 'executed';
  decision: ArbiterDecision | null;
  filedAt: string;
  deadline: string;             // max 168h (1 semana)
}

interface ArbiterEvidence {
  source: 'mental' | 'simulation' | 'laboratory';
  type: 'spec' | 'code' | 'test_result' | 'sensor_data' | 'log' | 'expert_testimony';
  content: string;
  submittedBy: string;
  verified: boolean;
  submittedAt: string;
}

interface ArbiterDecision {
  ruling: 'uphold' | 'reject' | 'modify' | 'remand';
  reasoning: string;            // fundamentación triaxial
  bindingOn: string[];          // nodeIds afectados
  executionPlan: ExecutionStep[];
  appealable: boolean;          // solo si new evidence
  decidedAt: string;
  decidedBy: 'triaxial_panel';  // panel de 3: mental expert, sim expert, lab expert
}

// Proceso triaxial (OBLIGATORIO para binding decisions)
export async function arbitrateTriaxial(
  caseData: TriaxialArbiterCase
): Promise<ArbiterDecision> {
  
  // FASE 1: Mental (Spec coherence + license audit)
  const mentalResult = await mentalPhase(caseData);
  
  // FASE 2: Simulación (Agent scenarios + property tests)
  const simResult = await simulationPhase(caseData);
  
  // FASE 3: Laboratorio (Real data from nodes)
  const labResult = await laboratoryPhase(caseData);
  
  // FASE 4: Deliberación panel (3 experts)
  const panel = await conveneTriaxialPanel(caseData);
  const ruling = await panel.deliberate(mentalResult, simResult, labResult);
  
  return {
    ruling,
    reasoning: `Mental: ${mentalResult.summary}. Sim: ${simResult.summary}. Lab: ${labResult.summary}. Panel: ${ruling.rationale}`,
    bindingOn: caseData.parties,
    executionPlan: ruling.executionPlan,
    appealable: true,
    decidedAt: new Date().toISOString(),
    decidedBy: 'triaxial_panel'
  };
}
```

## License Audit Integrada (Cada Decisión)

```typescript
// capa-4-gobernanza-transversal/license-audit.ts
interface LicenseAuditResult {
  decisionId: string;
  artifacts: AuditedArtifact[];
  conflicts: LicenseConflict[];
  recommendation: 'proceed' | 'isolate' | 'reject' | 'relicense';
  auditedAt: string;
}

interface AuditedArtifact {
  source: string;               // repo, doc, code, spec
  license: string;              // SPDX identifier
  compatible: boolean;          // compatible con HSCSG (MIT, Apache-2.0, CC0, CC-BY)
  action: 'integrate' | 'isolate' | 'transform' | 'exclude';
}

interface LicenseConflict {
  type: 'nc' | 'nd' | 'sa' | 'custom'; // NonCommercial, NoDerivatives, ShareAlike
  artifacts: string[];
  mitigation: 'isolate_in_docs' | 'extract_logic_only' | 'reject' | 'seek_relicense';
  status: 'open' | 'resolved' | 'escalated';
}

// Integración en decision ladder
export async function auditDecisionLicenses(decision: GovernanceDecision): Promise<LicenseAuditResult> {
  // 1. Identificar artefactos referenciados en la decisión
  const artifacts = extractReferencedArtifacts(decision);
  
  // 2. Auditar cada uno
  const audited = await Promise.all(artifacts.map(auditArtifact));
  
  // 3. Detectar conflictos
  const conflicts = detectConflicts(audited);
  
  // 4. Recomendación
  const recommendation = conflicts.some(c => c.type === 'nc' || c.type === 'nd') 
    ? 'isolate' 
    : conflicts.some(c => c.type === 'sa')
      ? 'transform' // share-alike → transformar lógica pura
      : 'proceed';
  
  return {
    decisionId: decision.decisionId,
    artifacts: audited,
    conflicts,
    recommendation,
    auditedAt: new Date().toISOString()
  };
}
```

## Policy Registry (Versionado + Inmutable + Federado)

```typescript
interface PolicyRegistry {
  policies: Map<string, GovernancePolicy>;
  versions: Map<string, PolicyVersion[]>;
  federationSync: FederationSyncStatus;
}

interface GovernancePolicy {
  policyId: string;
  circleId: string;
  title: string;
  content: string;              // Markdown + OpenSpec frontmatter
  version: string;              // semver
  status: 'draft' | 'consented' | 'active' | 'superseded' | 'archived';
  consentRecord: ConsentProcess; // linked consent
  triaxialVerification: TriaxialVerification; // linked verification
  licenseAudit: LicenseAuditResult; // linked audit
  effectiveAt: string;
  expiresAt: string | null;
  verified: boolean;
}

interface PolicyVersion {
  version: string;
  policyId: string;
  changes: string;              // diff summary
  consentedAt: string;
  hash: string;                 // content hash (immutability)
}

// Federación de políticas (cross-node)
interface FederationSyncStatus {
  lastSync: string;
  syncedPolicies: string[];
  conflicts: PolicyConflict[];
  syncFrequency: string;        // cron
}

interface PolicyConflict {
  policyId: string;
  nodeAVersion: string;
  nodeBVersion: string;
  resolution: 'nodeA_wins' | 'nodeB_wins' | 'merge' | 'escalate_to_arbiter';
  resolvedAt: string | null;
}
```

## Verificación Triaxial (Específica Holocracy)

| Eje | Implementación | Criterio Pase |
|-----|----------------|---------------|
| **Mental** | `tsc --noEmit` + liquid-holocracy.ts + triaxial-arbiter.ts + decision-ladder.ts + license-audit.ts | 0 errores, consent parametrizado, decision ladder timeouts, license audit integrated |
| **Simulación** | `fast-check`: 1000 scenarios `proposal → consent → escalate → arbiter → execute` × nested circles | 100%: consent threshold respected, ladder timeouts work, arbiter binding, license conflicts detected |
| **Laboratorio** | Deploy Samay: permaculture circle → water access policy proposal → 48h consent → RAO granted + audit trail | Métricas reales: policy created, consent logged, execution tracked, cross-node sync tested |

**Comando:** `npm run verify:triaxial -- --module=ebr-holocracy`

## KPIs Holocracy (No Negociables)

| Métrica | Target | Verificación |
|---------|--------|--------------|
| `consent_threshold_compliance` | 100% decisions meet circle threshold | consent logs |
| `decision_ladder_timeout_rate` | < 5% (auto-escalation works) | ladder logs |
| `triaxial_arbiter_binding_rate` | 100% cases → binding decision | arbiter logs |
| `license_conflict_detection` | 100% NC/ND/SA detected pre-integration | license-audit logs |
| `policy_federation_sync_latency` | < 1h (eventual consistency) | federation logs |
| `nested_circles_depth` | ≤ 5 levels (Ostrom principle) | circle registry |
| `triaxial_pass` | 100% (M+S+L) | verify:triaxial logs |

## Vasos Comunicantes

```markdown
[repo:hscsg-ebr-kernel] → [repo:hscsg-sistema-alraico] (triaxial verification base)
[repo:hscsg-ebr-kernel] → [repo:integral] (CDS→OAD→COS→ITC→FRS ≈ circles)
[repo:hscsg-ebr-kernel] → [repo:disco] (care work governance, feminist economics)
[alraico:loopEngine] → γ-CARMIS federado monitorea governance overloads
[credo:registro] → C_EBR_Gov en credoSet.ts
[carmis:trigger|reconfig] → governance-stall, license-conflict, consent-failure
[triaxial:mental|sim|lab] → verify:triaxial --module=ebr-holocracy (arbiter USES triaxial)
[limite:L5] → incapacidadDeclarada[] complejidad social, consent threshold
[limite:L14] → naming resuelve participation, no "GovernancePlatform"
[functor:F_HOLOCRACY_CIRCLES] → Circles → nested Ostrom structure
[functor:F_HOLOCRACY_CONSENT] → Consent → parametrized range voting
[functor:F_HOLOCRACY_ARBITER] → Triaxial Arbiter → binding resolution
[functor:F_HOLOCRACY_LADDER] → Decision Ladder → timeouts + escalation
[functor:F_HOLOCRACY_LICENSES] → License Audit → per decision
[functor:F_HOLOCRACY_ACCESS] → Holocracy → Access policies (governs)
[functor:F_HOLOCRACY_REPUTATION] → Holocracy → Reputation weights
[functor:F_HOLOCRACY_PLANETARY] → Holocracy → 9 Fronteras (constrains)
[capa:4] → Gobernanza Transversal
[boundary:deny] → unanimity, delayed decisions (>timeouts), license conflicts unaddressed
[mj:LeyI] → No dañar base (license audit, planetary constraints)
[mj:LeyII] → AUT×CDS: governance participation = CDS score
[mj:LeyIII] → Lucidez: triaxial arbiter = binding verification
[ostrom:commons] → 8 design principles → nested circles + consent + accountability
[planetary:9boundaries] → governance decisions respect κ
[mon:ZNU] → revenue split governed by holocracy
[revenue:amid] → αʰ-weighted split decided by circles
```

## Referencias
- `mapa-mecanica-ebr.md` §3 (Holocracia Líquida, Cap 2.13, 4.8)
- `remezcla-ebr.md` §3.2 (triaxial arbiter, decision ladder, license audit, Ostrom)
- `plan-asimilacion-ebr.md` (PR-3 incluye holocracy + automation)
- `openspec/specs/alrac-ebr-access.md` (governs access rights)
- `openspec/specs/alrac-ebr-reputation.md` (weights reputation)
- `openspec/specs/alrac-9-fronteras.md` (constrains governance)
- `src/core/lib/` (triaxial-arbiter, decision-ladder, license-audit base HSCSG)
- Ostrom, "Governing the Commons" (1990) — 8 design principles
- Integral Collective — CDS→OAD→COS→ITC→FRS governance loop
- DisCO — Valueflows + care work + feminist economics governance