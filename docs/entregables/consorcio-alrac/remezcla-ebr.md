# Remezcla MVP: EBR Kernel — Adaptación Latina + Arquitectura Anfibia HSCSG

> **Principio:** Qué se queda, qué se elimina, qué se mejora. Adaptación cultural: WhatsApp primero, precios en moneda local, pagos locales, tono cercano. Ángulo de diferenciación en una frase.

---

## 1. Qué se queda (Core EBR → HSCSG)

| Elemento EBR | Estado en HSCSG | Acción |
|--------------|-----------------|--------|
| Inventario Global Recursos (sensores + IA) | ✅ `resource-inventory.ts` + `credoSet` registry | **Mantener + Ejecutar** — Tipos TypeScript + specs OpenSpec |
| Acceso sobre Propiedad (derechos de uso) | ✅ `access-rights.ts` + RAO provenance/permissions | **Mantener** — Constitución técnica obligatoria |
| Diseño Cíclico (Cradle-to-Cradle, Daly 3 rules) | ✅ `circular-design.ts` + TQ Ledger ±500 HARD | **Mantener + Hard-codear** en boundaries.ts |
| Automatización Repetitiva (libera humanos) | ✅ `automation-engine.ts` + agentMeshLoop + skill spawning | **Mantener** — Motor nativo loopEngine |
| Ciudades Circulares (sistemas urbanos integrados) | ✅ `urban-system.ts` + funtores inter-nodos | **Mantener** — Nodos piloto = ciudades modelo reales |
| Asignación Sin Dinero (algoritmos optimización) | ✅ `allocation-engine.ts` + γ-CARMIS gate | **Mantener + Auditar** — Verificación triaxial obligatoria |
| Holocracia Líquida (roles dinámicos, consentimiento) | ✅ `liquid-holocracy.ts` + triaxial-arbiter + decision-ladder | **Mantener + Especificar** — Funtores + specs OpenSpec |
| Monitoreo Tiempo Real (sensores + IA + feedback) | ✅ `gamma-carmis-federated.ts` + `loopEngine.ts` (1000ms ticks) | **Mantener + Federar** — ΣPᵢ global monitoring |
| Economía del Don / Crédito Social (reputación) | ✅ `reputation.ts` + AUT vectors + CDS score | **Mantener** — Ley II: AUT×CDS = ganarse vida soberanizando |
| 9 Fronteras Planetarias (hard constraints) | ✅ `boundaries.ts` deny + `credoSet.kappa` per 𝕮 | **Mantener** — Invariantes inquebrantables (Ley I: no dañar base) |
| Termodinámica Económica (Georgescu-Roegen) | ✅ Entropía en TQ decay + valueDual.ts | **Mantener** — Lógica agnóstica, render decide etiqueta |
| Comunes (Ostrom) — Gobernanza comunal | ✅ `liquid-holocracy.ts` + trustlines simétricas | **Mantener + Formalizar** — Funtores F_GOV_* |

---

## 2. Qué se elimina (Disfraz EBR)

| Elemento | Por qué se elimina | Sustitución HSCSG |
|----------|-------------------|-------------------|
| Branding "Venus Project", "Zeitgeist", "Jacque Fresco" | Barrera de entrada; acoplamiento a autor/movimiento | **Módulos HSCSG** con identidad propia (`hscsg-ebr-*`) |
| Narrativa utópica/distópica (persuasión emocional) | No es mecánica; es marketing | **Verificación triaxial** (mental/sim/lab) = evidencia |
| Fases 1-6 transición como hoja de ruta temporal fija | Lineal, no adaptativa; ignora complejidad | **Loops continuos** (6 loops + γ-CARMIS + resonancia) |
| "Holocracia líquida" como concepto vago | Sin especificación técnica; no auditable | **liquid-holocracy.ts** + funtores + triaxial verification |
| "Algoritmos optimización" caja negra | No verificable; no triaxial | **OpenSpec funtores** + property tests + chaos testing |
| Salto binario "sin dinero" | Irreal para transición; ignora realidad fiat | **Arquitectura anfibia** (valueDual.ts): ZNU ↔ USDC N3 |
| Centralización global (planetaria) | Punto único de fallo; no federado | **Trustlines bilaterales simétricas** + γ-CARMIS federado |
| "Abundancia" como métrica no medible | Cualitativa, no operativa | **AUT/CDS** cuantitativos por nodo + `αʰ > κ` |
| Validación solo teórica / precedentes históricos | No Definition of Done ejecutable | **Triaxial verification** = Mental (TS) + Sim (4-agent) + Lab (6 nodos) |
| Sin límites cognitivos del diseñador | FCP/TAD/HD sabotean el diseño | **20 límites + bias interruption** integrados en γ-CARMIS |

