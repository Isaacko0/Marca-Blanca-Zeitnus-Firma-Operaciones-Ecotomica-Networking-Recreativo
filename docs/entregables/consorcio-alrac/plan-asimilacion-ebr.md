# Plan de Asimilación: EBR (Economía Basada en Recursos) → hscsg-ebr-kernel

> **Metodología:** HSCSG v15 OS — 8 Fases Metateóricas (Unified Assimilation Science) + γ-CARMIS Gate + Verificación Triaxial + Vasos Comunicantes Totales.

---

## Resumen Ejecutivo EBR

| Proyecto | Prioridad | Tipo | Dominio | Est. Esfuerzo | Nodos Piloto Objetivo |
|----------|-----------|------|---------|---------------|---------------------|
| **EBR Teoría Completa** | **CRÍTICA** | Paper/Teoría (300+ págs) | Capa 0, 1, 2, 4 (Epistémica, Física, Interop, Gob) | 4 semanas | Feria, Samay, Colonya (los 3) |

**Dependencia:** Requiere `hscsg-sistema-alraico` kernel (ya asimilado, commit `1b02b23`, tag `feat/v1.0-alraico-kernel`).

---

## Estado Actual (Post mapa-mecanica + remezcla)

- ✅ **Fase 0**: Backup `HSCSG_v15_OS_BACKUP_20261212_004612.tar.gz` (compartido con Alráico)
- ✅ **Fase 1**: Transducción epistémica → `mapa-mecanica-ebr.md` + `𝕮_fuente` mapeado (8 𝕮, αʰ 0.78-0.87 > κ 0.5-0.6)
- ✅ **Fase 3 (parcial)**: `remezcla-ebr.md` — arquitectura, 7 módulos + cross-cutting, 8 funtores, plan fases
- ⏳ **Fase 2**: License Audit (EBR Hub / Dario Norberto Ruiz 2026 — verificar licencia exacta)
- ⏳ **Fase 3 (completa)**: 8 specs OpenSpec + architecture doc
- ⏳ **Fase 4**: γ-CARMIS Gate (7 módulos = ΣPᵢ alta → dividir en 2-3 PRs escalonados)
- ⏳ **Fase 5**: Isomorfismo Leyes MJ + Daly's 3 rules hard-coded en boundaries.ts
- ⏳ **Fase 6**: 20-Límites Scan (eslint-plugin-alraico)
- ⏳ **Fase 7**: Nodo Piloto Lab (Feria, Samay, Colonya con módulos EBR)
- ⏳ **Fase 8**: Commits + Tags + Zenodo

---

## Detalle Fases EBR

### Fase 0: Backup (✅ Completado - Compartido)
```bash
# Ya ejecutado: HSCSG_v15_OS_BACKUP_20261212_004612.tar.gz (97MB)
```

### Fase 1: Transducción Epistémica (✅ Completado)
**Mapeo 𝕮_fuente EBR (preliminar de mapa-mecanica-ebr.md):**

| Módulo | 𝕮_fuente | αʰ | κ | Dominio HSCSG | Capa |
|--------|----------|-----|---|---------------|------|
| Resource Inventory | `C_EBR_Inventory` | 0.85 | 0.55 | Contable-Física | 1 |
| Circular Design | `C_EBR_Circular` | 0.83 | 0.55 | Contable-Física | 1 |
| Allocation Engine | `C_EBR_Allocation` | 0.80 | 0.60 | Interoperabilidad | 2 |
| Access Rights | `C_EBR_Access` | 0.82 | 0.55 | Interoperabilidad | 2 |
| Automation Engine | `C_EBR_Automation` | 0.78 | 0.60 | Epistémica | 0 |
| Liquid Holocracy | `C_EBR_Gov` | 0.81 | 0.55 | Gobernanza | 4 |
| Reputation | `C_EBR_Reputation` | 0.79 | 0.60 | Interoperabilidad | 2 |
| **9 Fronteras (cross)** | `C_EBR_Planetary` | **0.87** | **0.50** | Transversal | 0/1/4 |

