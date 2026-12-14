---
spec: alrac-ebr-allocation
version: 1.0.0
layer: 2
credoSet: C_EBR_Allocation
harmony: 0.80
kappa: 0.60
transducesFrom:
  - source: "EBR Teoría Completa — Sistema de Asignación de Recursos Sin Dinero (Cap 4.7)"
    functor: "F_EBR_Allocation"
  - source: "HSCSG v15 OS — γ-CARMIS gate + allocation patterns (ARM matchmaker)"
    functor: "F_HSCSG_Allocation"
  - source: "Solarpunk/ValueFlows — Intent casting + planning (ITC≈ZNU)"
    functor: "F_Solarpunk_Allocation"
transducesTo:
  - target: "capa-2-interoperabilidad/isaac/allocation-engine.ts"
    functor: "F_Allocation_Gamma"
  - target: "capa-2-interoperabilidad/isaac/intent-casting.ts"
    functor: "F_Allocation_Intent"
  - target: "capa-0-epistemica/amid/optimization-engine.ts"
    functor: "F_Allocation_Optimization"
  - target: "src/core/lib/gamma-carmis.ts (allocation gate)"
    functor: "F_Allocation_Gate"
  - target: "openspec/specs/alrac-ebr-inventory.md (constrains)"
    functor: "F_Allocation_Inventory"
  - target: "openspec/specs/alrac-9-fronteras.md (constrains)"
    functor: "F_Allocation_Planetary"
verification:
  mental: "typescript types compile + optimization engine TS + γ-CARMIS gate integration + incapacidadDeclarada[]"
  simulation: "fast-check: needs × capacity × κ → allocation feasible + Pareto optimal (1000+ scenarios)"
  laboratory: "deploy Colonya: energy allocation (solar/wind/grid) → TQ balance tracked + γ-CARMIS gate passed"
antiRules:
  - "FCP: no 'centralized optimizer' — allocation distribuida via funtores + γ-CARMIS local por nodo"
  - "TAD: no delayed allocation — γ-CARMIS gate ANTES de commit allocation (tick 1000ms)"
  - "HD: no copiar 'resource allocation' sin funtor — usar F_ALLOCATION_GAMMA + F_ALLOCATION_*"
  - "L5: no PI violation — allocation engine DECLARA incapacidadDeclarada[] (optimización NP-hard)"
  - "L9: no ΣPᵢ > κ — allocation gate en γ-CARMIS, ΣPᵢ allocation ≤ 0.2 per nodo"
---

# ALRAC-EBR-Allocation: Motor de Asignación + γ-CARMIS Gate

## Propósito
Implementar la **Asignación de Recursos Sin Dinero** de la EBR como motor ejecutable: necesidades × capacidad × límites planetarios (κ) → asignación factible y Pareto-óptima, con **γ-CARMIS gate obligatorio** antes de confirmar cualquier asignación, verificable triaxialmente.

## 𝕮 Allocation Engine (CredoSet)
```typescript
interface AllocationCredoSet {
  id: "C_EBR_Allocation";
  observer: "Nodo Colonya + HSCSG Core (Isaac/CaaS)";
  domain: "Asignación cibernética de recursos (Capa 2 - Interoperabilidad/Isaac)";
  elements: [
    "NeedVector: necesidades por recurso (tipo, cantidad, urgencia, nodo)",
    "CapacityVector: capacidad disponible por recurso (TQ balance, regeneration, κ)",
    "AllocationMatrix: need × capacity → assignment (factible, Pareto-optimal)",
    "GammaCarmisGate: validación ANTES de commit — overload check + planetary κ",
    "IntentCasting: declaración de necesidades futuras (planning horizon)",
    "PriorityWeights: urgencia × vitalidad × equidad (no precio, no mercado)",
    "ReallocationLoop: re-optimización continua (tick 1000ms via loopEngine)",
    "FairnessConstraints: Gini coefficient ≤ 0.3 per recurso crítico"
  ];
  harmony: 0.80;
  kappa: 0.60;
  incapacidadDeclarada: [
    "Optimización multi-objetivo NP-hard — solución aproximada (heurística)",
    "Necesidades futuras inciertas — intent casting con confidence intervals",
    "Capacidad dinámica — sensores lag + regeneración no lineal",
    "Equidad vs eficiencia trade-off — no solución única, requiere governance",
    "Downscaling global κ → local capacity introduce error"
  ];
  relations: [
    { to: "C_EBR_Inventory", type: "constrained_by", strength: 0.95 },
    { to: "C_EBR_Access", type: "enables", strength: 0.9 },
    { to: "C_EBR_Reputation", type: "weights", strength: 0.75 },
    { to: "C_Gamma_Carmis", type: "gated_by", strength: 1.0 },
    { to: "C_Planetary_Boundaries", type: "constrained_by", strength: 1.0 }
  ];
}
```

