---
spec: alrac-loop-engine
version: 1.0.0
layer: 0
credoSet: C_Alraico_Kernel
harmony: 0.87
kappa: 0.55
transducesFrom:
  - source: "Sistema Alráico (Amid Dabir) — y-CARMIS + 20 límites + ECROx + Triaxial"
    functor: "F_Alraico_LoopEngine"
  - source: "HSCSG v15 OS — loopEngine.ts nativo"
    functor: "F_HSCSG_LoopEngine"
transducesTo:
  - target: "src/core/lib/loopEngine.ts"
    functor: "F_LoopEngine_Implementation"
  - target: "src/core/state/store.ts (AlracStore)"
    functor: "F_LoopEngine_State"
  - target: "src/core/state/hooks/alrac.ts"
    functor: "F_LoopEngine_Hooks"
  - target: "src/app/screens/Simulador.tsx"
    functor: "F_LoopEngine_UI"
  - target: "scripts/alrac-simulation-runner.py"
    functor: "F_LoopEngine_Simulation"
verification:
  mental: "tsc --noEmit + madge --circular + openspec validate alrac-loop-engine"
  simulation: "fast-check property tests (1000+ iteraciones) + 4-agent scenarios (Amid/Cergio/Isaac/Yoka) + chaos testing"
  laboratory: "deploy real en 6 nodos piloto (Feria, Samay, Colonya, ArchiDiagram, Febhouse, Memegen) con health checks automatizados"
antiRules:
  - "FCP: no 'simplified loopEngine' — 6 loops + γ-CARMIS + resonancia son MÍNIMOS"
  - "TAD: no delayed γ-CARMIS — detectOverloads DEBE correr ANTES de loops reparación"
  - "HD: no copiar símbolos Alráico — implementación TypeScript nativa"
  - "L6: no conceptos huecos — cada loop tiene tipo, métrica, verificación"
  - "L9: no sobrecarga sin reconfig — ΣPᵢ > κ → simulateReconfig OBLIGATORIO"
---

# ALRAC-LoopEngine: Kernel Epistémico Nativo

## Propósito
Implementar el **Sistema Alráico** como motor ejecutable (TypeScript) que opera 6 loops + γ-CARMIS + resonancia sobre `AppState` real, con verificación triaxial y arquitectura 5 capas + 0 + 0.5.

## 𝕮 Kernel (CredoSet)
```typescript
interface AlraicoKernelCredoSet {
  id: "C_Alraico_Kernel";
  observer: "Isaac Ko / HSCSG Core Team";
  domain: "Motor epistémico de reconfiguración (loopEngine)";
  elements: [
    "runAlraicoTick: 6 loops + γ-CARMIS + resonancia",
    "detectOverloads: ΣPᵢ > κ per 𝕮 (lucidez, agentMesh, symbiosky, proofOfResponse, regen)",
    "simulateReconfig: γ-CARMIS reorganization (no patch)",
    "detectResonances: αʰ₁·αʰ₂·3.0 > αʰ₁+αʰ₂ → sinergia",
    "DEFAULT_LOOP_CONFIG: tickIntervalMs=1000, maxTicks=1000, resonanceThreshold=0.8",
    "enableSkillExecution: true (motor invoca skills hermanas para reparación especializada)"
  ];
  harmony: 0.87;
  kappa: 0.55;
  relations: [
    { to: "C_Consorcio_Alrac", type: "implements", strength: 0.9 },
    { to: "C_CredoSet_Registry", type: "registers", strength: 0.95 },
    { to: "C_Triaxial_Verification", type: "requires", strength: 1.0 },
    { to: "C_20_Limites", type: "monitors", strength: 0.9 }
  ];
}
```

## API Principal (loopEngine.ts)

```typescript
// Tipos base
interface Overload {
  module: string;
  kappa: number;
  alphaH: number;
  trigger: 'lucidez' | 'agentMesh' | 'symbiosky' | 'proofOfResponse' | 'regen';
}

interface Resonance {
  module1: string;
  module2: string;
  alphaH1: number;
  alphaH2: number;
  synergy: number; // αʰ₁·αʰ₂·3.0 - (αʰ₁+αʰ₂)
}

interface ReconfigurationPlan {
  actions: ReconfigAction[];
  priority: 'critical' | 'high' | 'medium';
  estimatedRecoveryTicks: number;
}

type ReconfigAction =
  | { type: 'enableLucidez'; target: string }
  | { type: 'activateAgent'; agentId: string; reason: string }
  | { type: 'resolveExpired'; proofId: string }
  | { type: 'spawnSkill'; skillName: string; params: Record<string, unknown> }
  | { type: 'splitModule'; module: string; submODULES: string[] };

// Funciones exportadas
export function runAlraicoTick(appState: AppState): { state: AppState; results: TickResults };
export function detectOverloads(appState: AppState): Overload[];
export function simulateReconfig(overloads: Overload[], appState: AppState): ReconfigurationPlan;
export function detectResonances(appState: AppState): Resonance[];
export function runAlraicoSimulation(scenario: SimulationScenario): SimulationResult;

const DEFAULT_LOOP_CONFIG = {
  tickIntervalMs: 1000,
  maxTicks: 1000,
  resonanceThreshold: 0.8,
  enableAgentSpawn: true,
  enableSkillExecution: true,  // ← CRÍTICO: motor invoca skills para reparación
} as const;
```

