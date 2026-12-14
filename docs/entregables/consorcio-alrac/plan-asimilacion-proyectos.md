# Plan de Asimilación: Proyectos Objetivo → Consorcio Alrac

> **Metodología:** HSCSG v15 OS — 8 Fases Metateóricas (Unified Assimilation Science) + γ-CARMIS Gate + Verificación Triaxial + Vasos Comunicantes Totales.

---

## Resumen Ejecutivo

| Proyecto | Prioridad | Tipo | Dominio | Est. Esfuerzo | Nodo Piloto Objetivo |
|----------|-----------|------|---------|---------------|---------------------|
| 1. Sistema Alráico (docs) | **CRÍTICA** | Paper/Teoría | Capa 0 (Epistémica) | 2 semanas | Feria (kernel) |
| 2. ARM (Zentrik/GratiFerría) | **ALTA** | Repo 5 paquetes | Capa 1-3 (Económica/Interop/Fiat) | 4 semanas | Samay (monetaria) |
| 3. Solarpunk Utopia | **ALTA** | Repo 4/5 servicios | Capa 1-2 (Energía/Hábitat) | 3 semanas | Colonya (urbano) |
| 4. Gaia Union / WhatMatters | **MEDIA** | Docs + Repo | Capa 4 (Gobernanza) | 3 semanas | ArchiDiagram |
| 5. Psycheros ALRAC/HSCSG | **MEDIA** | Docs | Capa 0↔4 (Convergencia) | 2 semanas | Febhouse |
| 6. Integral Collective | **MEDIA** | 9 Repos (JSON) | Capa 2 (Loop Integral) | 4 semanas | Samay |
| 7. Trustlines Protocol | **BAJA** | Repo Solidity | Capa 2 (Crédito) | 2 semanas | Feria |
| 8. Sensorica OVN | **BAJA** | Repo Value Eq | Capa 1-2 (Contabilidad) | 2 semanas | Colonya |
| 9. Tekitl (Laravel) | **BAJA** | Repo PHP/TS | Capa 2 (Proyectos FSM) | 3 semanas | ArchiDiagram |
| 10. Duniter/Túmin/PAR | **REF** | Refs monetarios | Capa 1-3 (Referencias) | Continuo | Todos |

---

## Detalle por Proyecto

### 1. Sistema Alráico (Documento Base) — **YA INICIADO**

**Fuente:** `C:\Users\Isaacko0\Downloads\documentos HSCSG\Sistema Alráico Completo.txt` (41,827 líneas, CC0 1.0)

**Estado actual:**
- ✅ Fase 0: Backup creado (ver abajo)
- ✅ Fase 1: Transducción epistémica → `mapa-mecanica-alraico.md` + `𝕮_fuente` extraído
- ✅ Fase 3 (parcial): `remezcla-consorcio.md` + `plan-asimilacion-proyectos.md`
- ⏳ Fase 2: License Audit (CC0 → OK, sin conflictos)
- ⏳ Fase 3 (completa): Spec OpenSpec `alrac-consorcio.md` + `alrac-loop-engine.md` + `alrac-20-limites.md`
- ⏳ Fase 4: γ-CARMIS Gate (calcular ΣPᵢ_nueva para kernel)
- ⏳ Fase 5: Isomorfismo Leyes MJ (verificar boundaries.ts actual)
- ⏳ Fase 6: 20-Límites Scan (eslint-plugin-alraico)
- ⏳ Fase 7: Nodo Piloto (deploy kernel en Feria)
- ⏳ Fase 8: Commit + Tag `feat/v1.0-alraico-kernel`

**Próximos pasos inmediatos:**
1. Crear `openspec/specs/alrac-consorcio.md` (metaproyecto)
2. Crear `openspec/specs/alrac-loop-engine.md` (kernel)
3. Crear `openspec/specs/alrac-20-limites.md` (linter)
3. Ejecutar `npx eslint --plugin alraico src/` → 0 violations L1,L5,L6,L7,L9,L14,L20
4. `npm run verify:triaxial` en Feria
5. Commit + Push + Tag

