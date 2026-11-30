# Integración — Holocracia Líquida + EBR + IA Federada

**Fuentes:** La organizacion holocratica liquida.docx (Escorihuela "Ulises", 2016) + La organizacion holocratica liquida.pdf (EBR Hub / Dario Norberto Ruiz, 2026).  
**Fecha:** 2026-05-29  
**Licencia:** CC0 1.0 (Sistema Alráico).

---

## Propósito

Integra los dominios asimilados (holones líquidos, círculos, roles líquidos, dobles enlaces líquidos, consentimiento dinámico, veto físico, holones metabólicos EBR, federación de agentes IA, software libre/código abierto) con el corpus base ya asimilado (`regen-tribe-corpus-integral.ts`, `regen-tribe-analisis-avanzado.ts`, `regen-tribe-sovereign-systems.ts`, `regen-tribe-percon-flow-potentialism.ts`) y los módulos previos (`cvnt.ts`, `caas.ts`, `znu.ts`, `boundaries.ts`, `regen-tribe-restore-x402-destroysaas.ts`).

---

## Vasos comunicantes con el corpus base

| Dominio nuevo | Conexión con corpus base | Nodo TS destino |
|---|---|---|
| Holones líquidos + holararquía líquida | Gobernanza de nodos, círculos autogestionados | `regen-tribe-holocracia-liquida.ts`, `boundaries.ts`, `znu.ts` |
| Roles líquidos vs cargos permanentes | Rotación de roles, salida digna | `regen-tribe-holocracia-liquida.ts`, `regen-tribe-sovereign-systems.ts` |
| Dobles enlaces líquidos (rotación, multi-enlace, digital) | Flujo de información entre nodos | `regen-tribe-holocracia-liquida.ts`, `boundaries.ts` |
| Consentimiento dinámico + fecha de caducidad | Toma de decisiones por consentimiento | `regen-tribe-holocracia-liquida.ts`, `znu.ts` |
| Veto físico (límites biofísicos EBR) | Límites ecológicos sobre decisiones | `regen-tribe-holocracia-liquida.ts`, `regen-tribe-analisis-avanzado.ts` |
| Holones metabólicos EBR (6 funciones) | Funciones metabólicas del vecindario | `regen-tribe-holocracia-liquida.ts`, `regen-tribe-percon-flow-potentialism.ts` |
| Federación de agentes IA por holón | IA como sistema nervioso distribuido | `regen-tribe-holocracia-liquida.ts`, `regen-tribe-analisis-avanzado.ts` (stack Rust/IA) |
| Software libre / código abierto (4 libertades) | Transparencia radical, soberanía cognitiva | `regen-tribe-holocracia-liquida.ts` |
| EBR (sin dinero, patrimonio común) | Valor dual ZNU/USD, post-monetario | `cvnt.ts`, `znu.ts`, `regen-tribe-corpus-integral.ts` |
| Principio de salida digna | Autonomía de miembros, disolución sin estigma | `regen-tribe-holocracia-liquida.ts`, `regen-tribe-sovereign-systems.ts` |

---

## Reglas de integración

1. **No reescribir código existente:** `store.ts` no se toca hasta decisión; `poh.ts` pre-existente de Esparza no se sobreescribe; `decay-tokens.ts` se mantiene aparte.
2. **No copiar código ni assets de licencias incompatibles:** `closer-ui` CC BY-NC 4.0 (solo lógica pura reimplementada); `proof-of-presence` contratos AGPL-1.0 (no copiados); `trina-ax` AGPL-3.0-only (solo metadatos + lógica pura reimplementada).
3. **TypeScript puro**, cero dependencias npm nuevas (fetch built-in Node 18+).
4. **`tsc --noEmit`:** 0 errores nuevos tras cada módulo. Errores preexistentes en `brand-typography.ts`/`brand-voice.ts` no se tocan.
5. **No commitear cambios pre-existentes ajenos:** `store.ts.bak`, `vite.config.ts`, `fix-html.js`.
6. **Documentos bajo CC0 1.0:** dominio público.

---

## Secuencia de despliegue sugerida (meses 1–6)

- **Mes 1:** Definir holones líquidos por tipo (estructural, proyecto, espontáneo) y función metabólica EBR. Configurar `LiquidHolon[]`.
- **Mes 2:** Implementar roles líquidos y dobles enlaces líquidos (rotación, multi-enlace, enlace digital). Operar `LiquidRole[]` + `LiquidLink[]`.
- **Mes 3:** Implementar consentimiento dinámico con fecha de caducidad y reafirmación. Aplicar `physicalVeto()` para límites biofísicos.
- **Mes 4:** Configurar gobernanza líquida (EBR, sociocracia3, IA de código abierto, transparencia radical). Activar `LiquidGovernanceConfig`.
- **Mes 5:** Desplegar federación de agentes IA por holón (holones cognitivos líquidos) con pesos publicados.
- **Mes 6:** Integrar con `cvnt.ts`, `caas.ts`, `znu.ts`, `boundaries.ts` y módulos regen-tribe-* existentes. Verificar vasos comunicantes.

---

## Métricas de éxito

- `tsc --noEmit`: 0 errores nuevos en `regen-tribe-holocracia-liquida.ts`.
- Autonomía media de holones ≥ 0.7 (`diagnoseHolon`).
- Integración media de holones ≥ 0.6 (`diagnoseHolon`).
- 100% de holones con `reviewAt` definido (ciclo de vida explícito).
- 100% de decisiones con veto físico aplicado cuando `ecologicalImpact > thermodynamicLimit`.
- 100% de agentes IA con `weightsPublished = true`.
- 100% de roles con `reviewAt` definido.
