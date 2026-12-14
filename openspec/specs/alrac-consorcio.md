---
spec: alrac-consorcio
version: 1.0.0
layer: 4
credoSet: C_Consorcio_Alrac
harmony: 0.82
kappa: 0.6
transducesFrom:
  - source: "Sistema Alráico (Amid Dabir, CC0)"
    functor: "F_Alraico_Consorcio"
  - source: "HSCSG v15 OS Architecture"
    functor: "F_HSCSG_Consorcio"
  - source: "ARM (Zentrik/GratiFerría, MIT)"
    functor: "F_ARM_Consorcio"
  - source: "Solarpunk Utopia (ValueFlows/Integral)"
    functor: "F_Solarpunk_Consorcio"
  - source: "Gaia Union / WhatMatters"
    functor: "F_Gaia_Consorcio"
  - source: "Psycheros ALRAC/HSCSG"
    functor: "F_Psycheros_Consorcio"
transducesTo:
  - target: "capa-0-epistemica/amid/"
    functor: "F_Consorcio_Amid"
  - target: "capa-0.5-normativa/javier/"
    functor: "F_Consorcio_Javier"
  - target: "capa-1-contable-fisica/cergio/"
    functor: "F_Consorcio_Cergio"
  - target: "capa-2-interoperabilidad/isaac/"
    functor: "F_Consorcio_Isaac"
  - target: "capa-3-membrana-fiat/zeitnus/"
    functor: "F_Consorcio_Zeitnus"
  - target: "capa-4-gobernanza-transversal/"
    functor: "F_Consorcio_Gobernanza"
verification:
  mental: "typescript types compile + no circular deps + openspec validate"
  simulation: "property tests: federation trustlines + γ-CARMIS federado + revenue split Amid"
  laboratory: "deployed on 3+ nodos piloto (Feria, Samay, Colonya) with triaxial passed"
antiRules:
  - "FCP: no 'flexible federation' — trustlines son bilaterales simétricas HARD"
  - "TAD: no delayed γ-CARMIS — overload detection ANTES de loops reparación"
  - "HD: no copiar símbolos Alráico (ℵ, ʘ, ≬, Ɣ...) — notación TypeScript/OpenSpec"
  - "BCFH: no centralización — cada nodo soberano con AUT/CDS propio"
  - "L14: no identidad sintomática — Consorcio ≠ Alráico, es federación aplicada"
---

# ALRAC-Consorcio: Especificación del Metaproyecto Federación

## Propósito
Definir el metaproyecto **Consorcio Alrac** como federación de nodos soberanos que operan el Sistema Alráico como kernel ejecutable (loopEngine + γ-CARMIS + triaxial + transducción), con arquitectura anfibia nativa (ZNU↔USDC) y Leyes MJ hard-coded.

## 𝕮 Consorcio (CredoSet)
```typescript
interface ConsorcioCredoSet {
  id: "C_Consorcio_Alrac";
  observer: "Isaac Ko / Zeitnus / Nodos Piloto";
  domain: "Federación epistémico-económica postmonetaria";
  elements: [
    "Kernel Alráico (loopEngine + γ-CARMIS + 20 límites + triaxial)",
    "Arquitectura 5 capas + 0 + 0.5 replicada por nodo",
    "Funtores de transducción inter-nodos (5 funtores base)",
    "Trustlines bilaterales simétricas (Capa 2)",
    "Arquitectura anfibia valueDual.ts (ZNU postmonetario ↔ USDC Nivel 3)",
    "Ecuación Amid revenue split ponderado por armonía (αʰ-weighted)",
    "γ-CARMIS federado (monitoreo ΣPᵢ global + reconfiguración automática)",
    "Nodos piloto reales (Feria, Samay, Colonya, ArchiDiagram, Febhouse, Memegen)"
  ];
  harmony: 0.82;      // αʰ = Ω · s (coherencia interna + sincronía externa)
  kappa: 0.6;         // Umbral crítico: si ΣPᵢ > 0.6 → γ-CARMIS reconfig
  relations: [
    { to: "C_Alraico_Kernel", type: "implements", strength: 0.9 },
    { to: "C_ARM_Core", type: "transduces", strength: 0.85 },
    { to: "C_Solarpunk", type: "transduces", strength: 0.8 },
    { to: "C_Gaia_Gov", type: "transduces", strength: 0.75 },
    { to: "C_Psycheros", type: "transduces", strength: 0.78 }
  ];
}
```

