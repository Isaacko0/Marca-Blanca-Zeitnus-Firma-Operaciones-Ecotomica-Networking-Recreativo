# Remezcla MVP: Consorcio Alrac — Adaptación Latina + Arquitectura Anfibia

> **Principio:** Qué se queda, qué se elimina, qué se mejora. Adaptación cultural: WhatsApp primero, precios en moneda local, pagos locales, tono cercano. Ángulo de diferenciación en una frase.

---

## 1. Qué se queda (Core Alráico → HSCSG)

| Elemento Alráico | Estado en HSCSG | Acción |
|------------------|-----------------|--------|
| Principio de Incapacidad (PI) | ✅ `capa-0-epistemica/amid/principle-of-incapacity.ts` | **Mantener** — Constitución técnica obligatoria |
| 𝕮 (Conjuntos Credeófilos) | ✅ `src/core/lib/credoSet.ts` | **Mantener** — Unidad arquitectónica base |
| γ-CARMIS (CI/CD epistémico) | ✅ `src/core/lib/loopEngine.ts` + `.github/workflows/gamma-carmis.yml` | **Mantener + Federar** — Extender a nodos federados |
| Verificación Triaxial | ✅ `npm run verify:triaxial` (mental/sim/lab) | **Mantener** — Definition of Done no negociable |
| 20 Límites Cognitivos | ✅ `eslint-plugin-alraico` (L1,L5,L6,L7,L9,L14,L20) | **Mantener** — Linter epistémico en CI |
| Transducción (Funtores) | ✅ `openspec/specs/*.md` con `transducesFrom/functor/transducesTo` | **Mantener + Estandarizar** — Contratos vivos ejecutables |
| 5 Capas + 0 + 0.5 | ✅ Estructura directorios física + `boundaries.ts` | **Mantener** — Separación física fail-closed |
| Leyes MJ | ✅ Hard-coded en `boundaries.ts` (deny/allow) | **Mantener** — Invariantes inquebrantables |
| Ecuación Amid | ✅ `src/core/lib/revenue-split.ts` | **Mantener** — Reparto ponderado por armonía |
| LoopEngine (6 loops) | ✅ `runAlraicoTick`, `detectOverloads`, `simulateReconfig`, `detectResonances` | **Mantener** — Motor nativo |

---

## 2. Qué se elimina (Disfraz Alráico)

| Elemento | Por qué se elimina | Sustitución HSCSG |
|----------|-------------------|-------------------|
| Símbolos propietarios (ℵ, ʘ, ≬, Ɣ, ⩙, ε, ν, γ, η, 𝓲, 𝒪, 𝑺, 𝑨, 𝔐, 𝓒, 𝕿, 𝕮, 𝕐, 𝕐x...) | Barrera de entrada; no portable; acoplamiento a autor | **TypeScript types + OpenSpec YAML + Mermaid** — Estándares industriales |
| Nodos numerados Papiro (ℵ1, ℵ2d1, ℵ10b1...) | Estructura documental monolítica, no modular | **Módulos vivos por capa** + **Skills con γ-CARMIS interno** |
| Glosario extensivo (Yxo, Pertem, Ecrox, Infinito...) | Definiciones operativas provisionales, no código | **Specs OpenSpec** con `credoSet`, `harmony`, `kappa`, `elements[]` |
| Anexo A (6 modos logísticos + MCC) | Métodos de verificación/estibación teóricos | **Triaxial verification** (Mental/Sim/Lab) + **γ-CARMIS gate** |
| Bloques 0-4 diagnóstico problemas mundiales | Taxonomía teórica, no ejecutable | **Canvas Loop Engineering** (skill `loop-engineering-canvas`) aplicado a problemas reales |
| Crítica a la Ciencia, Antibibliografía, Epílogo | Posicionamiento filosófico, no mecánica | **Decisiones EBD** en `docs/research_output/04_EBD.md` + **Validaciones DV** en `06_Memorandum.md` |
| Modo Compacto (documento aparte) | Versión operativa para IA, no código | **Skills HSCSG** auto-ejecutables + **Canvas automatizado** (`autofill_canvas.py`) |
| Documento único >40k líneas | Imposible procesar; no modular; no versionable por partes | **Repo modular** con `docs/`, `skills/`, `src/`, `openspec/`, `data/`, `scripts/` separados |