---

## 3. Qué se mejora (Adaptación Latina + Arquitectura Anfibia)

### 3.1 Adaptación Cultural LATAM

| Aspecto | EBR Original | Consorcio Alrac + hscsg-ebr-kernel (LATAM) |
|---------|--------------|--------------------------------------------|
| **Comunicación** | Documentos académicos, terminología inglesa | **WhatsApp primero**: alertas γ-CARMIS + KPIs 9 fronteras via WhatsApp Business API; dashboard web secundario |
| **Moneda** | Post-escasez → sin dinero (salto binario) | **Arquitectura anfibia nativa**: `nodeMode: 'postmonetario' \| 'conectado'`<br>- Postmonetario (default): ZNU/CaaS/TQ, sin USD<br>- Conectado (Nivel 3 ReFi): USDC via `priceParity` oráculo<br>- Lógica agnóstica, render decide etiqueta |
| **Pagos** | N/A (post-dinero) | **Pagos locales**: SPEI (MX), PIX (BR), transferencias (AR/CO/CL), efectivo (OXXO/7-Eleven QR) |
| **Tono** | Académico, futurista, abstracto | **Cercano, directo, español neutro latino**: "inventaria", "asigna", "verifica", "despliega" |
| **Onboarding** | Leer 300+ páginas teoría | **5 min setup**: `git clone` → `npm i` → `npm run dev` → `/simulador` + `/inventario` + `/gobernanza` |
| **Comunidad** | Movimiento global centralizado | **Federación de nodos**: cada nodo = 𝕮 con AUT/CDS propio; trustlines bilaterales; γ-CARMIS federado |
| **Territorio** | Ciudades modelo abstractas | **Nodos piloto reales**: Feria (conuquera), Samay (permacultura), Colonya (urbano) |

### 3.2 Mejoras Arquitectónicas (vs. EBR Original)

| Mejora | Implementación HSCSG | Ventaja |
|--------|---------------------|---------|
| **Kernel ejecutable** | `loopEngine.ts` (6 loops + γ-CARMIS + resonancia) | Teoría → código que corre, se verifica, se federada |
| **Arquitectura anfibia** | `valueDual.ts` + `nodeMode` en store + `/agencia` toggle | Un mismo código sirve postmonetario Y conectado; cero duplicación |
| **Leyes MJ en boundaries.ts** | `deny: ["TQ≠fiat", "Capa1↔Capa3", "Capa0↔otras", "diagnose≠triaxial", "prescribe≠gamma-carmis"]` | Violaciones = error de compilación, no warning |
| **Skills = 𝕮 con γ-CARMIS interno** | Cada `hscsg-*` declara `credoSet`, `harmony`, `kappa`, `gammaCARMIS` | Auto-regulación; orquestador verifica αʰ > κ antes de invocar |
| **OpenSpec = Contratos vivos** | `transducesFrom/functor/transducesTo` + `verification: {mental,sim,lab}` + `antiRules` | Specs ejecutables, no docs muertos; SPEC_INDEXER valida coherencia |
| **Store = Traza transducciones** | `AlracStore { transductions[], credos Map, gammaCarmis, triaxialResults }` + `partialize` solo verified | Estado = evidencia verificable, no slices aislados |
| **Hooks = Selectors epistémicos** | `useCredoStability`, `useGammaCarmisStatus`, `useTriaxialVerification`, `useRevenueSplit` | UI reactiva a estado epistémico, no solo datos |
| **9 Fronteras = κ per 𝕮** | `credoSet.kappa` = umbral crítico biofísico | Hard constraints en código, no solo KPIs dashboard |
| **Daly's 3 Rules = Código** | `circular-design.ts` + `TQ Ledger` ±500 HARD | Renovables ≤ regeneración (TQ decay), no renovables ≤ sustitución (ZNU), residuos ≤ absorción (κ) |
| **Ostrom Commons = Trustlines** | `trustlines.ts` bilaterales simétricas + `liquid-holocracy.ts` | Gobernanza comunal ejecutable, federada, verificable |