## Tipos Principales (allocation-engine.ts)

```typescript
// Vector de necesidad (de intent-casting.ts)
interface NeedVector {
  needId: string;
  nodeId: string;
  resourceType: ResourceType;
  quantityTQ: number;           // TQ needed (kWh equivalent)
  urgency: number;              // 0-1 (1 = critical: vida, salud)
  vitality: number;             // 0-1 (1 = essential: comida, agua, energía)
  equityWeight: number;         // 0-1 (peso equidad: nodos con menos acceso)
  timeWindow: { start: string; end: string }; // ventana temporal
  confidence: number;           // 0-1 (certeza de la necesidad)
  intentType: 'immediate' | 'planned' | 'contingency';
  verified: boolean;            // Triaxial verified
}

// Vector de capacidad (de inventory)
interface CapacityVector {
  resourceId: string;
  resourceType: ResourceType;
  availableTQ: number;          // TQ balance actual (≥ 0)
  regenerationTQ: number;       // TQ/tick regeneración
  planetaryKappa: number;       // κ de frontera planetaria
  currentAllocationTQ: number;  // TQ ya asignado
  maxAllocationTQ: number;      // min(available, planetaryKappa * capacity)
  nodeId: string;               // nodo propietario/gestor
}

// Resultado de asignación
interface AllocationResult {
  allocationId: string;
  needId: string;
  resourceId: string;
  allocatedTQ: number;          // TQ asignado
  sourceNodeId: string;         // nodo proveedor
  targetNodeId: string;         // nodo receptor
  trustlinePath: string[];      // ruta trustlines (si cross-nodo)
  priorityScore: number;        // urgency × vitality × equity
  gammaCarmisApproved: boolean; // Gate passed
  timestamp: string;
  expiresAt: string;            // expiración asignación
}

// Matriz de asignación (core algorithm)
interface AllocationMatrix {
  needs: NeedVector[];
  capacities: CapacityVector[];
  assignments: AllocationResult[];
  unmetNeeds: NeedVector[];     // necesidades no satisfechas
  giniCoefficient: number;      // equidad (target ≤ 0.3)
  paretoOptimal: boolean;       // no improvement possible without harm
  gammaCarmisGate: GammaCarmisGateResult;
}

interface GammaCarmisGateResult {
  passed: boolean;
  overloads: Overload[];        // ΣPᵢ allocation check
  planetaryConstrained: boolean; // κ respetado
  reconfigRequired: boolean;    // si failed → reconfig
}
```

## Funtor Principal: F_ALLOCATION_GAMMA

```yaml
functor: "F_ALLOCATION_GAMMA"
source: "C_EBR_Allocation (NeedVector + CapacityVector + AllocationMatrix)"
target: "C_Gamma_Carmis (Gate) + C_TQ_Ledger (Commit)"
creedoSet: "C_Cybernetic"
structurePreserved:
  - "need × capacity → assignment (feasible region)"
  - "priorityScore → allocation order (no price)"
  - "planetaryKappa → hard constraint per assignment"
  - "gammaCarmisApproved → commit to TQ Ledger"
  - "trustlinePath → cross-node transfer (F_AUT_CDS)"
  - "reallocationLoop → loopEngine tick (1000ms)"
transform: |
  // NO copia valores — transduce estructura cibernética
  // 1. FILTRAR: needs.confidence > 0.5 AND capacities.availableTQ > 0
  // 2. ORDENAR: priorityScore = urgency × vitality × equityWeight (desc)
  // 3. ASIGNAR: greedy + backtracking para Pareto-optimal
  //    - Para cada need: buscar capacity con max availableTQ - currentAllocation
  //    - Respetar: allocatedTQ ≤ capacity.maxAllocationTQ
  //    - Respetar: Σ allocatedTQ per resource ≤ capacity.maxAllocationTQ
  // 4. GATE: γ-CARMIS check ANTES de commit
  //    - overloads = detectOverloads(allocationMatrix)
  //    - if overloads.length > 0 → REJECT + reconfig trigger
  // 5. COMMIT: si passed → TQ Ledger transactions (extraction/transfer)
  // 6. TRUSTLINE: si cross-nodo → F_AUT_CDS debitTransfer(ruta, amount)
```

## Algoritmo de Asignación (Pseudo-código)