---

## 3. Qué se mejora (Adaptación Latina + Arquitectura Anfibia)

### 3.1 Adaptación Cultural LATAM

| Aspecto | Original Alráico | Consorcio Alrac (LATAM) |
|---------|------------------|-------------------------|
| **Comunicación** | Documento lineal, símbolos herméticos | **WhatsApp primero**: notificaciones γ-CARMIS + triaxial via WhatsApp Business API; dashboard web secundario |
| **Moneda** | CC0 (gratis), sin modelo económico | **Arquitectura anfibia nativa**: `nodeMode: 'postmonetario' | 'conectado'`<br>- Postmonetario (default): ZNU/CaaS, sin USD<br>- Conectado (Nivel 3 ReFi): USDC via `priceParity` oráculo<br>- Lógica agnóstica (`valueDual.ts`), render decide etiqueta |
| **Pagos** | N/A | **Pagos locales**: SPEI (MX), PIX (BR), transferencias (AR/CO/CL), efectivo (tiendas OXXO/7-Eleven via códigos QR) |
| **Tono** | Académico, denso, pseudo-matemático | **Cercano, directo, español neutro latino**: "hazlo", "verifica", "despliega" — sin jerga innecesaria |
| **Onboarding** | Lectura 40k líneas + 4 documentos | **5 min setup**: `git clone` → `npm i` → `npm run dev` → `/simulador` interactivo + `/consorcio` dashboard |
| **Comunidad** | Autor + DeepSeek (colaboración única) | **Federación de nodos**: cada nodo = 𝕮 con AUT/CDS propio; trustlines bilaterales; γ-CARMIS federado |

### 3.2 Mejoras Arquitectónicas (vs. Alráico original)

| Mejora | Implementación HSCSG | Ventaja |
|--------|---------------------|---------|
| **Federación real** | `capa-2-interoperabilidad/federation/` + trustlines simétricas + γ-CARMIS federado | Nodos soberanos interconectados, no centralizados |
| **Arquitectura anfibia** | `packages/arm-core/src/lib/valueDual.ts` + `nodeMode` en store + `/agencia` toggle UI | Un mismo código sirve postmonetario Y conectado; cero duplicación |
| **Leyes MJ en boundaries.ts** | `deny: ["TQ↔fiat", "Capa1↔Capa3", "Capa0↔otras", "diagnose≠triaxial", "prescribe≠gamma-carmis"]` | Violaciones = error de compilación, no warning |
| **Skills = 𝕮 con γ-CARMIS interno** | Cada `hscsg-*` declara `credoSet`, `harmony`, `kappa`, `gammaCARMIS`, `vasosComunicantes` | Auto-regulación; orquestador verifica αʰ > κ antes de invocar |
| **OpenSpec = Contratos vivos** | `transducesFrom/functor/transducesTo` + `verification: {mental,sim,lab}` + `antiRules` | Specs ejecutables, no docs muertos; grafo SPEC_INDEXER valida coherencia |
| **Store = Traza transducciones** | `AlracStore { transductions[], credos Map, gammaCarmis, triaxialResults }` + `partialize` solo verified | Estado = evidencia verificable, no slices aislados |
| **Hooks = Selectors epistémicos** | `useCredoStability`, `useGammaCarmisStatus`, `useTriaxialVerification`, `useRevenueSplit` | UI reactiva a estado epistémico, no solo datos |
| **Simulación 4-agent dinámica** | Agentes registrados como 𝕮 con AUT/CDS propios + transducción entre ellos | Escalable; nuevos dominios = nuevos agentes 𝕮 |
| **Nodos piloto reales** | Feria, Samay, Colonya, ArchiDiagram, Febhouse, Memegen con health checks | Verificación Lab = métricas reales, no teóricas |

