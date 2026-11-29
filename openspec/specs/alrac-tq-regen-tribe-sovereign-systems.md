# OpenSpec alrac-tq-regen-tribe-sovereign-systems

**ID:** alrac-tq-regen-tribe-sovereign-systems  
**Versión:** v1.0  
**Estado:** borrador estable  
**Dominio:** Sistemas soberanos Regen Tribe + Integral Cooperative Economy (corpus asimilado Telegram topic 3651, 17/05/2026 - 19/10/2026)  
**Fecha:** 2026-05-29  
**Licencia:** CC0 1.0 (Sistema Alráico — dominio público)

---

## 1. Perspectiva Técnica

Módulo TypeScript puro `src/core/lib/regen-tribe-sovereign-systems.ts` que codifica siete dominios del nuevo corpus asimilado:

1. **Jardín forestal / pawpaw guild / gestión sintrópica** (Maryland, EEUU): 3 zonas de luz, plantas por zona, cronograma de sucesión (años 1-5), guild pawpaw-sauró-spicebush-comfrey, horario de poda, modelo negocio IQF congelación pulpa.
2. **Sovereignty Hub** (Ian Tairea): 3 fases (Survive/Build/Scale) × 7 capas (Survival/Preparedness/Stockpile/Production/Commerce/Teaching/Innovation) × 13 pilares (Water, Food, Shelter, Energy, Medicine, Communication, Manufacturing, Security, Transportation, Trade, Governance, Knowledge, Culture) = 273 celdas de diagnóstico.
3. **Crítica al DPP + alternativa OAE**: DPP como registro cerrado que cobra por transparencia, prima del 9.7%, enforcement desigual por estado miembro, sin KPI de éxito, sin detección de anomalías en tiempo real. Alternativa OAE: datos como bien común costo marginal → 0, transparencia elimina primas, detección abierta.
4. **Comercio desde primeros principios + OAD/ITC/COS/FRS**: definición de comercio como transferencia de valor percibido; corrupción del dólar (post-Bretton Woods 1971) y Bitcoin (minería/intercambio centralizados); cuatro subsistemas Integral; defensa contra captura (estructural, económica, gobernanza); bucle de validación de 5 pasos; 4 fases de dominio global (2026-2028+); defensa contra D.T. (sanciones dólares); UNTP como enfoque top-down limitado vs Integral bottom-up.
5. **BCCA 2026** (IEEE, 16-20 nov 2026): fechas, formatos, 5 pistas de simulación, 3 jugadas para Integral Collective (Token Engineering/DAO Governance, Post-Quantum/Zero-Trust, mapear sin publicar).
6. **Company OS** (Ian Tairea): IA agente para pequeñas empresas, electricista $1000/mes, socio 50/50, hosting VPS Claude Code.
7. **Origen del Profit + User Ownership** (Lord AGNUcius): profit desaparece cuando el usuario posee los medios de producción; modelo vesting de tierra 5-10 años para comunidades regenerativas, profit interno → cero, profit de turistas → inversores/escalamiento.

Cero dependencias npm nuevas; TypeScript estricto, ES2020, `tsc --noEmit` objetivo 0 errores nuevos.

---

## 2. Perspectiva de Dominio (Regen Tribe / Integral)

El módulo analiza la tensión entre sistemas capturados (dólar, Bitcoin, DPP cerrado, Bitcoin exchange centralizado) y alternativas soberanas (Integral post-monetario, OAD/ITC/COS/FRS, datos abiertos, user ownership). Incluye:

- **Jardín forestal**: sistema que trabaja con árboles maduros existentes, reduce estrés viento/calor, construye suelo sin insumos externos, produce en múltiples capas.
- **Sovereignty Hub**: herramienta de diagnóstico para comunidades; objetivo "Build" en todas las capas/pilares, luego "Scale".
- **DPP crítica**: el DPP es un contrato de alquiler sobre tierra ajena; enriquece consultorías de cumplimiento, corredores de datos, startups de transparencia-como-servicio.
- **Comercio post-monetario**: valor plural (uso, social, ecológico, temporal, relacional); ITC con decay impide acaparamiento; crédito mutuo creado contra trabajo real no contra deuda.
- **BCCA 2026**: sensor del mundo académico blockchain; gap entre novedad académica e implementación en producción.
- **Company OS**: motor financiero para pequeños negocios; oferta de socios regionales 50/50.
- **Profit/User Ownership**: vesting de tierra distribuye propiedad a trabajadores; profit interno se acerca a cero.

---

## 3. Perspectiva de Gobernanza / Integral

- **OAD**: principios de intercambio justo atestiguados de antemano por participantes; contexto-specifico, no universal.
- **ITC**: unidad de tiempo no moneda; decay 2-5%/trimestre; no transferible.
- **COS**: nodos soberanos en federación; infraestructura compartida.
- **FRS**: detección de anomalías por transacción; revisión humana; escalamiento a gobernanza.
- **Bucle validado**: OAD → COS → ITC → FRS → mejora OAD.
- **Defensa D.T.**: ITC opera fuera de rails del dólar; dos nodos intercambian directamente; el dólar solo entra al salir a moneda local.
- **User Ownership**: vesting de tierra 5-10 años; profit interno → cero; profit de excedente turístico → inversores.

