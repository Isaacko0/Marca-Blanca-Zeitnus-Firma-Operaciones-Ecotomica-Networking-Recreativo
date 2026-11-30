# Integración — Proyecto ZEITNUS: Transición hacia una Civilización Consciente

**Fuente:** `pagina google sites PROYECTO ZEITNUS.txt`  
**Fecha:** 2026-05-29  
**Licencia:** CC0 1.0 (Sistema Alráico).

---

## Propósito

Integra los dominios asimilados del Proyecto ZEITNUS (manifiesto 12 capítulos, arquitectura latinoamericana 2076, 4 momentos de implementación, 4 fases estratégicas, informe ZEITNUS, documento de propuesta revisada 2027: gobernanza, modelo económico, marco tecnológico, hoja de ruta, riesgos, indicadores) con el corpus base ya asimilado (`regen-tribe-corpus-integral.ts`, `regen-tribe-analisis-avanzado.ts`, `regen-tribe-sovereign-systems.ts`, `regen-tribe-percon-flow-potentialism.ts`, `regen-tribe-holocracia-liquida.ts`, `regen-tribe-destroysaas-cell-model.ts`) y los módulos previos (`cvnt.ts`, `caas.ts`, `znu.ts`, `boundaries.ts`, `regen-tribe-restore-x402-destroysaas.ts`).

---

## Vasos comunicantes con el corpus base

| Dominio ZEITNUS | Conexión con corpus base | Nodo TS destino |
|---|---|---|
| 8 principios operativos (regeneración, autonomía energética, economía circular, gobernanza sociocracia 3.0, equidad, transparencia, aprendizaje abierto, resiliencia) | Principios de nodo y métricas de alineación | `regen-tribe-zeitnus-proyecto.ts`, `boundaries.ts`, `znu.ts` |
| Asamblea general + comité de ética + consejo operativo (5 personas, 3 años) | Gobernanza comunitaria rotativa | `regen-tribe-zeitnus-proyecto.ts`, `znu.ts`, `regen-tribe-holocracia-liquida.ts` |
| Áreas funcionales (producción, bienestar, relaciones) | Áreas de operación del nodo | `regen-tribe-zeitnus-proyecto.ts`, `caas.ts` |
| Grupos temáticos autónomos (energía, alimentación, construcción, educación, salud) | Dominios temáticos del nodo | `regen-tribe-zeitnus-proyecto.ts`, `regen-tribe-sovereign-systems.ts` |
| 5 fuentes de ingreso (educación 35%, agroecología 25%, turismo 15%, consultoría 15%, donaciones 10%) | Modelo de ingresos del nodo comunitario | `regen-tribe-zeitnus-proyecto.ts`, `cvnt.ts` |
| Financiación inicial $4.5M y costos año 3 $1.05M | Presupuesto y tesoro del nodo | `regen-tribe-zeitnus-proyecto.ts`, `cvnt.ts`, `regen-tribe-destroysaas-cell-model.ts` |
| Infraestructura energética (solar 150 kWp, baterías 500 kWh, autonomía 85%) | Energía del nodo físico | `regen-tribe-zeitnus-proyecto.ts`, `regen-tribe-sovereign-systems.ts` |
| Sistema hídrico (pluvial 100%, gris 90%, negra 95%) | Agua del nodo físico | `regen-tribe-zeitnus-proyecto.ts`, `regen-tribe-sovereign-systems.ts` |
| Construcción (materiales locales, vida útil 50 años) | Infraestructura física | `regen-tribe-zeitnus-proyecto.ts`, `regen-tribe-sovereign-systems.ts` |
| Hoja de ruta 4 fases 2027-2037 (Fase 0→4) | Cronograma de despliegue del nodo | `regen-tribe-zeitnus-proyecto.ts`, `regen-tribe-percon-flow-potentialism.ts` |
| Riesgos y mitigaciones (7 riesgos) | Gestión de riesgos del nodo | `regen-tribe-zeitnus-proyecto.ts`, `regen-tribe-analisis-avanzado.ts` |
| Indicadores de éxito (huella ecológica, autonomía energética, autosuficiencia alimentaria, residuos, balance, satisfacción, alcance) | Métricas de desempeño | `regen-tribe-zeitnus-proyecto.ts`, `regen-tribe-analisis-avanzado.ts` |
| Informe ZEITNUS anual | Medición y reporte de progreso | `regen-tribe-zeitnus-proyecto.ts`, `regen-tribe-analisis-avanzado.ts` |
| Licenciamiento CC BY-NC-SA 4.0 (documento fuente) | Licencia de distribución (referencia, no código) | `regen-tribe-zeitnus-proyecto.ts` (solo metadata) |
| Contacto contacto@zeitnus.org, sede CDMX y San José | Información de contacto del nodo | `regen-tribe-zeitnus-proyecto.ts` |