## Funtores de Transducción (5 Base)

### 1. F_AUT_CDS — Sincronía Soberanía Inter-Nodos
```yaml
functor: "F_AUT_CDS"
source: "Nodo A: AUT/CDS Registry"
target: "Nodo B: AUT/CDS Registry"
creedoSet: "C_Soberania"
structurePreserved:
  - "autVectors: VectorAutonomia[]"
  - "cdsScore: number (0-1)"
  - "realDecisions: number"
  - "valueFlows: ValueFlowEvent[]"
transform: |
  // No copia valores — transduce estructura relacional
  // Nodo B recibe: { autDelta, cdsDelta, trustlineUpdate }
  // Trustline se actualiza: debitTransfer(ruta, amount) simétrico
```

### 2. F_TQ_ENERGY — Viabilidad Energética Cross-Nodos
```yaml
functor: "F_TQ_ENERGY"
source: "Nodo A: TQ Ledger (±500 HARD, 1 TQ = 1 kWh)"
target: "Nodo B: TQ Ledger"
creedoSet: "C_Energetico"
structurePreserved:
  - "balance: number (±500)"
  - "energyCatalog: ICE/Ecoinvent entries"
  - "nfcOffline: boolean"
  - "conversionFactor: FC = canasta_TQ(500)/canasta_Fiat (SOLO DEX)"
transform: |
  // Transduce capacidad energética, no saldos
  // Nodo B recibe: { energyCapacityKWh, iceCompliance, nfcStatus }
  // Prohibición cambiaria HARD: TQ ≠ fiat/cripto NUNCA (boundary enforce)
```

### 3. F_ZNU_FLOW — Flujo Monetario Anfibio
```yaml
functor: "F_ZNU_FLOW"
source: "Nodo A: ZNU Pool (ZNU_POOL_TOTAL = 1, no-inflable)"
target: "Nodo B: ZNU Pool"
creedoSet: "C_Monetario"
structurePreserved:
  - "znuBalance: number"
  - "nodeMode: 'postmonetario' | 'conectado'"
  - "priceParity: PriceParityOracle (Nivel 3 ReFi)"
  - "demurrageRate: 5-10% anual"
  - "concentrationAlert: >5% pool → MJ Gate"
transform: |
  // Lógica agnóstica (valueDual.ts) — render decide etiqueta
  // Postmonetario: valores en ZNU/CaaS
  // Conectado: conversión via priceParity oráculo USDC
  // znuRotate(): exceso caduca → libera pool (anti-acumulación)
  // znuDecay(): inactividad pierde poder adquisitivo
```

### 4. F_GAMMA_CARMIS_FEDERADO — Monitoreo Epistémico Global
```yaml
functor: "F_GAMMA_CARMIS_FEDERADO"
source: "Nodos (todos): Overloads detectados"
target: "γ-CARMIS Federado (Consorcio)"
creedoSet: "C_Epistemico_Federado"
structurePreserved:
  - "overloads: Overload[] per nodo { module, kappa, alphaH }"
  - "resonances: Resonance[] cross-nodos { alphaH1, alphaH2, synergy }"
  - "reconfigTriggers: 'lucidez' | 'agentMesh' | 'symbiosky' | 'proofOfResponse' | 'regen'"
  - "reconfigPlan: ReconfigurationPlan"
transform: |
  // ΣPᵢ_global = Σ ΣPᵢ_nodo
  // Si ΣPᵢ_global > κ_consorcio (0.6) → reconfiguración federada
  // NO repara lo roto — REORGANIZA (γ-CARMIS principle)
  // Dispara: enciende lucidez global, activa agentes idle, resuelve expirados
```

