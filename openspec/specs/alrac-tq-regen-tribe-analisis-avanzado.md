# OpenSpec alrac-tq-regen-tribe-analisis-avanzado

**ID:** alrac-tq-regen-tribe-analisis-avanzado  
**Versión:** v1.0  
**Estado:** borrador estable  
**Dominio:** Análisis avanzado Regen Tribe + Integral Cooperative Economy (corpus asimilado Telegram topic 3651)  
**Fecha:** 2026-05-13  
**Licencia:** CC0 1.0 (Sistema Alráico — dominio público)

---

## 1. Perspectiva Técnica

Módulo TypeScript puro `src/core/lib/regen-tribe-analisis-avanzado.ts` que codifica los marcos analíticos del sub-agente Genesis (Telegram topic 3651):

1. **SaaS Apocalypse** — evaluación de compresión de asientos enterprise, P/E sectorial, defensivas (ServiceNow/Armis, Salesforce AgentForce, Adobe indemnización legal).
2. **Investor Plus Weekly** — concentración de ganancias (71% EPS Q1 en 3 empresas), confianza consumidor 49.8, vivienda como indicador adelantado, corrección técnica S&P 6700-6800.
3. **Oil/Hormuz + Semiconductores** — 500M barriles reservas en 60 días, umbral recesión $25/bbl, SOX 4-sigma, Intel +220% mes, AMD +137% 70 días.
4. **FPF Integral Collective** — 4 capas (condiciones supervivencia, requisitos estructurales, decisiones estratégicas, no-hacer).
5. **MVI corregido** — CDS+ITC fusionados, timeline 90 días, energía soberanía realidad check.
6. **Reglamento UNECE Rec 49/50** + mapeo DPP regional (UE julio 2026, Japón, Corea, UK, EEUU, China).
7. **Entidades trusted/parasitic** y mapeo geográfico (22 zonas).
8. **Stack Rust-nativo** (Polymesh, Holochain, Centrifuge, Solana RWA, Chainlink).

Cero dependencias npm nuevas; TypeScript estricto, ES2020, `tsc --noEmit` objetivo 0 errores nuevos.

---

## 2. Perspectiva de Dominio (Regen Tribe / Integral)

El módulo analiza la tensión entre la economía de mercado capturada (BlackRock, Palantir, Idoneus) y el modelo post-monetario federado de Integral Collective (CDS/OAD/ITC/COS/FRS). Incluye:

- **Análisis SaaS apocalypse**: el desplazamiento laboral por IA comprime demanda enterprise; la tesis del trader ignora el bucle labor → consumo → ingresos corporativos.
- **Macro framing**: concentración de ganancias estrecha, confianza consumidor colapso, vivienda liderando corrección, riesgo inflación Hormuz no precio.
- **MVI Integral**: no especificar 5 subsistemas a la vez; ejecutar ledger contribución con 3 personas, dejar que OAD emerja del conflicto.
- **Energía soberanía**: problema físico, no de software; contrato solar comunitario + generador + jardín + co-op comida.

---

## 3. Perspectiva de Gobernanza / Integral

- **CDS + ITC son lo mismo en la práctica**: lo que cuenta como contribución determina el crédito.
- **FRS es vista agregada del ledger**, no subsistema separado.
- **OAD emerge del conflicto** (mes 2), no se especifica de antemano.
- **Decisiones estratégicas**: Escenario 4 (anti-frágil) como norte; Escenario 2 (soberanía datos) como base ejecutable; Escenario 1 solo puente temporal.
- **No-hacer**: no construir sobre SaaS centralizado sin salida; no tratar desplazamiento laboral como externo; no asumir corrección limpia; no diferir reconciliación ITC offline.

---

## 4. Mapeo Isomórfico (7 conceptos)

| Concepto corpus fuente | Contraparte módulo TS | Archivo |
|---|---|---|
| Análisis SaaS Apocalypse | `SAAS_APOCALYPSE` / `evaluarSaaSApocalypse` | `src/core/lib/regen-tribe-analisis-avanzado.ts` |
| Investor Plus Weekly macro | `MACRO_FRAMING` / `analizarMacroFraming` | `src/core/lib/regen-tribe-analisis-avanzado.ts` |
| Oil/Hormuz + Semis | `OIL_SEMICONDUCTORS` | `src/core/lib/regen-tribe-analisis-avanzado.ts` |
| FPF Integral (4 capas) | `CONDICIONES_SUPERVIVENCIA`, `REQUISITOS_ESTRUCTURALES`, `DECISIONES_ESTRATEGICAS`, `NO_HACER` | `src/core/lib/regen-tribe-analisis-avanzado.ts` |
| MVI corregido | `MVI_HITOS` / `resumenMVI` | `src/core/lib/regen-tribe-analisis-avanzado.ts` |
| UNECE Rec 49/50 + DPP | `RECS_UNECE`, `REGIONES_DPP` | `src/core/lib/regen-tribe-analisis-avanzado.ts` |
| Entidades trusted/parasitic + geográfico | `ENTIDADES`, `ZONAS` | `src/core/lib/regen-tribe-analisis-avanzado.ts` |
| Stack Rust-nativo | `STACK_RUST` / `tReXEstado` | `src/core/lib/regen-tribe-analisis-avanzado.ts` |
| Resumen ejecutivo | `resumenAnalisisAvanzado` | `src/core/lib/regen-tribe-analisis-avanzado.ts` |

---

## 5. Límites Duros

- No copiar código de licencias incompatibles (closer-ui CC BY-NC 4.0, proof-of-presence AGPL-1.0, trina-ax AGPL-3.0).
- No tocar `store.ts.bak`, `vite.config.ts`, `fix-html.js` (cambios pre-existentes ajenos).
- No commitear cambios pre-existentes ajenos.
- TypeScript puro, cero dependencias npm nuevas (fetch built-in Node 18+).
- `tsc --noEmit` debe reportar 0 errores nuevos tras el módulo.
- Documentos bajo CC0 1.0 (Sistema Alráico): dominio público.

---

## 6. KPIs

| KPI | Valor objetivo |
|---|---|
| Errores `tsc --noEmit` nuevos | 0 |
| Módulos TS analíticos | 1 |
| Condiciones supervivencia FPF | 4 |
| Requisitos estructurales FPF | 5 |
| Decisiones estratégicas FPF | 3 |
| No-hacer FPF | 4 |
| Hitos MVI (90 días) | 5 |
| Recomendaciones UNECE Rec 49/50 | 4 |
| Regiones mapeadas DPP | 6 |
| Entidades trusted | 5 |
| Entidades parasitic | 5 |
| Zonas geográficas mapeadas | 22 |
| Herramientas stack Rust | 6 |

---

## 7. Vasos Comunicantes

- `src/core/lib/regen-tribe-corpus-integral.ts` — módulo base del corpus (manufacturing, supply chain, 10-tier, POMDP, FATE/SCOPs, Network Parity, Economic Displacement, RTRN, UN ECE Rec.50).
- `src/core/lib/regen-tribe-restore-x402-destroysaas.ts` — módulo previo x402+DestroySaaS.
- `openspec/specs/alrac-tq-regen-tribe-corpus-integral.md` — OpenSpec del corpus base.
- `docs/regen-tribe-corpus-integral_integration.md` — integración con `cvnt.ts`, `caas.ts`, `znu.ts`, `boundaries.ts`.