---

### 2. ARM (Zentrik + GratiFerría) — 5 Paquetes Monorepo

**Fuentes:**
- `https://github.com/zentrik/arm-core` (MIT)
- `https://github.com/zentrik/arm-governance` (MIT)
- `https://github.com/zentrik/arm-marketplace` (MIT)
- `https://github.com/zentrik/arm-identity` (MIT)
- `https://github.com/zentrik/arm-simulator` (MIT)
- GratiFerría patterns: `references/arm-gratiferia-patterns.md`

**Mapeo 𝕮_fuente (preliminar):**
| Paquete | 𝕮_fuente | αʰ | κ | Dominio HSCSG |
|---------|----------|-----|---|---------------|
| arm-core | `C_ARM_Core` | 0.85 | 0.6 | Capa 1 (TQ/ZNU), Capa 2 (CaaS), Capa 3 (Bridge) |
| arm-governance | `C_ARM_Gov` | 0.82 | 0.65 | Capa 4 (Gobernanza transversal) |
| arm-marketplace | `C_ARM_Mkt` | 0.78 | 0.6 | Capa 2 (Intercambio), Capa 3 (Fiat) |
| arm-identity | `C_ARM_ID` | 0.80 | 0.6 | Capa 2 (RAO), Capa 4 (Trust) |
| arm-simulator | `C_ARM_Sim` | 0.75 | 0.65 | Capa 0 (Simulación), Capa 4 (Métricas) |

**Fases planificadas:**
- **Fase 0:** Backup HSCSG
- **Fase 1:** Clone 5 repos + mapear 𝕮_fuente cada uno → `transduction-map-arm.md`
- **Fase 2:** License Audit (MIT → OK)
- **Fase 3:** Extraer lógica pura (valueDual.ts, trustlines, matchmaker, karma, swipe, gobernanza) → `docs/arm_*_backup.md` + `_integration.md` + 5 specs OpenSpec
- **Fase 4:** γ-CARMIS Gate (ΣPᵢ 5 paquetes > κ_HSCSG probable → dividir en 2 PRs: core+governance / marketplace+identity+simulator)
- **Fase 5:** Isomorfismo MJ (Ley I: TQ≠fiat en valueDual; Ley II: AUT×CDS en CaaS; Ley III: triaxial en simulator)
- **Fase 6:** 20-Límites Scan
- **Fase 7:** Deploy en Samay (nodo monetario/permacultura) + Feria (conuquera)
- **Fase 8:** Commits escalonados + tags `feat/v1.0-arm-core`, etc.

**Vasos comunicantes:**
- `[repo:arm-core]` → `[mon:ZNU]` `[mon:TQ]` `[capa:1|2|3]` `[functor:F_ZNU_FLOW]`
- `[repo:arm-governance]` → `[mf:DisCO]` `[mf:Integral]` `[capa:4]` `[functor:F_GOV_SYNC]`
- `[repo:arm-marketplace]` → `[aut:CDS]` `[mon:G1]` `[capa:2|3]` `[functor:F_MKT_CLEARING]`

---

### 3. Solarpunk Utopia — 4/5 Servicios

**Fuente:** `https://github.com/Isaacko0/solarpunk_utopia` (propio, 4 servicios corriendo, ValueFlows Node con import conflicts)

**Servicios:**
1. **ValueFlows Node** — Contabilidad de flujos (import conflicts: relative imports fix needed)
2. **Planning/Intent Casting** — Planificación colaborativa
3. **Resource Management** — Gestión recursos físicos
4. **Network/Coordination** — Coordinación nodos
5. **UI/Dashboard** — Frontend (pendiente)