### 5. F_REVENUE_SPLIT — Reparto Ponderado por Armonía (Ecuación Amid)
```yaml
functor: "F_REVENUE_SPLIT"
source: "Amid Equation (Local per nodo)"
target: "Consorcio (Global Revenue Split)"
creedoSet: "C_Distributivo"
structurePreserved:
  - "harmonyWeighted: αʰ_nodo / Σ αʰ_total"
  - "contributionVectors: ContributionVector[]"
  - "verifiedWork: RAO[] (provenancia, emisor, permisos, estado)"
  - "nodeMode: 'postmonetario' (ZNU) | 'conectado' (USDC via priceParity)"
transform: |
  // revenueSplit.harmonyWeighted = Σ (αʰ_i · contribution_i) / Σ αʰ_i
  // Postmonetario: split en ZNU/CaaS
  // Conectado: split en USDC via priceParity (Nivel 3 ReFi)
  // Leyes MJ: Ley I (no dañar base), Ley II (AUT×CDS), Ley III (lucidez/triaxial)
```

## KPIs de Éxito (No Negociables)

| Dimensión | Métrica | Target | Verificación |
|-----------|---------|--------|--------------|
| **Epistémica** | `coberturaPI` | 100% nodos + módulos | `eslint-plugin-alraico` |
| **Estabilidad** | `αʰ_consorcio > κ_consorcio` | αʰ > 0.75, κ < 0.6 | CredoSet registry cross-nodos |
| **Reconfiguración** | `frecuencia_carmis_federado` | < 5% eventos globales | GitHub Actions + nodos logs |
| **Verificación** | `triaxial_pass_rate_nodos` | 100% features × 3 nodos | Mental+Sim+Lab logs |
| **No-absorción** | `boundary_violations_federado` | 0 | boundaries.ts enforce cross-nodos |
| **Transducción** | `functor_coverage_inter_nodos` | 100% specs (5 funtores base) | SPEC_INDEXER graph |
| **Pilotos** | `lab_nodos_activos_federados` | ≥ 3 nodos (Feria, Samay, Colonya) | Deploy status + health checks |
| **Legal** | `license_conflicts_consorcio` | 0 (CC BY-NC-ND aislado) | LICENSE_AUDIT_CONSORCIO.md |
| **Soberanía** | `AUT×CDS_nodos_federados` | > 0.8 c/nodo | Capa 2 metrics + trustlines |
| **Económica** | `líneas_A_E_facturando_consorcio` | ≥ 3 líneas (ZNU + USDC + CaaS) | Revenue split Amid |

## Vasos Comunicantes Obligatorios

```markdown
# En CUALQUIER cambio al Consorcio:

## Decisión EBD
Ver decisión D1: adopción arquitectura anfibia nativa → [EBD-D1](docs/research_output/04_Documento_Diseno_Basado_Evidencia_EBD.md#2)

## Validación Estratégica
Decisión DV-01 aprobada: federación trustlines simétricas → [DV-01](docs/research_output/06_Memorandum_Validacion_Estrategica.md#dv-01)

## KPI Target
Disponibilidad federada 99.9% → [KPI-Federation-Availability](src/core/lib/federation/FederationHealth.test.ts)

## Código Fuente
γ-CARMIS federado logic → [src/core/lib/federation/gamma-carmis-federated.ts:L45-L80](src/core/lib/federation/gamma-carmis-federated.ts#L45-L80)

## Dato Bruto
Benchmark trustlines latencia → [data/benchmark/trustlines_latency_v20261212.csv](data/benchmark/trustlines_latency_v20261212.csv)

## Riesgo
R1: Trustline asymmetry attack → [R1](docs/research_output/06_Memorandum_Validacion_Estrategica.md#r1)

## Paper Resultado
White Paper Consorcio Alrac → [docs/research_output/03_White_Paper_Consorcio_Alrac.md](docs/research_output/03_White_Paper_Consorcio_Alrac.md)
```

## Referencias
- `mapa-mecanica-alraico.md` — Mecánica extraída (roba-como-artista)
- `remezcla-consorcio.md` — Adaptación Latina + arquitectura anfibia
- `plan-asimilacion-proyectos.md` — Cronograma 10 proyectos
- `hscsg_definition.md` — Principio Anfibio (§60.2), Leyes MJ, Arquitectura 5 capas
- `src/core/lib/loopEngine.ts` — Kernel Alráico nativo
- `src/core/lib/credoSet.ts` — 𝕮 registry
- `src/core/lib/boundaries.ts` — Leyes MJ hard-coded
- `packages/arm-core/src/lib/valueDual.ts` — Arquitectura anfibia
- `openspec/specs/alrac-*.md` — Specs módulos asimilados