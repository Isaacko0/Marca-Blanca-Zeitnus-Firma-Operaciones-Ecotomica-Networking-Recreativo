# Integración — Regenerative Neighborhood Framework + PerCon Flow / Potentialism

**Fuentes:** Regenerative Neighborhood Framework Report; Need to build self-sufficient Christian Communities (Thomas Poetter); PerCon Flow / Capitalism 6.0 / Potentialism (Thomas Poetter, 3 PDFs).  
**Fecha:** 2026-05-29  
**Licencia:** CC0 1.0 (Sistema Alráico).

---

## Propósito

Integra los dominios asimilados (vecindarios regenerativos RNF, PerCon Flow / Potentialism, comunidades autosuficientes, $LAND token, SoG Village) con el corpus base ya asimilado (`regen-tribe-corpus-integral.ts`, `regen-tribe-analisis-avanzado.ts`, `regen-tribe-sovereign-systems.ts`) y los módulos previos (`cvnt.ts`, `caas.ts`, `znu.ts`, `boundaries.ts`, `regen-tribe-restore-x402-destroysaas.ts`).

---

## Vasos comunicantes con el corpus base

| Dominio nuevo | Conexión con corpus base | Nodo TS destino |
|---|---|---|
| RNF 5 categorías (Ecology, Hardware, Human Systems, Software, Economy) | Diagnóstico de nodos y categorías | `regen-tribe-percon-flow-potentialism.ts`, `boundaries.ts` |
| PerCon Flow / Potentialism (NBV, UBI, sin interés, sin especulación) | Núcleo económico alternativo | `regen-tribe-percon-flow-potentialism.ts`, `cvnt.ts` |
| RTRN 5 niveles (survival→sovereign) | Taxonomía de niveles de desarrollo | `regen-tribe-corpus-integral.ts` (10-Tier) |
| Comunidades autosuficientes / $LAND / SoG Village | Modelo de comunidad y moneda local | `caas.ts`, `regen-tribe-percon-flow-potentialism.ts` |
| Holacracia / Sociocracia / DAOs / DHOs | Gobernanza distribuida | `znu.ts`, `boundaries.ts` |
| Common Good Matrix | Evaluación de impacto | `regen-tribe-analisis-avanzado.ts` |
| Jardín forestal / Sovereignty Hub | Infraestructura física del vecindario | `regen-tribe-sovereign-systems.ts` |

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

- **Mes 1:** Definir nodos de vecindario por categoría RNF (Ecology, Hardware, Human Systems, Software, Economy). Configurar `NeighborhoodNode[]`.
- **Mes 2:** Implementar diagnóstico por nodo y cálculo de NBV. Operar `diagnoseNeighborhood()` + `calculateNBV()`.
- **Mes 3:** Configurar Potentialism (UBI base, interés 0, sin especulación, moneda POT, IA gestionada). Activar `PotentialismConfig`.
- **Mes 4:** Validar transición capitalism5 → potentialism6 con `potentialismTransitionSteps()`.
- **Mes 5:** Trazar camino de autosuficiencia (meta ratio 0.8 en 12 meses) con `selfSufficiencyPath()`.
- **Mes 6:** Integrar con `cvnt.ts`, `caas.ts`, `znu.ts`, `boundaries.ts`. Verificar vasos comunicantes.

---

## Métricas de éxito

- `tsc --noEmit`: 0 errores nuevos en `regen-tribe-percon-flow-potentialism.ts`.
- Score general de vecindario ≥ 0.7 (`diagnoseNeighborhood`).
- Ratio de autosuficiencia ≥ 0.8 en 12 meses (`selfSufficiencyPath`).
- NBV por entidad > 0 (`calculateNBV`).
- ≥ 5 nodos activos por categoría RNF.
- 6 pasos de transición económica implementados (`potentialismTransitionSteps`).