**Mapeo 𝕮_fuente:**
| Servicio | 𝕮_fuente | αʰ | κ | Dominio HSCSG |
|----------|----------|-----|---|---------------|
| ValueFlows | `C_VF_Accounting` | 0.75 | 0.6 | Capa 1 (Contable), Capa 2 (ITC≈ZNU) |
| Planning | `C_VF_Planning` | 0.72 | 0.65 | Capa 2 (CDS→OAD→COS) |
| Resources | `C_VF_Resources` | 0.70 | 0.6 | Capa 1 (Físico), Capa 2 (ITC) |
| Network | `C_VF_Network` | 0.68 | 0.65 | Capa 2 (Federación), Capa 4 (Gobernanza) |

**Adaptación Anfibia Crítica:**
- ValueFlows usa **ITC (Internal Trade Credits)** con decay, no transferible → **Isomórfico a ZNU** (postmonetario, decay, use-it-or-lose-it)
- Planning usa **CDS→OAD→COS→ITC→FRS loop** → **Isomórfico a LoopEngine γ-CARMIS** (6 loops + resonancia)
- Network usa **ValueFlows vocab** → **Transducir a OpenSpec funtores** (`F_VF_TO_ALRAC`)

**Fases planificadas:**
- **Fase 0:** Backup HSCSG
- **Fase 1:** Clonar + fix relative imports ValueFlows Node → `transduction-map-solarpunk.md`
- **Fase 2:** License Audit (MIT/Apache-2.0 → OK)
- **Fase 3:** Módulos HSCSG: `hscsg-valueflows` (contable), `hscsg-integral-loop` (planning), `hscsg-resource-mgmt` (resources), `hscsg-federation` (network)
- **Fase 4:** γ-CARMIS Gate (4 módulos → ΣPᵢ alta → dividir en 2 PRs)
- **Fase 5:** MJ Isomorfismo (Ley I: ITC≠fiat → ZNU prohibition; Ley II: CDS→OAD→COS = AUT×CDS; Ley III: triaxial verification)
- **Fase 6:** 20-Límites Scan
- **Fase 7:** Deploy en Colonya (urbano) + ArchiDiagram (diseño)
- **Fase 8:** Commits + tags

**Vasos comunicantes:**
- `[repo:solarpunk]` → `[mon:ZNU]` `[mf:Integral]` `[capa:1|2]` `[functor:F_ITC_ZNU]` `[functor:F_CDS_OAD_COS]`

---

### 4. Gaia Union / WhatMatters — Gobernanza + Convergencia

**Fuentes:**
- `https://github.com/gaia-union` (docs + repo)
- `https://github.com/zeitnus/whatmatters` (docs)
- `zeitnus-whatmatters-integration` skill

**Mapeo 𝕮_fuente:**
| Componente | 𝕮_fuente | αʰ | κ | Dominio HSCSG |
|------------|----------|-----|---|---------------|
| Gaia Constitution | `C_Gaia_Gov` | 0.80 | 0.6 | Capa 4 (Gobernanza) |
| WhatMatters Metrics | `C_WM_Metrics` | 0.75 | 0.65 | Capa 4 (Métricas impacto) |
| Convergencia ALRAC↔NEXO | `C_Convergencia` | 0.78 | 0.6 | Capa 0↔4 (Funtor Amid↔Yoka) |

**Fases planificadas:**
- **Fase 1:** `web_extract` docs (no git clone) → mapear 𝕮_fuente
- **Fase 2:** License Audit (CC BY-NC-ND probable → **AISLAR** en `docs/_licencia_incompatible/gaia/`)
- **Fase 3:** Extraer solo lógica pura: constitution schemas, records, validators, metrics → `hscsg-governance` + `hscsg-zeitnus`
- **Fase 4:** γ-CARMIS Gate (convergencia funtor = ΣPᵢ media)
- **Fase 5:** MJ: Ley III (lucidez) → triaxial verification obligatoria en gobernanza
- **Fase 7:** Deploy en ArchiDiagram (gobernanza visual) + Febhouse (convergencia)