### 3.3 Stack Técnico Mejorado

| Componente | Alráico | Consorcio Alrac (HSCSG v15) |
|------------|---------|----------------------------|
| **Frontend** | React + TypeScript + Vite (implícito) | React 18 + TS + Vite 5 + Router 6 + Zustand 4 + Tailwind 3 + lucide-react |
| **Backend** | Ninguno (local-first) | **Ninguno** — Local-first + Git Sync → GitHub para pulir desde Claude Code |
| **DB** | localStorage (Zustand persist) | localStorage + **IndexedDB** para datasets grandes (benchmark, chaos logs) |
| **IA** | DeepSeek-V3 (colaboración única) | **Claude via server functions + Secrets** (GHL AI Studio) — llave por nodo |
| **CI/CD** | γ-CARMIS teórico | **GitHub Actions** γ-CARMIS gate + triaxial verification + auto-deploy nodos piloto |
| **Monorepo** | No | **pnpm workspaces** — 8 paquetes `@hscsg/*` en `node_modules/@hscsg/` |
| **Skills** | No | **Hermes skills** en `skills/hscsg-*` + espejo en `~/.hermes/skills/hscsg/` |
| **Docs** | Markdown suelto | `docs/research_output/` (8 docs base) + `docs/<repo>_backup.md` + `_integration.md` |

---

## 4. Plan de Asimilación por Proyecto (Consorcio Alrac)

### Proyectos Objetivo (Prioridad → Fases)

| # | Proyecto / Repo | Tipo | Dominio HSCSG | Fases | Módulo HSCSG destino |
|---|-----------------|------|---------------|-------|---------------------|
| 1 | **Sistema Alráico (este doc)** | Paper/Teoría | Epistémica (Capa 0) | 0-8 | `hscsg-sistema-alraico` (kernel) + `loop-engineering-canvas` |
| 2 | **ARM (Zentrik/GratiFerría)** | Repo (5 paquetes) | Económica (Capa 1-3) | 0-8 | `arm-core`, `arm-governance`, `arm-marketplace`, `arm-identity`, `arm-simulator` |
| 3 | **Solarpunk Utopia** | Repo (4/5 servicios) | Hábitat/Energía (Capa 1-2) | 0-8 | `hscsg-solarpunk` + `hscsg-valueflows` |
| 4 | **Gaia Union / WhatMatters** | Docs + Repo | Gobernanza (Capa 4) | 0-8 | `hscsg-governance` + `hscsg-zeitnus` |
| 5 | **Psycheros (ALRAC/HSCSG docs)** | Docs | Convergencia (Capa 0↔4) | 0-8 | `hscsg-psycheros` (funtor Amid↔Yoka) |
| 6 | **Duniter G1 / Túmin / PAR** | Refs monetarios | Monetaria (Capa 1-3) | 1-3 | `hscsg-monetary-integration` (referencias only) |
| 7 | **Integral Collective (9 repos)** | Repos (JSON-schemas) | Loop Integral (Capa 2) | 0-8 | `hscsg-integral-loop` (CDS→OAD→COS→ITC→FRS) |
| 8 | **Trustlines Protocol** | Repo (Solidity) | Crédito bilateral (Capa 2) | 0-8 | `hscsg-trustlines` (getDebt, debitTransfer por ruta) |
| 9 | **Sensorica OVN** | Repo (Value Equation) | Contabilidad valor (Capa 1-2) | 0-8 | `hscsg-sensorica` (ITC≈ZNU decay, no transferible) |
| 10 | **Tekitl (Laravel+Inertia)** | Repo | Proyectos FSM (Capa 2) | 0-8 | `hscsg-tekitl` (etapas, roles, coins por endoso) |

