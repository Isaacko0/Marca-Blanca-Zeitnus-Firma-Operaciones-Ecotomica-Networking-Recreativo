---
spec: alrac-ebr-circular
version: 1.0.0
layer: 1
credoSet: C_EBR_Circular
harmony: 0.83
kappa: 0.55
transducesFrom:
  - source: "EBR Teoría Completa — Diseño Cíclico: De la Cuna a la Cuna (Cap 4.3) + Daly 3 Rules"
    functor: "F_EBR_Circular"
  - source: "HSCSG v15 OS — TQ Ledger decay/regeneration + valueDual.ts"
    functor: "F_HSCSG_Circular"
  - source: "Georgescu-Roegen — Termodinámica Económica (Entropía)"
    functor: "F_Thermo_Circular"
transducesTo:
  - target: "capa-1-contable-fisica/cergio/circular-design.ts"
    functor: "F_Circular_TQ"
  - target: "capa-1-contable-fisica/cergio/tq-ledger.ts (decay/regen)"
    functor: "F_Circular_Decay"
  - target: "capa-0-epistemica/amid/entropy-engine.ts"
    functor: "F_Circular_Entropy"
  - target: "src/core/lib/boundaries.ts (Daly deny rules)"
    functor: "F_Circular_Boundaries"
  - target: "openspec/specs/alrac-ebr-inventory.md (feeds)"
    functor: "F_Circular_Inventory"
verification:
  mental: "typescript types compile + Daly 3 rules hard-coded en boundaries.ts + entropy model TS"
  simulation: "fast-check: TQ decay ≤ regeneration always + entropy increases + ZNU demurrage works (1000+ iter)"
  laboratory: "deploy Samay: compost tracking → TQ regeneration credit + waste → absorption verified"
antiRules:
  - "FCP: no 'perfect recycling' — entropía SIEMPRE aumenta (Georgescu-Roegen), loss factor ≥ 5%"
  - "TAD: no delayed waste tracking — γ-CARMIS detecta waste > absorption κ → overload inmediato"
  - "HD: no 'cradle-to-cradle' como buzzword — implementar TQ decay + regeneration tracking real"
  - "L6: no conceptos huecos — cada ciclo tiene makeCircularState() + tests de entropía"
  - "L7: no copiar 'Daly rules' sin código — hard-coded en boundaries.ts deny rules"
  - "L14: no 'circular economy' como identidad — resolver flows, no naming"
---

# ALRAC-EBR-Circular: Diseño Cíclico + Daly's 3 Rules + Entropía

## Propósito
Implementar **Diseño Cíclico (Cradle-to-Cradle)** de la EBR como módulo ejecutable con **Las 3 Reglas de Daly hard-coded**, entropía termodinámica (Georgescu-Roegen), TQ decay/regeneration, y ZNU demurrage — todo verificable triaxialmente.

## 𝕮 Circular Design (CredoSet)
```typescript
interface CircularCredoSet {
  id: "C_EBR_Circular";
  observer: "Nodo Samay + HSCSG Core (Cergio/TQ)";
  domain: "Metabolismo material circular (Capa 1 - Contable-Física)";
  elements: [
    "TQDecay: entropía termodinámica → pérdida mínima 5% por ciclo (TQ loss factor)",
    "TQRegeneration: renovables ≤ regeneración (Daly Rule 1) — TQ credit per tick",
    "TQSubstitution: no renovables ≤ sustitución renovables (Daly Rule 2) — ZNU pool",
    "TQAbsorption: residuos ≤ absorción ecosistema (Daly Rule 3) — κ per waste stream",
    "ZNUDemurrage: 5-10%/año → anti-acumulación + uso continuo (postmonetario)",
    "CircularFlows: input = output + entropy_loss (mass/energy balance per 𝕮)",
    "RegenerationTracking: soil carbon, water recharge, biodiversity recovery metrics"
  ];
  harmony: 0.83;
  kappa: 0.55;
  incapacidadDeclarada: [
    "Entropía real no medible directamente — proxy via TQ loss factor (5-15%)",
    "Regeneración biofísica no lineal — umbrales, histeresis, time-lags",
    "Sustitución no renovables → renovables depende de innovación tecnológica",
    "Capacidad absorción ecosistema variable estacional/climáticamente",
    "ZNU demurrage rate óptimo desconocido — calibrar por nodo (5-10%)"
  ];
  relations: [
    { to: "C_EBR_Inventory", type: "consumes", strength: 0.9 },
    { to: "C_TQ_Ledger", type: "implements", strength: 1.0 },
    { to: "C_ZNU_Pool", type: "feeds", strength: 0.85 },
    { to: "C_Entropy_Engine", type: "monitors", strength: 0.8 }
  ];
}
```