**Verificación:** Todos αʰ > κ ✅. `C_EBR_Planetary` tiene αʰ más alta (0.87) por ser constraint biofísico hard.

---

### Fase 2: License Audit (⏳ Próximo Paso Inmediato)

**Fuente:** `Economía Basada en Recursos Teoría Completa.md` — EBR Hub, Dario Norberto Ruiz, 2026.

**Acciones:**
1. Verificar licencia exacta en documento original / repositorio EBR Hub
2. Si **CC0 / MIT / Apache-2.0 / CC-BY** → OK, asimilación completa
3. Si **CC BY-NC / CC BY-NC-SA / CC BY-NC-ND** → **AISLAR** en `docs/_licencia_incompatible/ebr/`
   - Solo extraer lógica pura (tipos, algoritmos, arquitectura)
   - NO copiar texto, terminología, estructura documental
   - Documentar en `LICENSE_AUDIT_ebr.md` con decisión

**Entregable:** `docs/LICENSE_AUDIT_ebr.md` + decisión Go/No-Go por módulo.

---

### Fase 3: Integración por Funtor (8 Specs OpenSpec + Architecture Doc)

**Specs a crear en `openspec/specs/`:**

| # | Spec | 𝕮 | Funtores principales | Verificación |
|---|------|-----|---------------------|--------------|
| 1 | `alrac-ebr-inventory.md` | `C_EBR_Inventory` | `F_INVENTORY_TQ` → TQ Ledger | Mental: TS types; Sim: property tests sensors; Lab: Feria water/soil |
| 2 | `alrac-ebr-circular.md` | `C_EBR_Circular` | `F_CIRCULAR_TQ` → TQ decay/regen | Mental: Daly's 3 rules coded; Sim: entropy models; Lab: Samay compost |
| 3 | `alrac-ebr-allocation.md` | `C_EBR_Allocation` | `F_ALLOCATION_GAMMA` → γ-CARMIS | Mental: optimization TS; Sim: 4-agent allocation; Lab: Colonya energy |
| 4 | `alrac-ebr-access.md` | `C_EBR_Access` | `F_ACCESS_RAO` → RAO provenance | Mental: use-rights TS; Sim: access patterns; Lab: all nodes |
| 5 | `alrac-ebr-automation.md` | `C_EBR_Automation` | `F_AUTOMATION_MESH` → agentMesh | Mental: skill spawning TS; Sim: agent spawn; Lab: Feria irrigation |
| 6 | `alrac-ebr-holocracy.md` | `C_EBR_Gov` | `F_HOLOCRACY_TRIAXIAL` → arbiter | Mental: consent TS; Sim: decision ladder; Lab: Samay governance |
| 7 | `alrac-ebr-reputation.md` | `C_EBR_Reputation` | `F_REPUTATION_AUT_CDS` → AUT/CDS | Mental: vectors TS; Sim: reputation dynamics; Lab: all nodes |
| 8 | `alrac-9-fronteras.md` | `C_EBR_Planetary` | `F_PLANETARY_KAPPA` → κ per 𝕮 | Mental: 9 boundaries TS; Sim: threshold crossing; Lab: all nodes KPIs |

**Architecture Doc:** `docs/hscsg-ebr-kernel_architecture.md` (diagramas Mermaid: capas, funtores, γ-CARMIS, anfibio, triaxial, 9 fronteras).

**Formato cada spec:** Frontmatter YAML + 𝕮 CredoSet + Funtores + Verificación triaxial + Anti-rules + KPIs + Vasos comunicantes (ver `alrac-loop-engine.md` como template).

---

### Fase 4: γ-CARMIS Gate

**Cálculo ΣPᵢ_nueva (estimado):**