### Fases por Proyecto (Resumen)

| Fase | Acción | Entregable | Verificación |
|------|--------|------------|--------------|
| **0** | Backup HSCSG_v15_OS | `HSCSG_v15_OS_BACKUP_YYYYMMDD_HHMMSS/` | `du -sh` ~2M sin node_modules |
| **1** | Clone + Mapear 𝕮_fuente | `transduction-map.md` + `𝕮_fuente` JSON | `αʰ_fuente > κ_fuente` |
| **2** | License Audit Triaxial | `LICENSE_AUDIT_<repo>.md` | Mental/Sim/Lab → 0 conflictos CC BY-NC-ND |
| **3** | Backup.md + Integration.md + Spec OpenSpec | `docs/<repo>_backup.md`, `_integration.md`, `openspec/specs/alrac-<modulo>.md` | Funtor válido + Triple perspectiva |
| **4** | γ-CARMIS Gate | `gamma-carmis-report.md` | `ΣPᵢ_nueva ≤ κ_HSCSG` o reconfig |
| **5** | Isomorfismo Leyes MJ | `mj-isomorphism.md` | `verifyAutCds()`, `boundaries.ts` pass |
| **6** | 20-Límites Scan | `limits-scan-report.md` | L1,L5,L6,L7,L9,L14,L20 = 0 violations |
| **7** | Nodo Piloto Lab | `lab-verification.md` | Deploy real + triaxial passed en ≥1 nodo |
| **8** | Commit + Push + Tag + Zenodo | Git tag `feat/v1.0-<modulo>` / `docs/v1.0-<paper>` | Trazabilidad completa + vasos comunicantes |

---

## 5. Arquitectura Consorcio Alrac (Federación de Nodos)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        CONSORCIO ALRAC (Metaproyecto)                       │
│  Federación de nodos soberanos con AUT/CDS verificado + γ-CARMIS federado  │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
        ┌───────────────────────────┼───────────────────────────┐
        ▼                           ▼                           ▼
┌───────────────┐           ┌───────────────┐           ┌───────────────┐
│  NODO FERIA   │◄──Trustline──►│  NODO SAMAY   │◄──Trustline──►│  NODO COLONYA │
│  (Conuquera)  │  Simétrica   │  (Permacultura)│  Simétrica   │  (Urbano)     │
│  AUT: 0.85    │             │  AUT: 0.78    │             │  AUT: 0.72    │
│  CDS: 0.82    │             │  CDS: 0.85    │             │  CDS: 0.79    │
└───────────────┘             └───────────────┘             └───────────────┘
        │                           │                           │
        └───────────────────────────┼───────────────────────────┘
                                    ▼
                    ┌───────────────────────────┐
                    │   γ-CARMIS FEDERADO       │
                    │  (Monitorea ΣPᵢ global)   │
                    │  Dispara reconfig si      │
                    │  ΣPᵢ_nodo > κ_nodo        │
                    └───────────────────────────┘
                                    │
                    ┌───────────────┴───────────────┐
                    ▼                               ▼
            ┌───────────────┐               ┌───────────────┐
            │  Ecuación Amid│               │  ValueDual.ts │
            │  (Revenue Split)              │  (Anfibio)    │
            │  αʰ-weighted  │               │  ZNU ↔ USDC   │
            └───────────────┘               └───────────────┘
