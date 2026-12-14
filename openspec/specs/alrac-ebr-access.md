---
spec: alrac-ebr-access
version: 1.0.0
layer: 2
credoSet: C_EBR_Access
harmony: 0.82
kappa: 0.55
transducesFrom:
  - source: "EBR Teoría Completa — Acceso sobre Propiedad (Cap 4.2) + Commons (Ostrom, Cap 2.8)"
    functor: "F_EBR_Access"
  - source: "HSCSG v15 OS — RAO (Provenance/Emitter/Permissions/State/Revocation) + trustlines"
    functor: "F_HSCSG_Access"
  - source: "Sensorica OVN — Custodianship vs Ownership (ITC≈ZNU)"
    functor: "F_Sensorica_Access"
transducesTo:
  - target: "capa-2-interoperabilidad/isaac/access-rights.ts"
    functor: "F_Access_RAO"
  - target: "capa-2-interoperabilidad/isaac/custodianship.ts"
    functor: "F_Access_Custodianship"
  - target: "capa-1-contable-fisica/cergio/resource-registry.ts"
    functor: "F_Access_Registry"
  - target: "src/core/lib/rao.ts (use-rights provenance)"
    functor: "F_Access_Provenance"
  - target: "openspec/specs/alrac-ebr-allocation.md (enables)"
    functor: "F_Access_Allocation"
  - target: "openspec/specs/alrac-ebr-reputation.md (weights)"
    functor: "F_Access_Reputation"
verification:
  mental: "typescript types compile + RAO use-rights + custodianship model + no ownership concepts"
  simulation: "fast-check: access request → RAO verification → grant/deny + revocation (1000+ scenarios)"
  laboratory: "deploy Feria: water access rights (community well) → RAO provenance + custodianship tracked"
antiRules:
  - "FCP: no 'ownership' concepts — solo use-rights (RAO) + custodianship temporal"
  - "TAD: no delayed revocation — RAO revocation INMEDIATA + γ-CARMIS notification"
  - "HD: no copiar 'access over property' sin RAO — funtor F_ACCESS_RAO obligatorio"
  - "L6: no conceptos huecos — AccessRight = RAO + custodianship + expiry + conditions"
  - "L14: no 'access manager' como identidad — resolver rights, no naming"
---

# ALRAC-EBR-Access: Derechos de Uso (RAO) + Custodianship

## Propósito
Implementar **Acceso sobre Propiedad** de la EBR como sistema de **derechos de uso basados en RAO** (Resource Access Object): provenance, emitter, permissions, state, revocation — sin conceptos de propiedad, con custodianship temporal, verificación triaxial, e integración nativa con allocation engine y reputation.

## 𝕮 Access Rights (CredoSet)
```typescript
interface AccessCredoSet {
  id: "C_EBR_Access";
  observer: "Nodo Feria + HSCSG Core (Isaac/RAO)";
  domain: "Derechos de uso sin propiedad (Capa 2 - Interoperabilidad/Isaac/RAO)";
  elements: [
    "RAOUseRight: derecho de uso = RAO (provenance, emitter, permissions, state, revocation)",
    "Custodianship: tenencia temporal + responsabilidad de cuidado (no propiedad)",
    "AccessConditions: necesidad × capacidad × κ planetaria × equidad",
    "RevocationEngine: revocación inmediata + notificación γ-CARMIS + reallocation",
    "CommonsGovernance: Ostrom principles → reglas de uso comunal (liquid-holocracy)",
    "AccessRegistry: registro inmutable de derechos (append-only, triaxial verified)",
    "CrossNodeAccess: trustlines + RAO federation (F_AUT_CDS + F_ACCESS_RAO)"
  ];
  harmony: 0.82;
  kappa: 0.55;
  incapacidadDeclarada: [
    "Definición de 'necesidad' subjetiva — proxy via urgency+vitality (allocation)",
    "Custodianship enforcement requiere consenso social (no solo técnico)",
    "Revocation fairness: ¿quién decide? → liquid-holocracy + triaxial arbiter",
    "Cross-node RAO sync latency → eventual consistency (no strong)",
    "Commons governance escalation path no trivial (nested circles)"
  ];
  relations: [
    { to: "C_EBR_Allocation", type: "enables", strength: 0.9 },
    { to: "C_EBR_Reputation", type: "weights", strength: 0.8 },
    { to: "C_RAO", type: "implements", strength: 1.0 },
    { to: "C_Liquid_Holocracy", type: "governed_by", strength: 0.85 },
    { to: "C_Trustlines", type: "federates", strength: 0.75 }
  ];
}
```

