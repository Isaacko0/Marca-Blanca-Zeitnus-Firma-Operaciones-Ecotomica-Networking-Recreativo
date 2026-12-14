# Arquitectura Consorcio Alrac — Federación de Nodos Soberanos

> **Documento vivo** — Espejo de `openspec/specs/alrac-consorcio.md` + `alrac-loop-engine.md` + `alrac-20-limites.md` con diagramas Mermaid para papers/docs.

---

## Visión General

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                           CONSORCIO ALRAC (Metaproyecto)                            │
│          Federación de nodos soberanos con AUT/CDS verificado + γ-CARMIS           │
└─────────────────────────────────────────────────────────────────────────────────────┘
                                    │
        ┌───────────────────────────┼───────────────────────────┐
        ▼                           ▼                           ▼
┌───────────────────┐       ┌───────────────────┐       ┌───────────────────┐
│    NODO FERIA     │◄──────┤    NODO SAMAY     │◄──────┤   NODO COLONYA    │
│  (Conuquera/ESP32)│Trustline│ (Permacultura)    │Trustline│ (Urbano/Server)   │
│  AUT: 0.85        │Simétrica│  AUT: 0.78        │Simétrica│  AUT: 0.72        │
│  CDS: 0.82        │         │  CDS: 0.85        │         │  CDS: 0.79        │
└───────────────────┘         └───────────────────┘         └───────────────────┘
        │                           │                           │
        └───────────────────────────┼───────────────────────────┘
                                    ▼
                    ┌───────────────────────────────┐
                    │      γ-CARMIS FEDERADO        │
                    │  (Monitorea ΣPᵢ global/nodo)  │
                    │  Dispara reconfig si          │
                    │  ΣPᵢ_nodo > κ_nodo (0.6)      │
                    └───────────────────────────────┘
                                    │
                    ┌───────────────┴───────────────┐
                    ▼                               ▼
            ┌─────────────────┐             ┌─────────────────┐
            │  Ecuación Amid  │             │  ValueDual.ts   │
            │  (Revenue Split)│             │  (Anfibio)      │
            │  αʰ-weighted    │             │  ZNU ↔ USDC     │
            └─────────────────┘             └─────────────────┘
```

---

## 5 Capas + 0 + 0.5 (Replicadas por Nodo)

```mermaid
graph TB
    subgraph "Capa 0: Epistémica (Amid/Yoka)"
        PI[Principio de Incapacidad]
        CREDOS[𝕮 Registry]
        GAMMA[γ-CARMIS]
        TRIAXIAL[Triaxial Verification]
        LIMITES[20 Límites]
        AEI[AEI]
    end
    
    subgraph "Capa 0.5: Normativa (Javier)"
        PRINCIPLES[7 Principios]
        ANTI_RULES[5 Anti-reglas]
        CATLAS[𝕮-Atlas]
        BIAS[Bias Interruption]
    end
    
    subgraph "Capa 1: Contable-Física (Cergio/TQ)"
        TQ[TQ Ledger ±500 HARD]
        SYMMETRIC[Symmetric Limits]
        ENERGY[ICE/Ecoinvent Catalog]
        NFC[NFC Offline]
        PROHIBITION[TQ≠fiat HARD]
    end
    
    subgraph "Capa 2: Interoperabilidad (Isaac/HSCSG)"
        CAAS[CaaS]
        AUT[AUT Vectors]
        CDS[CDS]
        RAO[RAO]
        AUTOMATON[Autómata E²R]
        FEDERATION[Federación Trustlines]
    end
    
    subgraph "Capa 3: Membrana Fiat (Zeitnus)"
        ZNU[ZNU Pool]
        COOP[Cooperativa]
        BRIDGE[Bridge Anfibio]
        PRICE_PARITY[PriceParity Oracle N3]
    end
    
    subgraph "Capa 4: Gobernanza Transversal"
        TRIAXIAL_ARB[Triaxial Arbiter]
        GAMMA_PROTO[γ-CARMIS Protocol]
        DECISION[Decision Ladder]
        LICENSE[License Audit]
        REVENUE[Revenue Split Amid]
    end
    
    PI --> CREDOS
    CREDOS --> GAMMA
    GAMMA --> TRIAXIAL
    TRIAXIAL --> LIMITES
    
    PRINCIPLES --> ANTI_RULES
    ANTI_RULES --> CATLAS
    CATLAS --> BIAS
    
    TQ --> SYMMETRIC
    SYMMETRIC --> ENERGY
    ENERGY --> NFC
    NFC --> PROHIBITION
    
    CAAS --> AUT
    AUT --> CDS
    CDS --> RAO
    RAO --> AUTOMATON
    AUTOMATON --> FEDERATION
    
    ZNU --> COOP
    COOP --> BRIDGE
    BRIDGE --> PRICE_PARITY
    
    TRIAXIAL_ARB --> GAMMA_PROTO
    GAMMA_PROTO --> DECISION
    DECISION --> LICENSE
    LICENSE --> REVENUE
    
    %% Cross-layer funtores
    FEDERATION -.->|F_AUT_CDS| AUT
    FEDERATION -.->|F_TQ_ENERGY| TQ
    FEDERATION -.->|F_ZNU_FLOW| ZNU
    FEDERATION -.->|F_GAMMA_CARMIS| GAMMA
    REVENUE -.->|F_REVENUE_SPLIT| ZNU