```typescript
// capa-2-interoperabilidad/isaac/allocation-engine.ts
export function allocateResources(
  needs: NeedVector[],
  capacities: CapacityVector[],
  gammaCarmis: GammaCarmisState
): AllocationMatrix {
  
  // 1. Filtrar viables
  const viableNeeds = needs.filter(n => n.confidence > 0.5 && n.verified);
  const viableCapacities = capacities.filter(c => c.availableTQ > 0);
  
  // 2. Ordenar por prioridad (no precio)
  const sortedNeeds = [...viableNeeds].sort((a, b) => 
    (b.urgency * b.vitality * b.equityWeight) - (a.urgency * a.vitality * a.equityWeight)
  );
  
  // 3. Asignación greedy + backtracking
  const assignments: AllocationResult[] = [];
  const capacityState = new Map(viableCapacities.map(c => [c.resourceId, { ...c }]));
  
  for (const need of sortedNeeds) {
    const candidates = viableCapacities
      .filter(c => c.resourceType === need.resourceType)
      .filter(c => capacityState.get(c.resourceId)!.availableTQ >= need.quantityTQ)
      .sort((a, b) => 
        capacityState.get(b.resourceId)!.availableTQ - capacityState.get(a.resourceId)!.availableTQ
      );
    
    for (const cap of candidates) {
      const state = capacityState.get(cap.resourceId)!;
      const maxAlloc = Math.min(state.availableTQ, cap.maxAllocationTQ - state.currentAllocationTQ);
      
      if (maxAlloc >= need.quantityTQ) {
        // Crear asignación
        const allocation: AllocationResult = {
          allocationId: `alloc-${Date.now()}-${need.needId}`,
          needId: need.needId,
          resourceId: cap.resourceId,
          allocatedTQ: need.quantityTQ,
          sourceNodeId: cap.nodeId,
          targetNodeId: need.nodeId,
          trustlinePath: findTrustlinePath(cap.nodeId, need.nodeId),
          priorityScore: need.urgency * need.vitality * need.equityWeight,
          gammaCarmisApproved: false, // Se valida abajo
          timestamp: new Date().toISOString(),
          expiresAt: need.timeWindow.end
        };
        
        // 4. γ-CARMIS GATE (CRÍTICO)
        const gateResult = gammaCarmisGate(allocation, capacityState);
        if (!gateResult.passed) {
          // Trigger reconfig, no asignar
          gammaCarmis.triggerReconfig(gateResult.overloads);
          continue; // Saltar a siguiente need
        }
        
        allocation.gammaCarmisApproved = true;
        assignments.push(allocation);
        
        // Actualizar estado capacidad
        state.availableTQ -= need.quantityTQ;
        state.currentAllocationTQ += need.quantityTQ;
        break; // Need satisfecha
      }
    }
  }
  
  // 5. Calcular Gini (equidad)
  const gini = calculateGini(assignments, viableCapacities);
  
  // 6. Verificar Pareto-optimal (no improvement without harm)
  const pareto = verifyParetoOptimal(assignments, viableNeeds, viableCapacities);
  
  return {
    needs: viableNeeds,
    capacities: viableCapacities,
    assignments,
    unmetNeeds: viableNeeds.filter(n => !assignments.some(a => a.needId === n.needId)),
    giniCoefficient: gini,
    paretoOptimal: pareto,
    gammaCarmisGate: { passed: true, overloads: [], planetaryConstrained: true, reconfigRequired: false }
  };
}
```

## γ-CARMIS Gate Específico Allocation

```typescript
// En gamma-carmis.ts — allocation gate
export function gammaCarmisGate(
  allocation: AllocationResult,
  capacityState: Map<string, CapacityVector>
): GammaCarmisGateResult {
  const overloads: Overload[] = [];
  
  // Check 1: Planetary κ respetado
  const cap = capacityState.get(allocation.resourceId);
  if (cap && allocation.allocatedTQ > cap.maxAllocationTQ * 0.95) { // 95% buffer
    overloads.push({
      module: 'allocation-planetary-kappa',
      kappa: cap.planetaryKappa,
      alphaH: allocation.allocatedTQ / cap.maxAllocationTQ,
      trigger: 'planetary-kappa-approach'
    });
  }
  
  // Check 2: ΣPᵢ allocation ≤ 0.2 (carga epistémica allocation)
  const allocationLoad = calculateAllocationLoad(); // basado en needs+capacities+assignments
  if (allocationLoad > 0.2) {
    overloads.push({
      module: 'allocation-cognitive-load',
      kappa: 0.2,
      alphaH: allocationLoad,
      trigger: 'cognitive-overload'
    });
  }
  
  // Check 3: Equidad Gini ≤ 0.3
  const gini = calculateGiniProjected(allocation);
  if (gini > 0.3) {
    overloads.push({
      module: 'allocation-equity',
      kappa: 0.3,
      alphaH: gini,
      trigger: 'equity-violation'
    });
  }
  
  return {
    passed: overloads.length === 0,
    overloads,
    planetaryConstrained: !overloads.some(o => o.trigger === 'planetary-kappa-approach'),
    reconfigRequired: overloads.length > 0
  };
}
```