### 3.3 Stack Técnico (EBR → HSCSG v15)

| Componente | EBR Propuesto | Consorcio Alrac (HSCSG v15) |
|------------|---------------|----------------------------|
| **Frontend** | No especificado | React 18 + TS + Vite 5 + Router 6 + Zustand 4 + Tailwind 3 + lucide-react |
| **Backend** | IA centralizada + actuadores | **Ninguno** — Local-first + Git Sync → GitHub para pulir desde Claude Code |
| **DB** | Blockchain/Hash global | localStorage + **IndexedDB** (datasets grandes) + **RAO** para provenance |
| **IA** | Optimización centralizada | **Claude via server functions + Secrets** (GHL AI Studio) — llave por nodo |
| **CI/CD** | No especificado | **GitHub Actions** γ-CARMIS gate + triaxial verification + auto-deploy nodos |
| **Monorepo** | No | **pnpm workspaces** — 8 paquetes `@hscsg/*` en `node_modules/@hscsg/` |
| **Skills** | No | **Hermes skills** en `skills/hscsg-*` + espejo en `~/.hermes/skills/hscsg/` |
| **Docs** | Paper único 300+ páginas | `docs/research_output/` (8 docs base) + `openspec/specs/` + `entregables/` |

---

## 4. Plan de Asimilación: hscsg-ebr-kernel (Consorcio Alrac)

### Fases por Módulo (Resumen hscsg-unified-assimilation-science 8 fases)

| Fase | Acción | Entregable | Verificación |
|------|--------|------------|--------------|
| **0** | Backup HSCSG_v15_OS | `HSCSG_v15_OS_BACKUP_YYYYMMDD_HHMMSS.tar.gz` | `du -sh` ~97MB |
| **1** | Mapear 𝕮_fuente EBR | `transduction-map-ebr.md` + `𝕮_fuente` JSON | `αʰ_fuente > κ_fuente` (0.82 > 0.6) |
| **2** | License Audit | `LICENSE_AUDIT_ebr.md` | CC BY-NC-ND? → aislar en `docs/_licencia_incompatible/` |
| **3** | Extraer lógica pura → 7 módulos + specs | `docs/ebr_*_backup.md` + `_integration.md` + 7 specs OpenSpec | Funtor válido + Triple perspectiva |
| **4** | γ-CARMIS Gate | `gamma-carmis-report-ebr.md` | `ΣPᵢ_nueva ≤ κ_HSCSG` o reconfig (7 módulos = carga alta → 2 PRs) |
| **5** | Isomorfismo Leyes MJ | `mj-isomorphism-ebr.md` | `verifyAutCds()`, `boundaries.ts` pass, Daly's 3 rules hard-coded |
| **6** | 20-Límites Scan | `limits-scan-ebr.md` | L1,L5,L6,L7,L9,L14,L20 = 0 violations |
| **7** | Nodo Piloto Lab | `lab-verification-ebr.md` | Deploy Feria/Samay/Colonya + triaxial passed |
| **8** | Commit + Push + Tag + Zenodo | Git tags `feat/v1.0-ebr-*` / `docs/v1.0-ebr-teoria` | Trazabilidad completa + vasos comunicantes |

### Módulos EBR → HSCSG (7 paquetes `@hscsg/ebr-*`)