## RAO Use-Right (Core Type)

```typescript
// src/core/lib/rao.ts — extendido para EBR Access
interface RAOUseRight {
  // RAO Core (existente en HSCSG)
  raoId: string;                    // UUID v4
  provenance: ProvenanceChain;      // cadena de custodia completa
  emitter: EmitterInfo;             // quién emitió el derecho
  permissions: PermissionSet;       // qué permite (read/use/manage/govern)
  state: 'active' | 'suspended' | 'revoked' | 'expired';
  revocation: RevocationInfo | null; // cómo/por qué se revocó
  
  // EBR Access Extensions
  accessType: AccessType;           // tipo de acceso
  resourceRef: ResourceReference;   // recurso al que da acceso
  custodian: CustodianInfo;         // custodio actual
  conditions: AccessConditions;     // condiciones de uso
  expiry: string | null;            // expiración (ISO) o null = indefinido
  equityWeight: number;             // 0-1 (peso equidad para allocation)
  verified: boolean;                // Triaxial verified
}

type AccessType = 
  | 'water_domestic'      // agua uso doméstico
  | 'water_agricultural'  // agua riego
  | 'energy_residential'  // energía vivienda
  | 'energy_productive'   // energía producción
  | 'land_housing'        // tierra vivienda
  | 'land_cultivation'    // tierra cultivo
  | 'tool_use'            // herramientas/equipos
  | 'facility_access'     // instalaciones comunitarias
  | 'knowledge_access'    // datos/conocimiento
  | 'transport_use';      // transporte compartido

interface ResourceReference {
  resourceId: string;           // ID en inventory (C_EBR_Inventory)
  resourceType: ResourceType;
  location: GeoPoint;
  planetaryBoundary: string;    // frontera κ relevante
}

interface CustodianInfo {
  nodeId: string;               // nodo custodio
  custodianType: 'individual' | 'collective' | 'nested_circle';
  responsibilities: string[];   // ej: ["maintain", "monitor", "report", "regenerate"]
  accountability: AccountabilityMechanism; // cómo rinde cuentas
}

interface AccessConditions {
  maxQuantityTQ: number;        // TQ máximo por período
  timeWindow: { start: string; end: string } | null;
  purpose: string;              // propósito declarado
  regenerationCommitment: boolean; // compromiso regenerar (Daly Rule 1)
  wasteAbsorptionCommitment: boolean; // compromiso absorción (Daly Rule 3)
  communityApproval: boolean;   // aprobación círculo relevante
}

interface AccountabilityMechanism {
  type: 'reporting' | 'peer_review' | 'sensor_verified' | 'triaxial_audit';
  frequency: string;            // cron expression
  consequences: string[];       // qué pasa si falla
}
```

## Custodianship Model (vs Ownership)

