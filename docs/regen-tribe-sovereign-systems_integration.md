# Integración — Sistemas Soberanos Regen Tribe + Integral

**Fuente:** `pasted_content_2026-11-29_02-43-33-002_486c63.txt` (Telegram topic 3651)  
**Fecha:** 2026-05-29  
**Licencia:** CC0 1.0 (Sistema Alráico)

---

## Propósito

Integra los dominios asimilados (jardín forestal/pawpaw, Sovereignty Hub, crítica al DPP + OAE, comercio desde primeros principios + OAD/ITC/COS/FRS, BCCA 2026, Company OS, origen del Profit/User Ownership) con el corpus base ya asimilado (`regen-tribe-corpus-integral.ts`, `regen-tribe-analisis-avanzado.ts`) y los módulos previos (`cvnt.ts`, `caas.ts`, `znu.ts`, `boundaries.ts`, `regen-tribe-restore-x402-destroysaas.ts`).

---

## Vasos comunicantes con el corpus base

| Dominio nuevo | Conexión con corpus base | Nodo TS destino |
|---|---|---|
| Jardín forestal / pawpaw / sintrópica | Producción alimentaria nodo, FRS métricas ecológicas | `regen-tribe-corpus-integral.ts`, `caas.ts` |
| Sovereignty Hub (3×7×13) | Diagnóstico nodos, gobernanza CDS | `boundaries.ts`, `regen-tribe-corpus-integral.ts` |
| Crítica al DPP + alternativa OAE | Transparencia supply chain, EU DPP julio 2026, datos abiertos vs gated | `regen-tribe-restore-x402-destroysaas.ts` (x402 + corridor) |
| Comercio post-monetario OAD/ITC/COS/FRS | Núcleo económico Integral; ITC con decay | `regen-tribe-corpus-integral.ts` |
| BCCA 2026 | Sensor academia blockchain; jugada Token Engineering/DAO | `boundaries.ts`, `openspec/specs/` |
| Company OS (Ian Tairea) | Motor financiero pequeño negocio; socio 50/50 | `caas.ts`, `regen-tribe-corpus-integral.ts` |
| Origen Profit / User Ownership / vesting tierra | ITC no transferible, profit interno → cero, propiedad distribuida | `regen-tribe-corpus-integral.ts`, `znu.ts` |

---

## Reglas de integración

1. **No reescribir código existente**: `store.ts` no se toca hasta decisión; `poh.ts` pre-existente de Esparza no se sobreescribe; `decay-tokens.ts` se creó aparte y se mantiene.
2. **No copiar código ni assets de licencias incompatibles**: `closer-ui` CC BY-NC 4.0 (solo lógica pura reimplementada); `proof-of-presence` contratos AGPL-1.0 (no copiados); `trina-ax` AGPL-3.0-only (solo metadatos + lógica pura reimplementada).
3. **TypeScript puro**, cero dependencias npm nuevas (fetch built-in Node 18+).
4. **`tsc --noEmit`**: 0 errores nuevos tras cada módulo. Errores preexistentes en `brand-typography.ts`/`brand-voice.ts` no se tocan.
5. **No commitear cambios pre-existentes ajenos**: `store.ts.bak`, `vite.config.ts`, `fix-html.js`.
6. **Documentos bajo CC0 1.0**: dominio público.

---

## Secuencia de despliegue sugerida (meses 1–6)

- **Mes 1**: Instalar nodo Holochain (3× redundancia), aplicar a Integral Phase 1, mapear bienes comunitarios a EU DPP, definir una contribución y ejecutar ledger ITC con 3 miembros (semanas 1–2).
- **Mes 2–3**: Instalar Ollama + SurrealDB + LibreMesh, diseñar modelo ITC temporal decay, construir biblioteca OAD templates, segundo nodo probado (mes 3).
- **Mes 4–6**: POC ITC en Polymesh testnet, estructura datos EU DPP (UNTP vocabulary), checklist preparación VAP RBA, empezar registro EU DPP.

---

## Métricas de éxito

- `tsc --noEmit`: 0 errores nuevos en `regen-tribe-sovereign-systems.ts`.
- MVI corriendo con 3 miembros reales (semanas 1–2).
- 273 celdas Sovereignty Hub mapeadas (diagnóstico nodos).
- 5 comunidades nodos operando (meses 7–12).
- 20 productores EU DPP registrados (meses 7–12).
- Profit interno → cero en bienes predecibles (vesting tierra 5–10 años).