---

## 4. Mapeo Isomórfico (9 conceptos)

| Concepto corpus fuente | Contraparte módulo TS | Archivo |
|---|---|---|
| Jardín forestal 3 zonas | `ZONAS_JARDIN_FORESTAL` | `src/core/lib/regen-tribe-sovereign-systems.ts` |
| Gestión sintrópica | `GESTION_SINTROPICA` | `src/core/lib/regen-tribe-sovereign-systems.ts` |
| Cronograma sucesión | `CRONOGRAMA_SUCESION` | `src/core/lib/regen-tribe-sovereign-systems.ts` |
| Guild pawpaw | `GUILD_PAWPAW` / `MODELO_NEGOCIO_PAWPAW` | `src/core/lib/regen-tribe-sovereign-systems.ts` |
| Horario poda | `HORARIO_PODA` | `src/core/lib/regen-tribe-sovereign-systems.ts` |
| Sovereignty Hub 3×7×13 | `SOVEREIGNTY_HUB` (273 celdas) | `src/core/lib/regen-tribe-sovereign-systems.ts` |
| Crítica DPP | `CRITICA_DPP` / `ALTERNATIVA_OAE` / `RESOLUCION_DPP` | `src/core/lib/regen-tribe-sovereign-systems.ts` |
| Comercio primeros principios | `DEFINICION_COMERCIO` / `CORRUPCION_SISTEMA` | `src/core/lib/regen-tribe-sovereign-systems.ts` |
| OAD/ITC/COS/FRS | `SUBSISTEMAS_INTEGRAL` / `DEFENSA_CAPTURA` / `PASOS_VALIDACION` | `src/core/lib/regen-tribe-sovereign-systems.ts` |
| Fases dominio | `FASES_DOMINIO` / `PROBLEMA_DT` | `src/core/lib/regen-tribe-sovereign-systems.ts` |
| UNTP | `REFERENCIA_UNTP` | `src/core/lib/regen-tribe-sovereign-systems.ts` |
| BCCA 2026 | `BCCA_2026` / `JUGADAS_BCCA` | `src/core/lib/regen-tribe-sovereign-systems.ts` |
| Company OS | `OFERTA_COMPANY_OS` | `src/core/lib/regen-tribe-sovereign-systems.ts` |
| Profit/User Ownership | `TEORIA_PROFIT` / `MODELO_VESTING_TIERRA` / `APLICACION_COMUNIDAD_REGENERATIVA` | `src/core/lib/regen-tribe-sovereign-systems.ts` |
| Resumen ejecutivo | `resumenAsimilacion` | `src/core/lib/regen-tribe-sovereign-systems.ts` |

---

## 5. Límites Duros

- No copiar código de licencias incompatibles (closer-ui CC BY-NC 4.0, proof-of-presence AGPL-1.0, trina-ax AGPL-3.0).
- No tocar `store.ts.bak`, `vite.config.ts`, `fix-html.js`.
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
| Zonas jardín forestal | 3 |
| Cronograma sucesión (años) | 4 |
| Componentes guild pawpaw | 4 |
| Horarios de poda | 3 |
| Celdas Sovereignty Hub (3×7×13) | 273 |
| Puntos crítica DPP | 5 |
| Alternativas OAE | 3 |
| Resoluciones DPP | 2 |
| Corrupciones sistema (dólar, Bitcoin) | 2 |
| Subsistemas Integral | 4 |
| Defensas contra captura | 3 |
| Pasos validación bucle | 5 |
| Fases dominio global | 4 |
| Problemas D.T. | 1 |
| Referencias UNTP | 1 |
| Simulaciones BCCA 2026 | 5 |
| Jugadas BCCA | 3 |
| Oferta Company OS | 1 |
| Teoría profit | 1 |
| Modelo vesting tierra | 1 |
| Aplicaciones comunidad regenerativa | 3 |

---

## 7. Vasos Comunicantes

- `src/core/lib/regen-tribe-corpus-integral.ts` — módulo base del corpus (manufacturing, supply chain, 10-tier, POMDP, FATE/SCOPs, Network Parity, Economic Displacement, RTRN, UN ECE Rec.50).
- `src/core/lib/regen-tribe-analisis-avanzado.ts` — análisis avanzado previo (SaaS Apocalypse, Investor Plus, Oil/Hormuz, FPF, MVI, UNECE Rec 49/50, trusted/parasitic, stack Rust).
- `src/core/lib/regen-tribe-restore-x402-destroysaas.ts` — módulo previo x402+DestroySaaS.
- `openspec/specs/alrac-tq-regen-tribe-corpus-integral.md` — OpenSpec del corpus base.
- `openspec/specs/alrac-tq-regen-tribe-analisis-avanzado.md` — OpenSpec del análisis avanzado previo.
- `docs/regen-tribe-corpus-integral_integration.md` — integración con `cvnt.ts`, `caas.ts`, `znu.ts`, `boundaries.ts`.