```typescript
// capa-2-interoperabilidad/isaac/custodianship.ts
interface Custodianship {
  custodianshipId: string;
  resourceId: string;
  custodianNodeId: string;
  raoUseRightId: string;        // RAO que otorga custodianship
  startDate: string;
  endDate: string | null;       // null = hasta revocación
  status: 'active' | 'transitioning' | 'ended';
  
  // Obligaciones (Daly Rules + Ostrom)
  obligations: CustodialObligation[];
  
  // Métricas de desempeño
  performance: CustodialPerformance;
  
  // Sucesión (nested circles Ostrom)
  successionPlan: SuccessionPlan | null;
}

interface CustodialObligation {
  type: 'regenerate' | 'monitor' | 'report' | 'share' | 'protect';
  metric: string;               // qué medir (ej: "soil_carbon_tq_per_hectare")
  target: number;               // objetivo
  frequency: string;            // cron
  verification: 'self' | 'peer' | 'sensor' | 'triaxial';
}

interface CustodialPerformance {
  regenerationScore: number;    // 0-1 (Daly Rule 1 compliance)
  monitoringUptime: number;     // 0-1 (sensor uptime)
  reportingTimeliness: number;  // 0-1 (reportes a tiempo)
  equityIndex: number;          // 0-1 (acceso equitativo a otros)
  overallScore: number;         // weighted average
}

interface SuccessionPlan {
  triggerConditions: string[];  // cuándo transicionar
  candidateSelection: 'merit' | 'rotation' | 'election' | 'nested_circle';
  transitionPeriod: number;     // ticks
  knowledgeTransfer: string[];  // qué conocimiento transferir
}
```

## Funtor Principal: F_ACCESS_RAO

```yaml
functor: "F_ACCESS_RAO"
source: "C_EBR_Access (RAOUseRight + Custodianship + AccessConditions)"
target: "C_RAO (HSCSG Core) + C_Trustlines (Federation)"
creedoSet: "C_Use_Rights"
structurePreserved:
  - "RAO.provenance → custodianship chain (append-only)"
  - "RAO.permissions → accessType + conditions (use/manage/govern)"
  - "RAO.state → custodianship.status (active/suspended/revoked)"
  - "RAO.revocation → immediate + γ-CARMIS notification + reallocation trigger"
  - "AccessConditions → allocation priority (equityWeight)"
  - "CrossNodeAccess → trustline path + RAO federation"
transform: |
  // NO copia valores — transduce estructura de derechos
  // 1. CREAR: AccessRight = RAO + Custodianship + Conditions
  //    - provenance: chain desde resource creation (inventory)
  //    - emitter: liquid-holocracy circle (governance)
  //    - permissions: { use: true, manage: custodian, govern: circle }
  //    - state: 'active' (custodianship.active)
  // 2. VERIFICAR: RAO verification triaxial ANTES de grant
  //    - mental: RAO structure valid
  //    - sim: access patterns → no conflicts
  //    - lab: custodian capacity verified
  // 3. REGISTRAR: AccessRegistry (append-only, immutable)
  // 4. FEDERAR: si cross-node → RAO federation via trustlines
  //    - F_AUT_CDS: debitTransfer(access_right, path)
  //    - F_ACCESS_RAO: sync RAO state across nodes
  // 5. REVOCAR: immediate + γ-CARMIS notify + allocation reallocation
  //    - RAO.state = 'revoked'
  //    - Custodianship.status = 'ended'
  //    - trigger allocation.reallocate(freed_capacity)
```

## Access Request Flow (Integración Allocation)