| # | Módulo | 𝕮_fuente | αʰ | κ | Capa HSCSG | Spec OpenSpec |
|---|--------|----------|-----|---|------------|---------------|
| 1 | `ebr-resource-inventory` | `C_EBR_Inventory` | 0.85 | 0.55 | Capa 1 | `alrac-ebr-inventory.md` |
| 2 | `ebr-circular-design` | `C_EBR_Circular` | 0.83 | 0.55 | Capa 1 | `alrac-ebr-circular.md` |
| 3 | `ebr-allocation-engine` | `C_EBR_Allocation` | 0.80 | 0.60 | Capa 2 | `alrac-ebr-allocation.md` |
| 4 | `ebr-access-rights` | `C_EBR_Access` | 0.82 | 0.55 | Capa 2 | `alrac-ebr-access.md` |
| 5 | `ebr-automation-engine` | `C_EBR_Automation` | 0.78 | 0.60 | Capa 0 | `alrac-ebr-automation.md` |
| 6 | `ebr-liquid-holocracy` | `C_EBR_Gov` | 0.81 | 0.55 | Capa 4 | `alrac-ebr-holocracy.md` |
| 7 | `ebr-reputation` | `C_EBR_Reputation` | 0.79 | 0.60 | Capa 2 | `alrac-ebr-reputation.md` |
| + | `ebr-9-fronteras` (cross-cutting) | `C_EBR_Planetary` | 0.87 | 0.50 | Capa 0/1/4 | `alrac-9-fronteras.md` |

### Funtores EBR → HSCSG (Transducción)

| Funtor | Fuente (EBR) | € (Creeófilo) | Destino (HSCSG) | Spec |
|--------|--------------|---------------|-----------------|------|
| `F_INVENTORY_TQ` | Resource Inventory | `C_Resource_Flow` | TQ Ledger (Capa 1) | `alrac-ebr-inventory.md` |
| `F_CIRCULAR_TQ` | Circular Design (Daly 3 rules) | `C_Metabolic` | TQ decay/regeneration | `alrac-ebr-circular.md` |
| `F_ALLOCATION_GAMMA` | Allocation Engine | `C_Cybernetic` | γ-CARMIS gate (Capa 0/2) | `alrac-ebr-allocation.md` |
| `F_ACCESS_RAO` | Access Rights | `C_Use_Rights` | RAO provenance/permissions | `alrac-ebr-access.md` |
| `F_AUTOMATION_MESH` | Automation Engine | `C_Agent_Mesh` | agentMeshLoop + skill spawning | `alrac-ebr-automation.md` |
| `F_HOLOCRACY_TRIAXIAL` | Liquid Holocracy | `C_Governance` | Triaxial arbiter + decision ladder | `alrac-ebr-holocracy.md` |
| `F_REPUTATION_AUT_CDS` | Reputation/Credit Social | `C_Sovereignty` | AUT vectors + CDS score | `alrac-ebr-reputation.md` |
| `F_PLANETARY_KAPPA` | 9 Fronteras Planetarias | `C_Biofisico` | `credoSet.kappa` + boundaries.ts deny | `alrac-9-fronteras.md` |

---

## 5. Arquitectura hscsg-ebr-kernel (Integrada en Consorcio)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        hscsg-ebr-kernel (7 módulos + cross-cutting)         │
│         Economía Basada en Recursos → Kernel Ejecutable HSCSG               │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
        ┌───────────────────────────┼───────────────────────────┐
        ▼                           ▼                           ▼