| Componente | Pᵢ (carga epistémica) |
|------------|----------------------|
| 8 specs OpenSpec | 8 × 0.05 = 0.40 |
| 7 módulos TypeScript | 7 × 0.08 = 0.56 |
| 8 funtores transducción | 8 × 0.04 = 0.32 |
| boundaries.ts updates (9 fronteras + Daly) | 0.15 |
| credoSet.ts registrations (8 𝕮) | 8 × 0.02 = 0.16 |
| valueDual.ts integration | 0.08 |
| gamma-carmis-federado updates | 0.10 |
| **ΣPᵢ_total** | **1.77** |

**κ_HSCSG = 0.6** → **ΣPᵢ (1.77) > κ (0.6) → RECONFIGURACIÓN OBLIGATORIA**

**Estrategia de mitigación (dividir en PRs escalonados):**

| PR | Módulos | ΣPᵢ_parcial | Acción |
|----|---------|-------------|--------|
| **PR-1** | inventory + circular + 9-fronteras (core físico) | 0.65 | Ligeramente > κ → γ-CARMIS monitor + reconfig si needed |
| **PR-2** | allocation + access + reputation (interop) | 0.58 | < κ → safe merge |
| **PR-3** | automation + holocracy (epistémica/gob) | 0.54 | < κ → safe merge |

**Regla:** Cada PR debe pasar triaxial verification ANTES del siguiente.

---

### Fase 5: Isomorfismo Leyes MJ + Daly's 3 Rules

| Ley MJ | Implementación EBR | Verificación |
|--------|-------------------|--------------|
| **Ley I: No dañar base material/personas** | `boundaries.ts` deny: `TQ≠fiat`, `extraction>regeneration`, `waste>absorption` | `boundaries.test.ts` pass |
| **Ley II: Ganarse vida soberanizando (AUT×CDS)** | `reputation.ts` AUT vectors + CDS score = `verifyAutCds()` | `aut-cds.test.ts` pass |
| **Ley III: Lucidez, nunca engañar** | Triaxial verification obligatoria en allocation/holocracy | `triaxial.test.ts` pass |

**Daly's 3 Rules → Código (Hard-coded en boundaries.ts + circular-design.ts):**

```typescript
// boundaries.ts deny rules (NUEVAS para EBR)
deny: [
  // ... existentes ...
  "renewable_extraction > regeneration_rate",      // Daly Rule 1
  "nonrenewable_use > renewable_substitution_rate", // Daly Rule 2
  "waste_generation > ecosystem_absorption_capacity", // Daly Rule 3
  "planetary_boundary_crossed",                     // 9 fronteras
]

// circular-design.ts: TQ Ledger enforces Daly Rule 1
// TQ = 1 kWh, ±500 HARD → extracción ≤ regeneración por diseño
// ZNU decay (5-10%/año) → sustitución no renovables
// valueDual.ts nodeMode='postmonetario' → residuos = 0 por definición
```

---

### Fase 6: 20-Límites Scan

```bash
npx eslint --plugin alraico src/core/lib/ebr-*/ --ext .ts
npx eslint --plugin alraico capa-*/ebr-* --ext .ts
```

**Target:** 0 violations en L1,L5,L6,L7,L9,L14,L20 (ERROR level).

**Límites críticos para EBR:**
- **L1** (Punto Ciego): Inventario sin sensores reales → mock data en spec
- **L5** (PI Violation): Módulo sin `incapacidadDeclarada[]` en spec
- **L6** (Conceptos Huecos): Interfaces sin `makeXState()` ni tests
- **L7** (HD): Copia terminología EBR sin funtor de transducción
- **L9** (Sobrecarga): ΣPᵢ > κ en PR (mitigado con PRs escalonados)
- **L14** (Identidad Sintomática): Naming `EbrFix*`, `EbrHandle*` sin arquitectura
- **L20** (Cinismo): Comentarios "esto nunca va a funcionar en LATAM"

---

### Fase 7: Nodo Piloto Lab Verification