## Daly's 3 Rules → Código (Hard-coded)

```typescript
// boundaries.ts — DENY RULES (Ley I: No dañar base material)
export const DALY_DENY_RULES = [
  // Regla 1: Renovables ≤ Regeneración
  {
    id: 'daly-rule-1',
    check: (state: AppState) => {
      const inventory = state.inventory || [];
      return inventory.some(r => 
        r.type === 'renewable' && 
        r.tqExtractionRate > r.tqRegenerationRate * 1.0  // 0% buffer HARD
      );
    },
    message: 'DALY RULE 1 VIOLATION: Renewable extraction exceeds regeneration rate',
    severity: 'critical',
    layer: 1
  },
  
  // Regla 2: No renovables ≤ Sustitución renovables
  {
    id: 'daly-rule-2',
    check: (state: AppState) => {
      const znupool = state.znuPool;
      const nonrenewable = znupool?.nonrenewableReserves || 0;
      const renewableSub = znupool?.renewableSubstitutionRate || 0;
      return nonrenewable > renewableSub * 1.0;
    },
    message: 'DALY RULE 2 VIOLATION: Non-renewable use exceeds renewable substitution rate',
    severity: 'critical',
    layer: 1
  },
  
  // Regla 3: Residuos ≤ Absorción ecosistema
  {
    id: 'daly-rule-3',
    check: (state: AppState) => {
      const waste = state.wasteStreams || [];
      return waste.some(w => w.generationRate > w.absorptionCapacity * 1.0);
    },
    message: 'DALY RULE 3 VIOLATION: Waste generation exceeds ecosystem absorption capacity',
    severity: 'critical',
    layer: 1
  }
] as const;

// En boundaries.ts deny array:
deny: [
  // ... existentes ...
  "daly-rule-1",
  "daly-rule-2", 
  "daly-rule-3"
]
```

## Tipos Principales (circular-design.ts)

```typescript
// Flujo circular con entropía
interface CircularFlow {
  flowId: string;
  resourceId: string;
  inputTQ: number;           // TQ entering cycle
  outputTQ: number;          // TQ leaving as useful product
  entropyLossTQ: number;     // TQ lost as heat/degradation (Georgescu-Roegen)
  lossFactor: number;        // entropyLossTQ / inputTQ (target: 0.05-0.15)
  cycleDuration: number;     // ticks per cycle
  dalyRule: 1 | 2 | 3;       // Which Daly rule governs this flow
  verified: boolean;         // Triaxial verified
}

// TQ Decay/Regeneration (integrado en tq-ledger.ts)
interface TQDecayConfig {
  resourceId: string;
  decayRatePerTick: number;      // Entropy loss per tick (Georgescu-Roegen)
  regenerationRatePerTick: number; // Bio-physical regeneration (Daly Rule 1)
  netFlowPerTick: number;        // regeneration - decay (should be ≥ 0 for renewables)
  dalyCompliant: boolean;        // netFlow ≥ 0 ?
}

// ZNU Demurrage (postmonetario) — valueDual.ts integration
interface ZNUDemurrageConfig {
  annualRate: number;      // 0.05 - 0.10 (5-10%/año)
  tickRate: number;        // annualRate / ticksPerYear
  minBalance: number;      // Below this, no demurrage (basic needs)
  concentrationCap: number; // >5% pool → alert (MJ Gate anti-hoarding)
}

// Waste Stream tracking (Daly Rule 3)
interface WasteStream {
  streamId: string;
  type: 'organic' | 'recyclable' | 'hazardous' | 'thermal' | 'chemical';
  generationRateTQ: number;      // TQ/tick as waste heat/material
  absorptionCapacityTQ: number;  // Ecosystem absorption (κ)
  currentAccumulationTQ: number;
  planetaryBoundary: string;     // ej: 'chemical_pollution', 'ocean_acidification'
  status: 'safe' | 'caution' | 'exceeded';
}
```