---

## Reglas de integración

1. **No reescribir código existente:** `store.ts` no se toca hasta decisión; `poh.ts` pre-existente de Esparza no se sobreescribe; `decay-tokens.ts` se mantiene aparte.
2. **No copiar código ni assets de licencias incompatibles:** `closer-ui` CC BY-NC 4.0 (solo lógica pura reimplementada); `proof-of-presence` contratos AGPL-1.0 (no copiados); `trina-ax` AGPL-3.0-only (solo metadatos + lógica pura reimplementada); documento fuente ZEITNUS CC BY-NC-SA 4.0 — no copiado, solo lógica pura reimplementada.
3. **TypeScript puro**, cero dependencias npm nuevas (fetch built-in Node 18+).
4. **`tsc --noEmit`:** 0 errores nuevos tras cada módulo. Errores preexistentes en `brand-typography.ts`/`brand-voice.ts` no se tocan.
5. **No commitear cambios pre-existentes ajenos:** `store.ts.bak`, `vite.config.ts`, `fix-html.js`.
6. **Documentos bajo CC0 1.0:** dominio público.

---

## Secuencia de despliegue sugerida (meses 1–120, 2027–2037)

- **Mes 1–12 (Fase 0):** Constitución jurídica, terreno, equipo fundador, diseño, alianzas. Configurar `ZEITNUS_PHASES.fase0` y hitos verificables.
- **Mes 13–36 (Fase 1):** Vivienda y servicios 25-30 personas, energía y agua, agricultura piloto. Operar `defaultEnergyInfrastructure()` + `defaultWaterWasteSystem()`.
- **Mes 37–60 (Fase 2):** Expansión 75-100 personas, diversificación ingresos, gobernanza completa. Activar `defaultIncomeStreams()` + `defaultGovernanceStructure()`.
- **Mes 61–96 (Fase 3):** Tercerización, publicación resultados, proyectos derivados, protocolos de replicación. Verificar `diagnoseZeitnusAlignment()`.
- **Mes 97–120 (Fase 4):** Expansión 150-200 personas, réplicas geográficas, políticas públicas, red descentralizada. Integrar con cvnt.ts, caas.ts, znu.ts, boundaries.ts y módulos regen-tribe-* existentes.

---

## Métricas de éxito

- `tsc --noEmit`: 0 errores nuevos en `regen-tribe-zeitnus-proyecto.ts`.
- Autonomía energética Fase 3 ≥ 85% (`defaultSuccessMetrics`).
- Huella ecológica per cápita Fase 3 ≤ 1.0 hectárea global (`defaultSuccessMetrics`).
- Autosuficiencia alimentaria Fase 3 ≥ 70% (`defaultSuccessMetrics`).
- Residuos a vertedero ≤ 5% (`defaultWaterWasteSystem`).
- Financiación inicial Fase 1 = $4,500,000 (`defaultInitialFinancing`).
- Costos operativos año 3 = $1,050,000 (`defaultAnnualOperatingCosts`).
- ≥ 80% hitos verificables por fase antes de avanzar (`ZEITNUS_PHASES`).