**Vasos comunicantes:**
- `[pdf2fw:gaia-constitution]` → `[mf:DisCO]` `[capa:4]` `[functor:F_GOV_CONSTITUTION]`
- `[pdf2fw:whatmatters]` → `[doc:BRIEF§5]` `[capa:4]` `[functor:F_METRICS_IMPACT]`

---

### 5. Psycheros (ALRAC/HSCSG Docs) — Convergencia

**Fuente:** Docs internos Psycheros (asimilar via `psycheros-hscsg-assimilation` skill)

**Mapeo 𝕮_fuente:**
| Documento | 𝕮_fuente | αʰ | κ | Dominio HSCSG |
|-----------|----------|-----|---|---------------|
| ALRAC Synthesis | `C_Psy_ALRAC` | 0.85 | 0.6 | Capa 0 (Amid) |
| HSCSG Integration | `C_Psy_HSCSG` | 0.82 | 0.6 | Capa 4 (Yoka) |
| Convergencia | `C_Psy_Conv` | 0.80 | 0.65 | Capa 0↔4 (Bridge) |

**Fases:** Similar a Gaia — extraer lógica pura, funtor Amid↔Yoka → `capa-0-epistemica/convergence-bridge.ts`

---

### 6-10. Proyectos Restantes (Referencias + Asimilación Futura)

| Proyecto | Acción Inmediata | Cuándo Asimilar |
|----------|------------------|-----------------|
| **Integral Collective** | Documentar 9 repos + JSON schemas en `references/integral-assimilation-pattern.md` | Tras ARM + Solarpunk (Capa 2 loop) |
| **Trustlines Protocol** | Mapear Solidity contracts → `references/trustlines-assimilation.md` | Tras ARM (trustlines bilaterales) |
| **Sensorica OVN** | Mapear Value Equation → `references/sensorica-ovn-assimilation.md` | Tras Solarpunk (ITC≈ZNU) |
| **Tekitl** | Mapear Laravel FSM → `references/tekitl-assimilation.md` | Tras Gaia (proyectos FSM) |
| **Duniter/Túmin/PAR** | Ya en `references/monetary-integrations.md` (monetary-integration skill) | Referencia continua |

---

## Cronograma Maestro (Estimado)

```
SEMANA 1-2:  Sistema Alráico (Kernel) → Fases 0-8 completas
             ├── Backup ✅
             ├── Mapa mecánica ✅
             ├── Remezcla ✅
             ├── Plan asimilación ✅
             ├── Spec OpenSpec consorcio ⏳
             ├── γ-CARMIS Gate ⏳
             ├── Triaxial verification ⏳
             └── Commit + Tag ⏳

SEMANA 3-6:  ARM (5 paquetes) → Fases 0-8
             ├── Clone 5 repos + mapear 𝕮_fuente
             ├── License Audit (MIT OK)
             ├── 5 specs OpenSpec + integration.md
             ├── γ-CARMIS Gate (2 PRs escalonados)
             ├── MJ Isomorfismo + 20 límites
             ├── Deploy Samay + Feria
             └── Commits + Tags

SEMANA 7-9:  Solarpunk Utopia → Fases 0-8
             ├── Fix ValueFlows imports + mapear
             ├── 4 módulos HSCSG + specs
             ├── γ-CARMIS Gate (2 PRs)
             ├── MJ + 20 límites
             ├── Deploy Colonya + ArchiDiagram
             └── Commits + Tags

SEMANA 10-12: Gaia/WhatMatters + Psycheros → Fases 0-8
              ├── Web extract + mapear (no git)
              ├── License Audit (CC BY-NC-ND → aislar)
              ├── hscsg-governance + hscsg-zeitnus + convergence-bridge
              ├── γ-CARMIS + MJ + 20 límites
              ├── Deploy ArchiDiagram + Febhouse
              └── Commits + Tags

SEMANA 13+:  Integral/Trustlines/Sensorica/Tekitl → Asimilación continua
             Patrones documentados en references/ → asimilar bajo demanda
```

