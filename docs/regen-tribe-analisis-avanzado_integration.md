# Integración — Análisis Avanzado Regen Tribe + Integral

**Fuente:** `pasted_content_2026-11-29_01-09-37-601_553881.txt` (Telegram topic 3651)  
**Fecha:** 2026-05-13  
**Licencia:** CC0 1.0 (Sistema Alráico)

---

## Propósito

Integra los marcos analíticos nuevos (SaaS Apocalypse, Investor Plus Weekly, Oil/Hormuz + Semiconductores, FPF Integral, MVI corregido, paisaje regulatorio UNECE Rec 49/50, mapeo trusted/parasitic y geográfico, stack Rust-nativo) con el corpus base ya asimilado (`regen-tribe-corpus-integral.ts`) y los módulos previos (`cvnt.ts`, `caas.ts`, `znu.ts`, `boundaries.ts`, `regen-tribe-restore-x402-destroysaas.ts`).

---

## Vasos comunicantes con el corpus base

| Módulo análisis avanzado | Conexión con corpus base | Nodo TS destino |
|---|---|---|
| FPF Capa 1 (condiciones supervivencia) | FEEEDBACK → `FRS` (ecological/social/economic/operational) | `regen-tribe-corpus-integral.ts` |
| FPF Capa 2 (requisitos estructurales) | `CDS` ↔ `OAD` ↔ `ITC` ↔ `COS` ↔ `FRS` | `regen-tribe-corpus-integral.ts` |
| FPF Capa 3 (decisiones estratégicas) | Gobernanza node + externos (SaaS, energía) | `boundaries.ts`, `regen-tribe-restore-x402-destroysaas.ts` |
| MVI corregido (CDS+ITC fusionados) | `CDS` + `ITC` = núcleo económico vivo | `regen-tribe-corpus-integral.ts` |
| Energía soberanía | Infraestructura física nodo | `caas.ts`, `znu.ts` |
| UNECE Rec 49/50 + DPP | Transparencia supply chain, EU DPP julio 2026 | `regen-tribe-restore-x402-destroysaas.ts` (x402 + corridor) |
| Entidades trusted/parasitic | Selección socios, mitigación captura | `boundaries.ts` |
| Mapeo geográfico | Despliegue nodos por zona prioridad | `caas.ts` |
| Stack Rust-nativo | ITC en Polymesh, apps en Holochain | `regen-tribe-corpus-integral.ts` |

---

## Reglas de integración

1. **No reescribir código existente**: `store.ts` no se toca hasta decisión; `poh.ts` pre-existente de Esparza no se sobreescribe; `decay-tokens.ts` se creó aparte y se mantiene.
2. **No copiar código ni assets de licencias incompatibles**: `closer-ui` CC BY-NC 4.0 (solo lógica pura reimplementada); `proof-of-presence` contratos AGPL-1.0 (no copiados); `trina-ax` AGPL-3.0-only (solo metadatos + lógica pura reimplementada).
3. **TypeScript puro**, cero dependencias npm nuevas (fetch built-in Node 18+).
4. **`tsc --noEmit`**: 0 errores nuevos tras cada módulo. Errores preexistentes en `brand-typography.ts`/`brand-voice.ts` no se tocan.
5. **No commitear cambios pre-existentes ajenos**: `store.ts.bak`, `vite.config.ts`, `fix-html.js`.
6. **Documentos bajo CC0 1.0**: dominio público.

---

## Secuencia de despliegue recomendada (meses 1–6)

- **Mes 1**: Ordenar hardware (3× RasPi 5 + LoRa + GPS), aplicar a Integral Phase 1, mapear bienes comunitarios a EU DPP, identificar alcance RBA (electrónica/textil).
- **Mes 2–3**: Desplegar nodo Holochain (3× redundancia), instalar Ollama + SurrealDB + LibreMesh, diseñar modelo ITC temporal decay, construir biblioteca OAD templates.
- **Mes 4–6**: POC ITC en Polymesh testnet, estructura datos EU DPP (UNTP vocabulary), checklist preparación VAP RBA, empezar registro registro EU DPP.

---

## Métricas de éxito

- `tsc --noEmit`: 0 errores nuevos en `regen-tribe-analisis-avanzado.ts`.
- MVI corriendo con 3 miembros reales (semanas 1–2).
- Segundo nodo probado (mes 3).
- 5 comunidades nodos operando (meses 7–12).
- 20 productores EU DPP registrados (meses 7–12).
- VAP RBA Platinum (200+ puntos) (meses 7–12).