| Nodo | Módulos EBR a Deploy | KPIs 9 Fronteras | Triaxial |
|------|---------------------|------------------|----------|
| **Feria** (Conuquera, ESP32) | inventory (agua/suelo), circular (compost), automation (riego), reputation | Agua dulce, Uso suelo, Biodiversidad, Ciclo N/P | Mental+Sim+Lab ✅ |
| **Samay** (Permacultura, Pi) | inventory (biodiversidad), circular (diseño regenerativo), holocracy (gobernanza), reputation | Biodiversidad, Uso suelo, Cambio climático, Químicos | Mental+Sim+Lab ✅ |
| **Colonya** (Urbano, Server) | inventory (energía/residuos), allocation (energía), automation (IoT), reputation | Cambio climático, Agua dulce, Acidificación océanos, Químicos | Mental+Sim+Lab ✅ |

**Script:** `scripts/lab-verify-ebr.sh` — automatizado, reporta métricas reales + triaxial passed.

---

### Fase 8: Commit + Push + Tag + Zenodo

**Tags por PR:**
- `feat/v1.0-ebr-inventory` + `feat/v1.0-ebr-circular` + `docs/v1.0-ebr-9-fronteras`
- `feat/v1.0-ebr-allocation` + `feat/v1.0-ebr-access` + `feat/v1.0-ebr-reputation`
- `feat/v1.0-ebr-automation` + `feat/v1.0-ebr-holocracy`

**Zenodo deposits (si paper/docs):**
- `docs/v1.0-ebr-teoria-completa` → DOI + datos crudos (inventario sensores) + scripts reproducción

**Vasos comunicantes por commit:**
```
[repo:hscsg-ebr-kernel] [alraico:loopEngine] [credo:registro] [carmis:trigger|reconfig]
[triaxial:mental|sim|lab] [limite:L1-L20] [functor:F_INVENTORY_TQ|F_CIRCULAR_TQ|F_ALLOCATION_GAMMA|F_ACCESS_RAO|F_AUTOMATION_MESH|F_HOLOCRACY_TRIAXIAL|F_REPUTATION_AUT_CDS|F_PLANETARY_KAPPA]
[capa:0|1|2|4] [boundary:deny|allow] [mj:LeyI|LeyII|LeyIII] [mon:TQ|ZNU] [revenue:amid]
[daly:rule1|rule2|rule3] [ostrom:commons] [planetary:9boundaries] [license:audit]
[pi:incapacidad] [canvas:20limites]
```

---

## Cronograma Estimado (4 Semanas)

```
SEMANA 1:  Fase 2 (License Audit) + Fase 3 (8 specs OpenSpec + architecture doc)
           ├── License decision (Día 1)
           ├── Specs 1-4 (Días 2-4)
           ├── Specs 5-8 (Días 5-6)
           └── Architecture doc (Día 7)

SEMANA 2:  Fase 3 (Implementación TypeScript) + Fase 4 (γ-CARMIS Gate PR-1)
           ├── Módulos 1-3 (inventory, circular, 9-fronteras) (Días 1-4)
           ├── PR-1 + γ-CARMIS + Triaxial (Días 5-7)

SEMANA 3:  Fase 4 (PR-2 + PR-3) + Fase 5 (MJ Isomorfismo + Daly Rules)
           ├── Módulos 4-6 (allocation, access, reputation) (Días 1-3)
           ├── PR-2 + Triaxial (Días 4-5)
           ├── Módulos 7-8 (automation, holocracy) (Días 6-7)

SEMANA 4:  Fase 5 (completar) + Fase 6 (20-Límites) + Fase 7 (Lab) + Fase 8 (Commits)
           ├── Daly rules hard-coded + boundaries.ts (Días 1-2)
           ├── 20-Límites Scan + fixes (Días 3-4)
           ├── Deploy 3 nodos + lab-verify-ebr.sh (Días 5-6)
           ├── Commits + Tags + Push + Zenodo (Día 7)
```

