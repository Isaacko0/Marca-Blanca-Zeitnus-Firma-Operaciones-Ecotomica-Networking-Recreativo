# Integración — destroysaas.ai: Collective Software (CS) model + Cell model

**Fuente:** https://github.com/ahoward/destroysaas  
**Fecha:** 2026-05-29  
**Licencia:** CC0 1.0 (Sistema Alráico).

---

## Propósito

Integra los dominios asimilados (modelo CS, célula, LCA/DAO, inventor equity, pledge, board, marketplace, SLA, IP de la LCA) con el corpus base ya asimilado (`regen-tribe-corpus-integral.ts`, `regen-tribe-analisis-avanzado.ts`, `regen-tribe-sovereign-systems.ts`, `regen-tribe-percon-flow-potentialism.ts`, `regen-tribe-holocracia-liquida.ts`) y los módulos previos (`cvnt.ts`, `caas.ts`, `znu.ts`, `boundaries.ts`, `regen-tribe-restore-x402-destroysaas.ts`).

---

## Vasos comunicantes con el corpus base

| Dominio nuevo | Conexión con corpus base | Nodo TS destino |
|---|---|---|
| Modelo CS (LCA + DAO + OpenCollective) | Gobernanza cooperativa y tesoro colectivo | `regen-tribe-destroysaas-cell-model.ts`, `znu.ts`, `caas.ts` |
| Célula + LCA + DAO | Nodo de gobernanza soberana | `regen-tribe-destroysaas-cell-model.ts`, `boundaries.ts` |
| Inventor equity (Wyoming LCA) | Distribución de valor fundador | `regen-tribe-destroysaas-cell-model.ts`, `cvnt.ts` |
| Pledge / tesoro en escrow | Mecanismo de financiación colectiva | `regen-tribe-destroysaas-cell-model.ts`, `regen-tribe-restore-x402-destroysaas.ts` (solo lógica pura) |
| Board (ranking por dólares comprometidos) | Priorización de necesidades | `regen-tribe-destroysaas-cell-model.ts`, `regen-tribe-corpus-integral.ts` |
| SLA (uptime, bug resolution) | Calidad del servicio de la célula | `regen-tribe-destroysaas-cell-model.ts`, `regen-tribe-analisis-avanzado.ts` |
| IP pertenece a la LCA | Soberanía del software sobre el código | `regen-tribe-destroysaas-cell-model.ts`, `regen-tribe-sovereign-systems.ts` |
| Celda como trabajo, no gobernanza | Separación capital/trabajo | `regen-tribe-destroysaas-cell-model.ts`, `regen-tribe-holocracia-liquida.ts` |
| Código libre, red es el valor | Open source + moat de red | `regen-tribe-destroysaas-cell-model.ts`, `regen-tribe-holocracia-liquida.ts` (software libre) |
| Pequeño como característica | Células para docenas-cientos de usuarios | `regen-tribe-percon-flow-potentialism.ts` (vecindarios) |

---

## Reglas de integración

1. **No reescribir código existente:** `store.ts` no se toca hasta decisión; `poh.ts` pre-existente de Esparza no se sobreescribe; `decay-tokens.ts` se mantiene aparte.
2. **No copiar código ni assets de licencias incompatibles:** `closer-ui` CC BY-NC 4.0 (solo lógica pura reimplementada); `proof-of-presence` contratos AGPL-1.0 (no copiados); `trina-ax` AGPL-3.0-only (solo metadatos + lógica pura reimplementada); código de destroysaas bajo COSM/AGPL/MIT — no copiado, solo lógica pura reimplementada.
3. **TypeScript puro**, cero dependencias npm nuevas (fetch built-in Node 18+).
4. **`tsc --noEmit`:** 0 errores nuevos tras cada módulo. Errores preexistentes en `brand-typography.ts`/`brand-voice.ts` no se tocan.
5. **No commitear cambios pre-existentes ajenos:** `store.ts.bak`, `vite.config.ts`, `fix-html.js`.
6. **Documentos bajo CC0 1.0:** dominio público.

---

## Secuencia de despliegue sugerida (meses 1–6)

- **Mes 1:** Definir conceptos de software en el Board con umbrales de patrocinio. Configurar `SoftwareConcept[]`.
- **Mes 2:** Implementar sistema de pledges en escrow y activación de célula. Operar `recordPledge()` + `isCellTriggered()`.
- **Mes 3:** Crear LCA + DAO + tesoro tras activación; asignar IP a la LCA. Ejecutar `createCell()`.
- **Mes 4:** Aplicar fórmula de inventor equity (Wyoming LCA) y votación ponderada → 1a1v tras 18 meses. Usar `calculateInventorEquity()` + `addCellMember()`.
- **Mes 5:** Seleccionar coop de desarrollo certificada bajo SLA; iniciar build. Configurar `SlaMetrics` + `developerCoopId`.
- **Mes 6:** Operar célula autogobernada; integrar con cvnt.ts, caas.ts, znu.ts, boundaries.ts y módulos regen-tribe-* existentes. Verificar `diagnoseCell()` y vasos comunicantes.

---

## Métricas de éxito

- `tsc --noEmit`: 0 errores nuevos en `regen-tribe-destroysaas-cell-model.ts`.
- Células activas ≥ 5 (mes 6).
- Umbral de activación alcanzado: 100% de células "triggered" → LCA formada.
- IP siempre propiedad de la LCA: 100% `ipOwner === "lca"`.
- SLA cumplido: ≥ 99% uptime, bugs resueltos < 24h.
- Retención de miembros: ≥ 8 miembros por célula (riesgo bajo).
- Inventor equity calculado con fórmula Wyoming LCA.