┌───────────────────┐       ┌───────────────────┐       ┌───────────────────┐
│  CAPA 1: FÍSICA   │       │  CAPA 2: INTEROP  │       │  CAPA 4: GOB      │
│  (Cergio/TQ)      │       │  (Isaac/CaaS)     │       │  (Transversal)    │
├───────────────────┤       ├───────────────────┤       ├───────────────────┤
│ resource-inventory│◄─────►│ allocation-engine │◄─────►│ liquid-holocracy  │
│ circular-design   │       │ access-rights     │       │ triaxial-arbiter  │
│ TQ Ledger ±500    │       │ reputation        │       │ decision-ladder   │
│ ZNU Pool + bridge │       │ trustlines        │       │ license-audit     │
│ 9 Fronteras κ     │       │ γ-CARMIS federado │       │ revenue-split Amid│
└───────────────────┘       └───────────────────┘       └───────────────────┘
        │                           │                           │
        └───────────────────────────┼───────────────────────────┘
                                    ▼
                    ┌───────────────────────────────┐
                    │     CAPA 0: EPISTÉMICA        │
                    │  (Amid/Yoka/γ-CARMIS/20L)     │
                    ├───────────────────────────────┤
                    │ automation-engine (agentMesh) │
                    │ loopEngine (6 loops + γ-CARMIS)│
                    │ 20 límites + bias interruption │
                    │ triaxial verification (M/S/L)  │
                    └───────────────────────────────┘
                                    │
                    ┌───────────────┴───────────────┐
                    ▼                               ▼
            ┌─────────────────┐             ┌─────────────────┐
            │  VALUE DUAL     │             │  9 FRONTERAS    │
            │  (Anfibio)      │             │  (Hard κ)       │
            │  ZNU ↔ USDC N3  │             │  κ per 𝕮        │
            │  TQ = 1 kWh     │             │  boundaries.ts  │
            └─────────────────┘             └─────────────────┘
```

---

## 6. Checklist Lanzamiento hscsg-ebr-kernel (MVP)

### Core (7 módulos + cross-cutting)
- [ ] 7 specs OpenSpec creadas en `openspec/specs/alrac-ebr-*.md` + `alrac-9-fronteras.md`
- [ ] 7 módulos TypeScript en `src/core/lib/ebr-*/` + `capa-*/ebr-*`
- [ ] `boundaries.ts` actualizado con 9 fronteras deny rules + Daly's 3 rules
- [ ] `credoSet.ts` registra 8 𝕮 (7 módulos + 1 cross-cutting) con `harmony > kappa`
- [ ] `valueDual.ts` integrado en módulos de asignación/reputación (nodeMode aware)
- [ ] `gamma-carmis-federado.ts` monitorea ΣPᵢ de módulos EBR

### Verificación Triaxial
- [ ] **Mental**: `npx tsc --noEmit` + `madge --circular` + `openspec validate` → 0 errores
- [ ] **Simulación**: `fast-check` property tests (1000+ iter) + 4-agent scenarios (EBR scenarios)
- [ ] **Laboratorio**: Deploy Feria/Samay/Colonya con `scripts/lab-verify.sh` → métricas reales

### 20-Límites + Leyes MJ
- [ ] `npx eslint --plugin alraico src/` → 0 violations L1,L5,L6,L7,L9,L14,L20
- [ ] `verifyAutCds()` → true para cada nodo con módulos EBR
- [ ] `boundaries.ts` deny rules pass (TQ≠fiat, Capa1↔Capa3, etc.)

### Federación
- [ ] Trustlines Feria↔Samay↔Colonya activas con módulos EBR
- [ ] γ-CARMIS federado detecta ΣPᵢ_EBR módulos
- [ ] Revenue split Amid incluye contribuciones EBR (αʰ-weighted)

---

## 7. Próximos Pasos Inmediatos

1. **Crear 8 specs OpenSpec** → `openspec/specs/alrac-ebr-*.md` + `alrac-9-fronteras.md`
2. **Implementar 7 módulos TypeScript** → `src/core/lib/ebr-*/` + `capa-*/ebr-*`
3. **Actualizar boundaries.ts** con 9 fronteras κ + Daly's 3 rules deny rules
4. **Registrar 8 𝕮 en credoSet.ts** con `harmony > kappa` verificado
5. **Correr triaxial verification** en cada módulo + nodos piloto
6. **Documentar en `docs/hscsg-ebr-kernel_architecture.md`** con diagramas Mermaid

---

*Remezcla generada aplicando **roba-como-artista** (Paso 3 variante HSCSG 4b) sobre **mapa-mecanica-ebr.md** + **HSCSG v15 OS architecture**. Listo para confirmar alcance MVP y construir specs OpenSpec + módulos TypeScript.*