---

## Criterios de Go/No-Go por Proyecto (γ-CARMIS Gate)

| Métrica | Threshold | Acción si Excede |
|---------|-----------|------------------|
| `ΣPᵢ_nueva` (tipos + specs + skills + deps + breaking changes) | `> κ_HSCSG (0.6)` | **Dividir en submódulos** + escalar a orquestador + aprobación triaxial |
| `License Conflicts` (CC BY-NC-ND) | `> 0` | **Aislar en `docs/_licencia_incompatible/`** — solo lógica pura |
| `Boundary Violations` (Capa 1↔3, Capa 0↔otras, TQ↔fiat) | `> 0` | **Bloquear merge** — refactor boundaries.ts primero |
| `20-Límites Violations` (L1,L5,L6,L7,L9,L14,L20) | `> 0` | **Bloquear merge** — fix lint antes |
| `Triaxial Pass Rate` | `< 100%` | **No deploy** — fix mental/sim/lab antes |
| `AUT/CDS Nodo` | `< 0.7` | **No federar** — madurar nodo local primero |

---

## Recursos Necesarios

| Recurso | Estado | Acción |
|---------|--------|--------|
| **HSCSG_v15_OS repo** | ✅ `C:\Users\Isaacko0\Documents\HSCSG_v15_OS` | Base operativa |
| **Backup script** | ✅ `scripts/backup_hscsg.sh` | Ejecutar Fase 0 cada tanda |
| **Nodos piloto** | 🟡 3/6 activos (Feria, Samay, Colonya) | Activar ArchiDiagram, Febhouse, Memegen |
| **γ-CARMIS CI/CD** | 🟡 Parcial (`.github/workflows/gamma-carmis.yml` existe) | Completar federated monitoring |
| **Triaxial verification** | 🟡 `npm run verify:triaxial` existe | Validar lab-verify.sh en nodos reales |
| **OpenSpec validator** | 🟡 `openspec validate` básico | Completar SPEC_INDEXER graph validation |
| **eslint-plugin-alraico** | 🟡 Reglas L1,L5,L6,L7,L9,L14,L20 | Verificar 0 violations en CI |

---

## Vasos Comunicantes Maestros (Cross-Project)

| Vaso | Conecta | Formato |
|------|---------|---------|
| `[repo:hscsg-sistema-alraico]` | Kernel Alráico → Todos los módulos | `openspec/specs/alrac-*.md` |
| `[repo:arm-core]` | ARM Core → ZNU/TQ/CaaS | `valueDual.ts`, `trustlines.ts` |
| `[repo:solarpunk]` | Solarpunk → Integral Loop + ZNU | `F_ITC_ZNU`, `F_CDS_OAD_COS` |
| `[repo:gaia]` | Gaia → Gobernanza Capa 4 | `F_GOV_CONSTITUTION` |
| `[repo:psycheros]` | Psycheros → Convergencia Amid↔Yoka | `convergence-bridge.ts` |
| `[alraico:loopEngine]` | Motor → γ-CARMIS federado | `detectOverloads` cross-nodos |
| `[aut:CDS]` | AUT/CDS registry → Revenue Split | `revenue-split.ts` Amid equation |
| `[mon:ZNU]` | ZNU flow → ValueDual anfibio | `nodeMode` + `priceParity` |
| `[mj:LeyI|LeyII|LeyIII]` | Leyes MJ → Boundaries fail-closed | `boundaries.ts` deny rules |
| `[canvas:20limites]` | 20 Límites → Linter + γ-CARMIS triggers | `eslint-plugin-alraico` |

---

*Plan generado aplicando **hscsg-unified-assimilation-science** (8 fases) + **hscsg-orquestador-skills** (router + vasos comunicantes) sobre **mapa-mecanica-alraico.md** + **remezcla-consorcio.md**. Listo para ejecutar Fase 0 → Fase 8 por proyecto.*