```typescript
// capa-2-interoperabilidad/isaac/access-rights.ts
export async function requestAccess(
  requestorNodeId: string,
  resourceId: string,
  accessType: AccessType,
  quantityTQ: number,
  purpose: string
): Promise<AccessRequestResult> {
  
  // 1. Verificar recurso existe en inventory
  const resource = await getResource(resourceId);
  if (!resource) return { granted: false, reason: 'resource_not_found' };
  
  // 2. Verificar capacidad disponible (allocation engine)
  const capacity = await getCapacityVector(resourceId);
  const available = capacity.maxAllocationTQ - capacity.currentAllocationTQ;
  if (quantityTQ > available) {
    return { granted: false, reason: 'insufficient_capacity', available };
  }
  
  // 3. Verificar planetary κ
  const kappa = getPlanetaryKappa(resource.resourceType);
  if (capacity.currentAllocationTQ + quantityTQ > kappa * capacity.availableTQ) {
    return { granted: false, reason: 'planetary_kappa_exceeded', kappa };
  }
  
  // 4. Crear NeedVector para allocation engine
  const need: NeedVector = {
    needId: `need-${Date.now()}-${requestorNodeId}`,
    nodeId: requestorNodeId,
    resourceType: resource.resourceType,
    quantityTQ,
    urgency: calculateUrgency(accessType),
    vitality: calculateVitality(accessType),
    equityWeight: calculateEquityWeight(requestorNodeId, resourceId),
    timeWindow: { start: new Date().toISOString(), end: null },
    confidence: 0.9,
    intentType: 'immediate',
    verified: false // Se verifica en allocation
  };
  
  // 5. Ejecutar allocation (con γ-CARMIS gate)
  const allocation = await allocateResources([need], [capacity], gammaCarmisState);
  const assignment = allocation.assignments[0];
  
  if (!assignment || !assignment.gammaCarmisApproved) {
    return { granted: false, reason: 'allocation_failed', overloads: allocation.gammaCarmisGate.overloads };
  }
  
  // 6. Crear RAO Use-Right
  const raoUseRight = await createRAOUseRight({
    resourceRef: { resourceId, resourceType: resource.resourceType, ... },
    custodian: { nodeId: requestorNodeId, custodianType: 'individual', ... },
    conditions: { maxQuantityTQ: quantityTQ, purpose, regenerationCommitment: true, ... },
    accessType,
    equityWeight: need.equityWeight
  });
  
  // 7. Registrar en AccessRegistry
  await registerAccessRight(raoUseRight);
  
  // 8. Crear Custodianship
  const custodianship = await createCustodianship({
    resourceId,
    custodianNodeId: requestorNodeId,
    raoUseRightId: raoUseRight.raoId,
    obligations: generateObligations(accessType, resource)
  });
  
  // 9. Notificar γ-CARMIS (nuevo right activo)
  gammaCarmis.notifyAccessGranted(raoUseRight, custodianship);
  
  return { granted: true, raoUseRight, custodianship, allocation: assignment };
}
```

## Revocación Inmediata + Reallocation

```typescript
export async function revokeAccess(
  raoId: string,
  reason: RevocationReason,
  revokedBy: string
): Promise<RevocationResult> {
  
  const rao = await getRAOUseRight(raoId);
  if (!rao || rao.state === 'revoked') {
    return { success: false, reason: 'already_revoked_or_not_found' };
  }
  
  // 1. Revocación INMEDIATA (hard)
  rao.state = 'revoked';
  rao.revocation = {
    reason,
    revokedBy,
    timestamp: new Date().toISOString(),
    immediate: true
  };
  
  // 2. Actualizar RAO
  await updateRAO(rao);
  
  // 3. Terminar custodianship
  const custodianship = await getCustodianshipByRAO(raoId);
  if (custodianship) {
    custodianship.status = 'ended';
    custodianship.endDate = new Date().toISOString();
    await updateCustodianship(custodianship);
  }
  
  // 4. Liberar capacidad en allocation engine
  const freedCapacity = await freeAllocationCapacity(rao.resourceRef.resourceId, rao.conditions.maxQuantityTQ);
  
  // 5. Trigger reallocation (γ-CARMIS)
  gammaCarmis.triggerReallocation(freedCapacity);
  
  // 6. Notificar cross-node (si federado)
  if (rao.federatedNodes?.length > 0) {
    await federateRevocation(raoId, rao.federatedNodes);
  }
  
  // 7. Log triaxial
  await triaxialLog('revocation', { raoId, reason, freedCapacity });
  
  return { success: true, freedCapacity, reallocationTriggered: true };
}
```

## Verificación Triaxial (Específica Access)