## Orden Crítico (Pitfall Conocido)

```typescript
// EN runAlraicoTick — ORDEN INQUEBRANTABLE:
export function runAlraicoTick(st: AppState) {
  // 1. γ-CARMIS DETECTA SOBRECARGA ANTES DE REPARAR
  const overloads = detectOverloads(st);
  
  // 2. SI HAY SOBRECARGA → RECONFIGURACIÓN γ-CARMIS (no parche)
  if (overloads.length > 0) {
    const reconfig = simulateReconfig(overloads, st);
    // Aplicar reconfig ANTES de loops de reparación
    st = applyReconfiguration(reconfig, st);
  }
  
  // 3. LOOPS DE REPARACIÓN (solo si no hay overload crítico)
  st = cdsDecayLoop(st);           // CDS decay → enciende lucidez si baja
  st = symbioskyLoop(st);          // Propuestas sin resultado → limpia
  st = agentMeshLoop(st);          // Agentes idle (rep=0) → activa/spawn
  st = proofOfResponseLoop(st);    // Expirados → resuelve
  st = regenLoop(st);              // Ecotech sin sistema → integra
  st = auditLoop(st);              // Licencia/PI/audit → verifica
  
  // 4. RESONANCIA (después de reparación)
  const resonances = detectResonances(st);
  
  return { state: st, results: { overloads, resonances } };
}
```

**Regla de Oro:** `detectOverloads` **DEBE** ejecutarse antes de cualquier loop de reparación. Si `cdsDecayLoop` enciende lucidez primero, `detectOverloads` ya no ve la sobrecarga y γ-CARMIS no dispara.

## 6 Loops + γ-CARMIS + Resonancia (Detalle)

| Loop | Función | Trigger γ-CARMIS | Métrica |
|------|---------|------------------|---------|
| **CDS Decay** | `cdsDecayLoop` | `!st.lucidez` → overload `lucidez` (κ=0.3) | `cdsScore` ↓ → lucidez off |
| **Symbiosky** | `symbioskyLoop` | Propuestas sin resultado > 3 → overload `symbiosky` | `pendingProposals` count |
| **Agent Mesh** | `agentMeshLoop` | Agentes `reputation === 0` > 3 → overload `agentMesh` | `idleAgents.length` |
| **Proof of Response** | `proofOfResponseLoop` | Respuestas expiradas > 0 → overload `proofOfResponse` | `expiredProofs.length` |
| **Regen** | `regenLoop` | Ecotech sin sistema → overload `regen` | `orphanEcotech.length` |
| **Audit** | `auditLoop` | Licencia/PI violaciones → overload `audit` | `violations.length` |
| **γ-CARMIS** | `detectOverloads` + `simulateReconfig` | ΣPᵢ > κ per 𝕮 | `overloads.length`, `reconfigPlan` |
| **Resonancia** | `detectResonances` | αʰ₁·αʰ₂·3.0 > αʰ₁+αʰ₂ | `resonance.synergy > 0` |

## Variables del Motor (Análogas a Canvas Alráico)

| Símbolo | Nombre | Rango | Target | Medición |
|---------|--------|-------|--------|----------|
| `al` | Armonía sistémica | 0–1+ | > κ_sist | `αʰ = Ω · s` per 𝕮 |
| `s` | Sincronía | 0–1 | > 0.6 | Loops aligned / total loops |
| `y` | Ligadura (realidad) | 0–1 | > 0.7 | Triaxial passed / total claims |
| `v` | Estibación (rigidez) | Low–High | Low/Med | Circular deps / files |
| `XP_i` | Carga entrada | 0–∞ | < κ | Nuevos tipos + specs + skills + deps |
| `k` | Umbral crítico | Defined | Calibrate | `κ` per 𝕮 en package.json/spec |

**Método rápido:** Rate 1-10 → dividir por 10 → 0.0-1.0

## Integración con Store (AlracStore)

```typescript
// src/core/state/store.ts — REFORMULACIÓN ALRAC
interface AlracStore {
  // Estado unificado = traza de transducciones verificadas
  transductions: TransductionTrace[];
  credos: Map<string, CredoSet>;
  gammaCarmis: GammaCarmisState;
  triaxialResults: TriaxialVerification[];
  
  // Acciones = transducciones registradas
  registerTransduction: (t: Transduction) => void;
  verifyTriaxial: (claim: string) => TriaxialResult;
  triggerGammaCarmis: (overload: Overload) => ReconfigurationPlan;
  calculateRevenueSplit: () => RevenueSplit;  // Ecuación Amid
  auditLicenses: () => LicenseAuditResult;
}

// Persistencia: SOLO transducciones verificadas triaxialmente
const persistConfig = {
  name: 'alrac-state',
  partialize: (state) => ({
    transductions: state.transductions.filter(t => t.triaxialVerified),
    credos: Array.from(state.credos.entries()).filter(([_, c]) => c.harmony > c.kappa)
  })
};
```