## Funtor Principal: F_CIRCULAR_TQ

```yaml
functor: "F_CIRCULAR_TQ"
source: "C_EBR_Circular (CircularFlow + TQDecay + ZNUDemurrage + WasteStream)"
target: "C_TQ_Ledger (Capa 1 - Cergio)"
creedoSet: "C_Metabolic"
structurePreserved:
  - "inputTQ → outputTQ + entropyLossTQ (mass/energy balance)"
  - "decayRate → TQ balance decrement per tick"
  - "regenerationRate → TQ balance increment per tick (renewables only)"
  - "ZNU demurrage → ZNU balance decrement per tick (postmonetario)"
  - "waste absorption κ → TQ capacity limit (Daly Rule 3)"
  - "lossFactor ≥ 0.05 (entropy minimum, Georgescu-Roegen)"
transform: |
  // NO copia valores — transduce estructura metabólica
  // CircularFlow → TQLedger transactions (decay/regeneration)
  // Daly Rule 1: netFlowPerTick ≥ 0 ENFORCED (boundaries.ts deny)
  // Daly Rule 2: nonrenewableReserves ≤ renewableSubstitutionRate (ZNU pool)
  // Daly Rule 3: waste.generationRate ≤ absorptionCapacity (κ per stream)
  // Entropía: lossFactor = entropyLoss/input ≥ 0.05 HARD (no perfect recycling)
  // ZNU demurrage: balance *= (1 - tickRate) per tick (postmonetario only)
```

## Entropía Termodinámica (Georgescu-Roegen) → entropy-engine.ts

```typescript
// Capa 0 - Epistémica (Amid)
interface EntropyEngine {
  // Segunda Ley: ΔS_universe ≥ 0 siempre
  calculateEntropyProduction(flow: CircularFlow): number {
    // ΔS = Q_rev/T + σ_irrev
    // En TQ terms: entropyLossTQ = inputTQ * lossFactor
    // lossFactor ≥ 0.05 (minimum entropy production)
    return flow.inputTQ * Math.max(flow.lossFactor, 0.05);
  }
  
  // No existe reciclaje perfecto
  verifyNoPerfectRecycling(flows: CircularFlow[]): boolean {
    return flows.every(f => f.lossFactor >= 0.05);
  }
  
  // Predicción degradación a largo plazo
  projectDegradation(initialTQ: number, cycles: number, avgLossFactor: number): number {
    return initialTQ * Math.pow(1 - avgLossFactor, cycles);
  }
}

// Integración γ-CARMIS: entropy overload trigger
export function detectEntropyOverload(st: AppState): Overload | null {
  const flows = st.circularFlows || [];
  const highEntropy = flows.filter(f => f.lossFactor > 0.20); // >20% loss = ineficiencia
  if (highEntropy.length > 0) {
    return { 
      module: 'entropy-excess', 
      kappa: 0.4, 
      alphaH: highEntropy.length * 0.15, 
      trigger: 'entropy-excess' 
    };
  }
  return null;
}
```

## Verificación Triaxial (Específica Circular)