| Eje | Implementación | Criterio Pase |
|-----|----------------|---------------|
| **Mental** | `tsc --noEmit` + access-rights.ts + custodianship.ts + rao.ts extensions | 0 errores, RAO use-rights complete, no ownership concepts |
| **Simulación** | `fast-check`: 1000 scenarios `request → grant → use → revoke → reallocate` + cross-node | 100%: grant respects κ, revoke immediate, reallocation triggered, federation sync |
| **Laboratorio** | Deploy Feria: community well water access → RAO granted + custodianship + sensor monitoring | Métricas reales: access tracked, custodian obligations met, revocation tested |

**Comando:** `npm run verify:triaxial -- --module=ebr-access`

## KPIs Access (No Negociables)

| Métrica | Target | Verificación |
|---------|--------|--------------|
| `access_grant_rate` | > 90% valid requests (κ respected) | Lab + Sim |
| `revocation_latency` | < 100ms (immediate) | γ-CARMIS logs |
| `reallocation_trigger_rate` | 100% revocations → reallocation | allocation logs |
| `custodianship_compliance` | > 80% obligations met | performance tracking |
| `cross_node_sync_latency` | < 5s (eventual consistency) | federation logs |
| `ownership_concepts_absent` | 0 occurrences in codebase | grep check |
| `triaxial_pass` | 100% (M+S+L) | verify:triaxial logs |

## Vasos Comunicantes

```markdown
[repo:hscsg-ebr-kernel] → [repo:arm-core] (RAO, trustlines, matchmaker)
[repo:hscsg-ebr-kernel] → [repo:sensorica] (custodianship ≈ ITC non-transferable)
[alraico:loopEngine] → reallocation trigger on revocation
[credo:registro] → C_EBR_Access en credoSet.ts
[carmis:trigger|reconfig] → access-revocation, reallocation-trigger
[triaxial:mental|sim|lab] → verify:triaxial --module=ebr-access
[limite:L6] → RAOUseRight = RAO + custodianship + conditions (no hollow)
[limite:L14] → naming resuelve rights, no "AccessManager"
[functor:F_ACCESS_RAO] → Access → RAO + Custodianship
[functor:F_ACCESS_CUSTODIANSHIP] → Custodianship → obligations + performance
[functor:F_ACCESS_REGISTRY] → Registry → append-only immutable
[functor:F_ACCESS_PROVENANCE] → Provenance → RAO chain
[functor:F_ACCESS_ALLOCATION] → Access → Allocation (enables)
[functor:F_ACCESS_REPUTATION] → Access → Reputation (weights)
[functor:F_ACCESS_AUT_CDS] → Cross-node → trustlines + RAO federation
[capa:2] → Isaac/CaaS/RAO (Interoperabilidad)
[boundary:deny] → ownership concepts, delayed revocation, κ exceeded
[mj:LeyI] → No dañar base (κ respected via allocation)
[mj:LeyII] → AUT×CDS en custodianship performance
[ostrom:commons] → nested circles governance en liquid-holocracy
[planetary:9boundaries] → κ per resource type
[mon:TQ] → quantityTQ en access conditions
```

## Referencias
- `mapa-mecanica-ebr.md` §3 (Acceso sobre Propiedad, Cap 4.2)
- `remezcla-ebr.md` §3.2 (RAO use-rights, custodianship, revocación inmediata)
- `plan-asimilacion-ebr.md` (PR-2 incluye access + allocation + reputation)
- `openspec/specs/alrac-ebr-allocation.md` (enables allocation)
- `openspec/specs/alrac-ebr-reputation.md` (weights reputation)
- `src/core/lib/rao.ts` (RAO core HSCSG)
- `packages/arm-core/src/lib/` (trustlines, matchmaker patterns)
- Ostrom, "Governing the Commons" (1990) — 8 design principles
- Sensorica OVN — Custodianship model (non-transferable use rights)