## Hooks React = Selectors Epistémicos

```typescript
// src/core/state/hooks/alrac.ts
export const useCredoStability = (credoId: string) => 
  useStore(state => state.credos.get(credoId)?.harmony > state.credos.get(credoId)?.kappa);

export const useGammaCarmisStatus = () => 
  useStore(state => state.gammaCarmis.triggered ? 'RECONFIGURING' : 'STABLE');

export const useTriaxialVerification = (claimId: string) =>
  useStore(state => state.triaxialResults.find(r => r.claimId === claimId)?.passed);

export const useRevenueSplit = () =>
  useStore(state => state.calculateRevenueSplit());

export const useOverloads = () =>
  useStore(state => state.gammaCarmis.overloads);

export const useResonances = () =>
  useStore(state => state.gammaCarmis.resonances);
```

## Simulador UI (`/simulador`)

```tsx
// src/app/screens/Simulador.tsx — EXPONE MOTOR EN VIVO
export const SimuladorScreen = () => {
  const [config, setConfig] = useState(DEFAULT_LOOP_CONFIG);
  const [scenario, setScenario] = useState<SimulationScenario>('default');
  const results = useAlraicoSimulation(scenario, config);
  
  return (
    <div className="simulador-dashboard">
      {/* Sliders Ω/s/κ para calibrar 𝕮 */}
      <CredoCalibrationPanel credos={useCredos()} onChange={setCredoConfig} />
      
      {/* Proyección αʰ(t) en tiempo real */}
      <HarmonyProjectionChart data={results.harmonyHistory} />
      
      {/* Sobrecargas detectadas + reconfig plan */}
      <OverloadsPanel overloads={results.overloads} reconfig={results.reconfigPlan} />
      
      {/* Resonancias cross-módulos */}
      <ResonancesPanel resonances={results.resonances} />
      
      {/* 4-Agent simulation (Amid/Cergio/Isaac/Yoka) */}
      <FourAgentSimulationPanel agents={results.agents} />
    </div>
  );
};
```

## Verificación Triaxial (Obligatoria)

| Eje | Implementación | Herramienta | Criterio Pase |
|-----|----------------|-------------|---------------|
| **Mental** | Type checking + spec coherence + no circular deps | `tsc --noEmit`, `madge --circular`, `openspec validate` | 0 errores, 0 circular deps, specs válidas |
| **Simulación** | Property-based tests + 4-agent scenarios + chaos | `fast-check`, `vitest`, `alrac-simulation-runner` | 100% properties pass, 4-agent stable, chaos contained |
| **Laboratorio** | Deploy real en 6 nodos piloto | `scripts/lab-verify.sh` | Métricas reales reportadas, triaxial passed |

**Comando unificado:** `npm run verify:triaxial` → ejecuta los tres en secuencia. Fallo en CUALQUIERA = block merge.

## KPIs Kernel (No Negociables)

| Métrica | Target | Verificación |
|---------|--------|--------------|
| `coberturaPI` | 100% módulos | `eslint-plugin-alraico` L1 |
| `αʰ_kernel > κ_kernel` | αʰ > 0.87, κ < 0.55 | CredoSet registry |
| `frecuencia_carmis_kernel` | < 5% ticks | loopEngine logs |
| `triaxial_pass_rate` | 100% | verify:triaxial logs |
| `boundary_violations` | 0 | boundaries.ts enforce |
| `resonance_detection_accuracy` | > 90% | simulation vs lab comparison |

## Vasos Comunicantes

```markdown
# Referencias obligatorias en código/docs:

[pi:incapacidad] → principle-of-incapacity.ts (cada módulo declara incapacidadDeclarada[])
[credo:registro] → credoSet.ts registerCredoSet() + verifyCredoStability()
[carmis:trigger|reconfig] → detectOverloads() + simulateReconfig() en loopEngine.ts
[triaxial:mental|sim|lab] → npm run verify:triaxial (mental/sim/lab)
[limite:L1-L20] → eslint-plugin-alraico rules
[functor:dominioA->€->dominioB] → OpenSpec transducesFrom/functor/transducesTo
[capa:0|0.5|1|2|3|4] → Estructura directorios física
[boundary:deny|allow] → boundaries.ts deny/allow rules
[lab:feria|samay|colonya|archidiagram|febhouse|memegen] → Deploy real nodos
[mj:LeyI|LeyII|LeyIII] → Leyes MJ en boundaries.ts deny rules
[revenue:amid] → revenue-split.ts ecuación Amid
[license:audit] → LICENSE_AUDIT_*.md primer entregable asimilación
```

## Referencias
- `hscsg-sistema-alraico` skill — Kernel documentation
- `loop-engineering-canvas` skill — Canvas universal (y-CARMIS, 20 límites, ECROx)
- `src/core/lib/loopEngine.ts` — Implementación nativa
- `scripts/alrac-simulation-runner.py` — 4-agent simulation lab
- `src/app/screens/Simulador.tsx` — UI live
- `openspec/specs/alrac-consorcio.md` — Spec metaproyecto