| Eje | Implementación | Criterio Pase |
|-----|----------------|---------------|
| **Mental** | `tsc --noEmit` + `boundaries.ts` deny rules Daly 1-3 + entropy-engine.ts | 0 errores, Daly rules en deny array, entropy ≥ 0.05 |
| **Simulación** | `fast-check`: property tests `circularFlow → massBalance → entropy ≥ 0.05` + `dalyRulesAlwaysHold` (1000 iter) | 100% properties pass, 0 Daly violations, entropy minimum respected |
| **Laboratorio** | Deploy Samay: compost tracking (organic waste → soil carbon) → TQ regeneration credit + waste absorption verified | Métricas reales: TQ regeneration ≥ extraction, waste ≤ absorption, loss factor measured |

**Comando:** `npm run verify:triaxial -- --module=ebr-circular`

## KPIs Circular (No Negociables)

| Métrica | Target | Verificación |
|---------|--------|--------------|
| `daly_rule1_compliance` | 100% recursos renovables | boundaries.ts deny |
| `daly_rule2_compliance` | 100% no renovables | ZNU pool tracking |
| `daly_rule3_compliance` | 100% waste streams | κ per stream |
| `entropy_loss_factor_min` | ≥ 0.05 (5%) all flows | entropy-engine.ts |
| `znu_demurrage_active` | 5-10%/año postmonetario | valueDual.ts |
| `tq_net_flow_renewable` | ≥ 0 per tick | tq-ledger.ts |
| `triaxial_pass` | 100% (M+S+L) | verify:triaxial logs |

## Vasos Comunicantes

```markdown
[repo:hscsg-ebr-kernel] → [repo:arm-core] (TQ Ledger, ZNU pool, valueDual.ts)
[alraico:loopEngine] → entropy-engine.ts + detectEntropyOverload
[credo:registro] → C_EBR_Circular en credoSet.ts
[carmis:trigger|reconfig] → daly-rule-1/2/3, entropy-excess, waste-exceeded
[triaxial:mental|sim|lab] → verify:triaxial --module=ebr-circular
[limite:L6] → makeCircularState() + entropy tests obligatorios
[limite:L7] → Daly rules hard-coded, NO copiar sin funtor
[limite:L14] → naming resuelve flows, no "CircularEconomyManager"
[functor:F_CIRCULAR_TQ] → Circular → TQ Ledger
[functor:F_CIRCULAR_DECAY] → Entropía → TQ decay
[functor:F_CIRCULAR_BOUNDARIES] → Daly rules → boundaries.ts deny
[capa:1] → Cergio/TQ (Contable-Física)
[boundary:deny] → daly-rule-1/2/3, TQ≠fiat, entropy<0.05
[mj:LeyI] → No dañar base (Daly rules = invariantes)
[daly:rule1|rule2|rule3] → Hard-coded en boundaries.ts
[planetary:9boundaries] → waste streams → κ per planetary boundary
[mon:TQ] → 1 TQ = 1 kWh, decay/regeneration tracked
[mon:ZNU] → demurrage 5-10%/año postmonetario
```

## Referencias
- `mapa-mecanica-ebr.md` §3 (Diseño Cíclico, Daly 3 rules, Termodinámica)
- `remezcla-ebr.md` §3.2 (Mejoras: Daly hard-coded, entropía real, ZNU demurrage)
- `plan-asimilacion-ebr.md` (PR-1 incluye circular + inventory + 9-fronteras)
- `openspec/specs/alrac-ebr-inventory.md` (feeds inventory → circular)
- `openspec/specs/alrac-9-fronteras.md` (waste streams → κ per boundary)
- `packages/arm-core/src/lib/valueDual.ts` (ZNU demurrage, nodeMode)
- `src/core/lib/boundaries.ts` (Daly deny rules)
- Georgescu-Roegen, "The Entropy Law and the Economic Process" (1971)
- Daly, "Beyond Growth" (1996) — 3 Rules