```

---

## Funtores de Transducción Inter-Nodos (5 Base)

```mermaid
graph LR
    subgraph "Nodo A"
        AUT_A[AUT/CDS Registry]
        TQ_A[TQ Ledger]
        ZNU_A[ZNU Pool]
        GAMMA_A[Overloads]
        AMID_A[Amid Eq Local]
    end
    
    subgraph "€ Creeófilos"
        C_SOB[C_Soberania]
        C_ENE[C_Energetico]
        C_MON[C_Monetario]
        C_EPI[C_Epistemico_Federado]
        C_DIS[C_Distributivo]
    end
    
    subgraph "Nodo B"
        AUT_B[AUT/CDS Registry]
        TQ_B[TQ Ledger]
        ZNU_B[ZNU Pool]
        GAMMA_FED[γ-CARMIS Federado]
        AMID_GLOBAL[Amid Eq Global]
    end
    
    AUT_A -->|F_AUT_CDS| C_SOB
    C_SOB -->|transduce| AUT_B
    
    TQ_A -->|F_TQ_ENERGY| C_ENE
    C_ENE -->|transduce| TQ_B
    
    ZNU_A -->|F_ZNU_FLOW| C_MON
    C_MON -->|transduce| ZNU_B
    
    GAMMA_A -->|F_GAMMA_CARMIS| C_EPI
    C_EPI -->|transduce| GAMMA_FED
    
    AMID_A -->|F_REVENUE_SPLIT| C_DIS
    C_DIS -->|transduce| AMID_GLOBAL
```

---

## Estados de Nodo (Health Check)

```mermaid
stateDiagram-v2
    [*] --> SEMILLA: Nuevo nodo
    SEMILLA --> BROTE: AUT>0.5 && CDS>0.5 && Triaxial passed
    BROTE --> ARBOL: AUT>0.7 && CDS>0.7 && Trustlines activas
    ARBOL --> BOSQUE: AUT>0.85 && CDS>0.8 && Federado 3+
    BOSQUE --> SEMILLA: γ-CARMIS reconfig (ΣPᵢ > κ)
    
    SEMILLA --> [*]: Fallo triaxial / License conflict
    BROTE --> SEMILLA: AUT/CDS decay > 30 días
    ARBOL --> BROTE: Trustline rota / γ-CARMIS trigger
    BOSQUE --> ARROL: Nodo sale federación