## Verificación Triaxial (Específica Allocation)

| Eje | Implementación | Criterio Pase |
|-----|----------------|---------------|
| **Mental** | `tsc --noEmit` + allocation-engine.ts + intent-casting.ts + optimization-engine.ts | 0 errores, NP-hard approximation documented, γ-CARMIS gate integrated |
| **Simulación** | `fast-check`: 1000 escenarios `needs × capacities × κ` → feasible + Pareto + Gini≤0.3 + gate | 100% scenarios: feasible, gate passes when κ respected, rejects when exceeded |
| **Laboratorio** | Deploy Colonya: energy allocation (solar TQ + wind TQ + grid TQ) → needs met + γ-CARMIS gate logged | Métricas reales: allocations committed, gate rejections on κ approach, trustline transfers |

**Comando:** `npm run verify:triaxial -- --module=ebr-allocation`

## KPIs Allocation (No Negociables)

| Métrica | Target | Verificación |
|---------|--------|--------------|
| `allocation_feasibility_rate` | 100% viable needs met (si capacity sufficient) | Sim + Lab |
| `gamma_carmis_gate_pass_rate` | > 95% (rejections only on true κ approach) | γ-CARMIS logs |
| `pareto_optimal_rate` | 100% assignments | verification |
| `gini_coefficient_critical` | ≤ 0.3 recursos críticos (agua, energía, comida) | allocation matrix |
| `reallocation_latency` | < 1 tick (1000ms) | loopEngine ticks |
| `cross_node_trustline_success` | 100% cross-node allocations | F_AUT_CDS logs |
| `triaxial_pass` | 100% (M+S+L) | verify:triaxial logs |

## Vasos Comunicantes

```markdown
[repo:hscsg-ebr-kernel] → [repo:arm-core] (matchmaker, trustlines)
[alraico:loopEngine] → reallocationLoop cada tick 1000ms
[credo:registro] → C_EBR_Allocation en credoSet.ts
[carmis:trigger|reconfig] → allocation-planetary-kappa, cognitive-overload, equity-violation
[triaxial:mental|sim|lab] → verify:triaxial --module=ebr-allocation
[limite:L5] → incapacidadDeclarada[] NP-hard approximation
[limite:L9] → ΣPᵢ allocation ≤ 0.2 en γ-CARMIS gate
[functor:F_ALLOCATION_GAMMA] → Allocation → γ-CARMIS Gate + TQ Ledger
[functor:F_ALLOCATION_INTENT] → Intent Casting → NeedVector
[functor:F_ALLOCATION_INVENTORY] → Inventory → CapacityVector
[functor:F_ALLOCATION_PLANETARY] → 9 Fronteras → κ per resource
[functor:F_ALLOCATION_AUT_CDS] → Trustlines → cross-node transfer
[capa:2] → Isaac/CaaS (Interoperabilidad)
[boundary:deny] → planetary-kappa, gini>0.3, cognitive-load>0.2
[mj:LeyI] → No dañar base (κ respetado)
[mj:LeyII] → AUT×CDS en trustline transfers
[planetary:9boundaries] → κ per resource type
[mon:TQ] → 1 TQ = 1 kWh assigned
[mon:ZNU] → postmonetario: ZNU flow para cross-node
```

## Referencias
- `mapa-mecanica-ebr.md` §3 (Asignación Sin Dinero, Cap 4.7)
- `remezcla-ebr.md` §3.2 (γ-CARMIS gate, trustlines, equidad)
- `plan-asimilacion-ebr.md` (PR-2 incluye allocation + access + reputation)
- `openspec/specs/alrac-ebr-inventory.md` (constrains capacity)
- `openspec/specs/alrac-9-fronteras.md` (constrains κ)
- `openspec/specs/alrac-ebr-access.md` (enables access rights)
- `openspec/specs/alrac-ebr-reputation.md` (weights priority)
- `src/core/lib/gamma-carmis.ts` (gate integration)
- `packages/arm-core/src/lib/` (matchmaker patterns, trustlines)