```

### Capas por Nodo (5+0+0.5 replicadas)

```
capa-0-epistemica/          # Amid/Yoka local + PI + γ-CARMIS + Triaxial + 20 límites
capa-0.5-normativa/         # Javier local (7 principios + 5 anti-reglas + 𝕮-Atlas + bias interruption)
capa-1-contable-fisica/     # TQ Ledger local (±500 HARD, NFC offline, ICE/Ecoinvent)
capa-2-interoperabilidad/   # CaaS + AUT/CDS + RAO + Autómata + Federación (trustlines)
capa-3-membrana-fiat/       # ZNU local + Bridge anfibio (priceParity oráculo Nivel 3)
capa-4-gobernanza-transversal/ # Triaxial-arbiter + γ-CARMIS-protocol + Decision-ladder + License-audit + Revenue-split
```

### Funtores Transducción Inter-Nodos

| Funtor | Fuente | € (Creeófilo) | Destino | Spec OpenSpec |
|--------|--------|---------------|---------|---------------|
| `F_AUT_CDS` | Nodo A (AUT/CDS) | `C_Soberania` | Nodo B (AUT/CDS) | `alrac-aut-cds-sync.md` |
| `F_TQ_ENERGY` | Nodo A (TQ Ledger) | `C_Energetico` | Nodo B (TQ Ledger) | `alrac-tq-ledger.md` |
| `F_ZNU_FLOW` | Nodo A (ZNU Pool) | `C_Monetario` | Nodo B (ZNU Pool) | `alrac-znu-flow.md` |
| `F_GAMMA_CARMIS` | Nodo A (Overloads) | `C_Epistemico` | γ-CARMIS Federado | `alrac-gamma-carmis-federated.md` |
| `F_REVENUE_SPLIT` | Amid Eq (Local) | `C_Distributivo` | Consorcio (Global) | `alrac-revenue-split.md` |

---

## 6. Checklist Lanzamiento Consorcio Alrac (MVP)

### Kernel (Fase 1-2)
- [ ] `loopEngine.ts` + γ-CARMIS federado operativo
- [ ] `credoSet.ts` registry cross-nodos
- [ ] `boundaries.ts` fail-closed en todos los nodos
- [ ] `valueDual.ts` anfibio en todos los nodos
- [ ] `revenue-split.ts` Amid equation cross-nodos
- [ ] Trustlines bilaterales Feria↔Samay↔Colonya activas
- [ ] `openspec/specs/alrac-consorcio.md` con 5 funtores

### Pilotos (Fase 3)
- [ ] Deploy Feria Conuquera (ESP32 + sensors) — triaxial passed
- [ ] Deploy Samay Permacultura (Raspberry Pi + soil sensors) — triaxial passed
- [ ] Deploy Colonya Urbana (Server + IoT) — triaxial passed
- [ ] `scripts/lab-verify.sh` automatizado reporta métricas reales

### Federación (Fase 4)
- [ ] γ-CARMIS federado detecta ΣPᵢ global > κ_consorcio
- [ ] Reconfiguración automática dispara (no parche)
- [ ] Ecuación Amid reparte revenue ZNU/USDC según `nodeMode`
- [ ] Dashboard `/consorcio` muestra estado todos nodos en vivo

### Escalamiento (Fase 5+)
- [ ] Asimilar ARM (5 paquetes) → `capa-1/2/3` + trustlines
- [ ] Asimilar Solarpunk Utopia → `capa-1/2` energía/hábitat
- [ ] Asimilar Gaia/WhatMatters → `capa-4` gobernanza
- [ ] Asimilar Integral/Trustlines/Sensorica/Tekitl → módulos especializados

---

## 7. Próximos Pasos Inmediatos

1. **Crear spec OpenSpec del Consorcio** → `openspec/specs/alrac-consorcio.md`
2. **Implementar γ-CARMIS federado** → `capa-2-interoperabilidad/federation/gamma-carmis-federated.ts`
3. **Implementar trustlines simétricas** → `capa-2-interoperabilidad/federation/trustlines.ts`
4. **Registrar 3 nodos piloto** en `capa-2-interoperabilidad/federation/aut-cds-registry.ts`
5. **Correr triaxial verification** en cada nodo piloto
6. **Documentar en `docs/consorcio-alrac_architecture.md`** con diagramas Mermaid

---

*Remezcla generada aplicando **roba-como-artista** (Paso 3) sobre **mapa-mecanica-alraico.md** + **HSCSG v15 OS architecture**. Listo para confirmar alcance MVP y construir.*