```

---

## γ-CARMIS Flujo (Kernel + Federado)

```mermaid
sequenceDiagram
    participant NodoA as Nodo A
    participant NodoB as Nodo B
    participant NodoC as Nodo C
    participant GammaFed as γ-CARMIS Federado
    
    loop Cada tick (1000ms)
        NodoA->>NodoA: detectOverloads() → overloads[]
        NodoB->>NodoB: detectOverloads() → overloads[]
        NodoC->>NodoC: detectOverloads() → overloads[]
        
        alt overloads.length > 0
            NodoA->>GammaFed: overloads (module, kappa, alphaH)
            NodoB->>GammaFed: overloads
            NodoC->>GammaFed: overloads
            
            GammaFed->>GammaFed: ΣPᵢ_global = Σ ΣPᵢ_nodo
            
            alt ΣPᵢ_global > κ_consorcio (0.6)
                GammaFed->>GammaFed: simulateReconfig() → ReconfigurationPlan
                GammaFed->>NodoA: reconfig actions (enableLucidez, activateAgent, etc.)
                GammaFed->>NodoB: reconfig actions
                GammaFed->>NodoC: reconfig actions
            else
                GammaFed->>NodoA: monitor only
                GammaFed->>NodoB: monitor only
                GammaFed->>NodoC: monitor only
            end
        end
        
        NodoA->>NodoA: 6 loops reparación (cds, symbiosky, agent, por, regen, audit)
        NodoB->>NodoB: 6 loops reparación
        NodoC->>NodoC: 6 loops reparación
        
        NodoA->>NodoA: detectResonances() → synergies
        NodoB->>NodoB: detectResonances()
        NodoC->>NodoC: detectResonances()
    end
```

---

## Arquitectura Anfibia (ValueDual.ts)

```mermaid
graph LR
    subgraph "Lógica Pura (Agnóstica)"
        CORE[valueDual.ts\ntoDualValue()\ncomputeDualMetrics()]
    end
    
    subgraph "Modo Postmonetario (Default HSCSG)"
        ZNU[ZNU/CaaS\nsin conversión USD\nnodeMode='postmonetario']
    end
    
    subgraph "Modo Conectado (Nivel 3 ReFi)"
        USDC[USDC via priceParity\noráculo ZNU/USD\nnodeMode='conectado']
    end
    
    subgraph "Render / UI"
        AGENCIA[/agencia screen\ntoggle modo\nlabels dinámicos]
    end
    
    CORE --> ZNU
    CORE --> USDC
    ZNU --> AGENCIA
    USDC --> AGENCIA
    
    style CORE fill:#f9f,stroke:#333
    style ZNU fill:#bbf,stroke:#333
    style USDC fill:#bfb,stroke:#333
    style AGENCIA fill:#ffb,stroke:#333
```

---

## Verificación Triaxial (Definition of Done)

```mermaid
graph TB
    subgraph "Mental (Type Level)"
        TSC[tsc --noEmit]
        MADGE[madge --circular]
        OPENSPEC[openspec validate]
        MENTAL_PASS[0 errores + 0 circular + specs válidas]
    end
    
    subgraph "Simulación (Property Level)"
        FASTCHECK[fast-check 1000+ iter]
        FOUR_AGENT[4-agent scenarios]
        CHAOS[chaos testing]
        SIM_PASS[100% properties + stable agents]
    end
    
    subgraph "Laboratorio (Real Level)"
        DEPLOY[scripts/lab-verify.sh]
        FERIA[Feria Conuquera ESP32]
        SAMAY[Samay Permacultura Pi]
        COLONYA[Colonya Urbana Server]
        ARCHI[ArchiDiagram]
        FEBHOUSE[Febhouse]
        MEMGEN[Memegen]
        LAB_PASS[Métricas reales + triaxial passed]
    end
    
    TSC --> MENTAL_PASS
    MADGE --> MENTAL_PASS
    OPENSPEC --> MENTAL_PASS
    
    FASTCHECK --> SIM_PASS
    FOUR_AGENT --> SIM_PASS
    CHAOS --> SIM_PASS
    
    DEPLOY --> FERIA
    DEPLOY --> SAMAY
    DEPLOY --> COLONYA
    DEPLOY --> ARCHI
    DEPLOY --> FEBHOUSE
    DEPLOY --> MEMGEN
    FERIA --> LAB_PASS
    SAMAY --> LAB_PASS
    COLONYA --> LAB_PASS
    ARCHI --> LAB_PASS
    FEBHOUSE --> LAB_PASS
    MEMGEN --> LAB_PASS
    
    MENTAL_PASS --> TRIAXIAL_DONE[TRIAXIAL PASSED ✅]
    SIM_PASS --> TRIAXIAL_DONE
    LAB_PASS --> TRIAXIAL_DONE
    
    TRIAXIAL_DONE --> MERGE[MERGE ALLOWED]
    
    style TRIAXIAL_DONE fill:#bfb,stroke:#333
    style MERGE fill:#bfb,stroke:#333