---

## Criterios Go/No-Go Específicos EBR

| Métrica | Threshold | Acción si Excede |
|---------|-----------|------------------|
| `License Conflict` | CC BY-NC-ND detectado | **Aislar** en `docs/_licencia_incompatible/ebr/` — solo lógica pura |
| `ΣPᵢ_PR > κ_HSCSG` | > 0.6 | **Dividir PR** + γ-CARMIS monitor + aprobación triaxial |
| `Daly Rule Violation` | > 0 en boundaries.ts | **Bloquear merge** — fix circular-design.ts primero |
| `Planetary Boundary Crossed` | κ per 𝕮 excedido en nodo | **γ-CARMIS trigger** → reconfig automática (no parche) |
| `Triaxial Pass Rate` | < 100% en cualquier eje | **No deploy** — fix mental/sim/lab antes |
| `AUT/CDS Nodo con EBR` | < 0.75 | **No federar** — madurar módulos reputation/inventory primero |

---

## Recursos Necesarios EBR

| Recurso | Estado | Acción |
|---------|--------|--------|
| **Licencia EBR Hub confirmada** | ❓ Pendiente | Verificar Día 1 Semana 1 |
| **Sensores IoT mock data** | ✅ Disponible | `data/mock/sensors/` en repo |
| **ICE/Ecoinvent catalog subset** | 🟡 Parcial | Completar para `resource-inventory.ts` |
| **4-agent EBR scenarios** | ❌ Pendiente | Crear en `scripts/alrac-simulation-runner.py` |
| **Nodos piloto hardware** | 🟡 3/3 activos | Validar ESP32/Pi/Server connectivity |
| **WhatsApp Business API** | ❌ Pendiente | Solo para alertas γ-CARMIS (opcional MVP) |

---

## Vasos Comunicantes Maestros EBR

| Vaso | Conecta | Spec OpenSpec |
|------|---------|---------------|
| `[repo:hscsg-ebr-kernel]` | EBR Kernel → Consorcio Alrac | `alrac-ebr-*.md` |
| `[repo:hscsg-sistema-alraico]` | Kernel Alráico → EBR modules | `alrac-loop-engine.md` |
| `[repo:arm-core]` | ARM TQ/ZNU → EBR inventory/circular | `valueDual.ts`, `TQ Ledger` |
| `[repo:solarpunk]` | Solarpunk ITC → EBR ZNU/TQ | `F_ITC_ZNU`, `F_CDS_OAD_COS` |
| `[alraico:loopEngine]` | Motor → allocation/automation loops | `alrac-ebr-allocation.md` |
| `[aut:CDS]` | AUT/CDS registry → EBR reputation | `alrac-ebr-reputation.md` |
| `[mon:TQ]` | TQ Ledger → EBR inventory/circular | `alrac-ebr-inventory.md` |
| `[mon:ZNU]` | ZNU flow → EBR allocation/access | `alrac-ebr-allocation.md` |
| `[mj:LeyI\|LeyII\|LeyIII]` | Leyes MJ → EBR boundaries | `boundaries.ts` deny rules |
| `[daly:rule1\|rule2\|rule3]` | Daly Rules → EBR circular design | `alrac-ebr-circular.md` |
| `[ostrom:commons]` | Ostrom Commons → EBR holocracy | `alrac-ebr-holocracy.md` |
| `[planetary:9boundaries]` | 9 Fronteras → κ per 𝕮 + boundaries | `alrac-9-fronteras.md` |
| `[canvas:20limites]` | 20 Límites → Linter + γ-CARMIS | `alrac-20-limites.md` |

---

*Plan generado aplicando **hscsg-unified-assimilation-science** (8 fases) + **hscsg-orquestador-skills** (router + vasos comunicantes) sobre **mapa-mecanica-ebr.md** + **remezcla-ebr.md**. Listo para ejecutar Fase 2 → Fase 8.*