```

---

## Vasos Comunicantes Maestros (Cross-Repo)

| Vaso | Conecta | Spec OpenSpec |
|------|---------|---------------|
| `[repo:hscsg-sistema-alraico]` | Kernel → Todos módulos | `alrac-loop-engine.md` |
| `[repo:arm-core]` | ARM → ZNU/TQ/CaaS | `alrac-arm-core.md` (futuro) |
| `[repo:solarpunk]` | Solarpunk → Integral+ZNU | `alrac-solarpunk.md` (futuro) |
| `[repo:gaia]` | Gaia → Gobernanza Capa 4 | `alrac-governance.md` (futuro) |
| `[repo:psycheros]` | Psycheros → Convergencia | `alrac-psycheros.md` (futuro) |
| `[alraico:loopEngine]` | Motor → γ-CARMIS Federado | `alrac-loop-engine.md` |
| `[aut:CDS]` | AUT/CDS Registry → Revenue Split | `alrac-consorcio.md` |
| `[mon:ZNU]` | ZNU Flow → ValueDual Anfibio | `alrac-consorcio.md` |
| `[mj:LeyI\|LeyII\|LeyIII]` | Leyes MJ → Boundaries Fail-Closed | `alrac-loop-engine.md` |
| `[canvas:20limites]` | 20 Límites → Linter + γ-CARMIS | `alrac-20-limites.md` |

---

## KPIs Consorcio (Dashboard `/consorcio`)

| Dimensión | Métrica | Target | Fuente |
|-----------|---------|--------|--------|
| **Epistémica** | `coberturaPI` | 100% nodos+módulos | eslint-plugin-alraico |
| **Estabilidad** | `αʰ_consorcio > κ_consorcio` | αʰ>0.75, κ<0.6 | CredoSet registry |
| **Reconfiguración** | `frecuencia_carmis_federado` | <5% eventos globales | GitHub Actions + logs |
| **Verificación** | `triaxial_pass_rate_nodos` | 100% × 3 nodos | Mental+Sim+Lab logs |
| **No-absorción** | `boundary_violations_federado` | 0 | boundaries.ts enforce |
| **Transducción** | `functor_coverage_inter_nodos` | 100% (5 funtores) | SPEC_INDEXER graph |
| **Pilotos** | `lab_nodos_activos_federados` | ≥3 (Feria,Samay,Colonya) | Deploy status |
| **Legal** | `license_conflicts_consorcio` | 0 | LICENSE_AUDIT_CONSORCIO.md |
| **Soberanía** | `AUT×CDS_nodos_federados` | >0.8 c/nodo | Capa 2 metrics |
| **Económica** | `líneas_A_E_facturando` | ≥3 (ZNU+USDC+CaaS) | Revenue split Amid |

---

## Próximos Pasos (Inmediatos)

1. **Implementar γ-CARMIS Federado** → `capa-2-interoperabilidad/federation/gamma-carmis-federated.ts`
2. **Implementar Trustlines Simétricas** → `capa-2-interoperabilidad/federation/trustlines.ts`
3. **Registrar 3 Nodos Piloto** → `capa-2-interoperabilidad/federation/aut-cds-registry.ts`
4. **Correr Triaxial Verification** en cada nodo piloto
5. **Documentar en `docs/consorcio-alrac_architecture.md`** (este archivo + diagramas)
6. **Asimilar ARM (5 paquetes)** → Fases 0-8
7. **Asimilar Solarpunk Utopia** → Fases 0-8
8. **Asimilar Gaia/WhatMatters + Psycheros** → Fases 0-8

---

*Arquitectura generada aplicando **hscsg-unified-assimilation-science** (8 fases) + **hscsg-orquestador-skills** (router + vasos comunicantes) sobre **Sistema Alráico** + **HSCSG v15 OS**. Espejo de specs OpenSpec en `openspec/specs/alrac-*.md`.*