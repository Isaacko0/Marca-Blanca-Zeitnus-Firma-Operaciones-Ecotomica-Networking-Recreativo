// src/core/lib/regen-tribe-zeitnus-proyecto.ts
// Asimilación: Proyecto ZEITNUS — Transición hacia una Civilización Consciente
// Fuente: pagina google sites PROYECTO ZEITNUS.txt (Manifiesto, Arquitectura Latinoamericana 2076,
//         ¿Qué propone el Proyecto Zeitnus?, De la crítica sistémica a la arquitectura de una alternativa,
//         Documento de Propuesta Revisada para 2027).
// Método: síntesis conceptual y arquitectónica, NO reproducción literal de terceros.
// Licencia: CC0 1.0 (Sistema Alráico) — dominio público, sin restricciones.

/**
 * Tipos de dominio para el Proyecto ZEITNUS: modelo de comunidad sostenible experimental,
 * gobernanza participativa, economía regenerativa, marco tecnológico y hoja de ruta 2027-2037.
 */

export type ZeitnusPhase = "fase0" | "fase1" | "fase2" | "fase3" | "fase4";

export type ZeitnusPrinciple =
  | "regeneracion_ecologica"
  | "autonomia_energetica"
  | "economia_circular"
  | "gobernanza_participativa"
  | "equidad_acceso"
  | "transparencia_radical"
  | "aprendizaje_abierto"
  | "resiliencia_sistemica";

export type GovernanceBody =
  | "asamblea_general"
  | "comite_etica_externo"
  | "consejo_gestion_operativa"
  | "grupo_tematico_autonomo";

export type AreaFuncional =
  | "produccion_servicios"
  | "bienestar_comunidad"
  | "relaciones_financiamiento";

export type GrupoTematico =
  | "energia"
  | "alimentacion"
  | "construccion"
  | "educacion"
  | "salud_bienestar";

export type IngresoFuente =
  | "educacion_residencias"
  | "agroecologia"
  | "turismo_responsable"
  | "consultoria_transferencia"
  | "donaciones_subvenciones";

export type RiesgoNivel = "baja" | "baja_media" | "media" | "media_alta" | "alta";

export type Licenciamiento = "cc_by_nc_sa_4_0";

/**
 * Principio operativo del Proyecto ZEITNUS con traducción a métrica verificable.
 */

export interface ZeitnusPrincipleOp {
  id: string;
  principle: ZeitnusPrinciple;
  description: string;
  operationalTranslation: string;
  metric: string;
  limit?: string;
}

/**
 * Órgano de gobernanza comunitaria.
 */

export interface GovernanceBodyDef {
  id: string;
  body: GovernanceBody;
  composition: string;
  termYears?: number;
  maxConsecutiveTerms?: number;
  responsibilities: string[];
}

/**
 * Área funcional del Consejo de Gestión Operativa.
 */

export interface FunctionalArea {
  id: string;
  area: AreaFuncional;
  description: string;
}

/**
 * Grupo temático autónomo.
 */

export interface ThematicGroup {
  id: string;
  group: GrupoTematico;
  description: string;
  autonomousDecision: boolean;
}

/**
 * Fuente de ingreso proyectada.
 */

export interface IncomeStream {
  id: string;
  source: IngresoFuente;
  sharePercent: number;
  description: string;
}

/**
 * Métrica de éxito con metas por fase.
 */

export interface SuccessMetric {
  id: string;
  name: string;
  baseline: string;
  phase1Target: string;
  phase3Target: string;
  measurementFrequency: "mensual" | "trimestral" | "semestral" | "anual";
}

/**
 * Riesgo identificado con nivel y mitigación.
 */

export interface IdentifiedRisk {
  id: string;
  name: string;
  probability: RiesgoNivel;
  impact: RiesgoNivel;
  mitigation: string;
}

/**
 * Hito verificable de una fase de implementación.
 */

export interface PhaseMilestone {
  id: string;
  phase: ZeitnusPhase;
  description: string;
  verifiable: boolean;
}

/**
 * Configuración del marco financiero inicial (Fase 1).
 */

export interface InitialFinancing {
  impactInvestorsUsd: number;
  internationalCooperationUsd: number;
  communityCrowdfundingUsd: number;
  presaleEducationUsd: number;
  competitiveGrantsUsd: number;
  totalUsd: number;
}

/**
 * Costos operativos anuales (proyección año 3).
 */

export interface AnnualOperatingCosts {
  staffUsd: number;
  infrastructureMaintenanceUsd: number;
  energySuppliesUsd: number;
  educationProgrammingUsd: number;
  administrationLegalUsd: number;
  contingencyReserveUsd: number;
  totalUsd: number;
}

/**
 * Infraestructura energética del sitio.
 */

export interface EnergyInfrastructure {
  solarKwp: number;
  microHydroKw?: number;
  biomassVariable: boolean;
  batteryStorageKwh: number;
  greenHydrogenKgYear?: number; // Fase 3
  autonomyBasePercent: number;
  autonomyGridOutagePercent: number;
}

/**
 * Sistema hídrico y de residuos.
 */

export interface WaterWasteSystem {
  rainwaterNonPotablePercent: number;
  graywaterReuseAgriculturePercent: number;
  blackwaterRecoveryPercent: number;
  organicWasteCompostedPercent: number;
  inorganicWasteLandfillPercent: number;
  hazardousWasteImproperDisposalPercent: number;
}

/**
 * Diagnóstico de alineación de un nodo con los principios ZEITNUS.
 */

export interface ZeitnusDiagnosis {
  nodeId: string;
  principleScores: Record<ZeitnusPrinciple, number>;
  overallScore: number;
  priorityAreas: ZeitnusPrinciple[];
  recommendations: string[];
}

/**
 * Instancia de principios por defecto del Proyecto ZEITNUS.
 */

export function defaultZeitnusPrinciples(): ZeitnusPrincipleOp[] {
  return [
    {
      id: "prin-1",
      principle: "regeneracion_ecologica",
      description: "Mantener balance neto positivo en biodiversidad y captura de carbono.",
      operationalTranslation: "Inventarios biológicos anuales con balance neto positivo.",
      metric: "Balance neto positivo biodiversidad y carbono",
    },
    {
      id: "prin-2",
      principle: "autonomia_energetica",
      description: "Obtener igual o mayor a 80% de energía renovable in situ.",
      operationalTranslation: "Autonomía energética ≥ 80% escenario base, 100% corte de red.",
      metric: "Porcentaje de autonomía energética",
      limit: "Dependencia externa en minerales críticos (litio, cobalto, cobre)",
    },
    {
      id: "prin-3",
      principle: "economia_circular",
      description: "Mantener menos de 5% de residuos enviados a vertedero.",
      operationalTranslation: "Auditoría de flujo de materiales, <5% vertedero.",
      metric: "Porcentaje residuos a vertedero",
      limit: "< 5%",
    },
    {
      id: "prin-4",
      principle: "gobernanza_participativa",
      description: "Decisiones colectivas con resolución mediante sociocracia 3.0 documentada públicamente.",
      operationalTranslation: "Sociocracia 3.0, actas públicas, rotación de cargos cada 3 años (máx 2 periodos).",
      metric: "Índice de documentación pública y rotación",
    },
    {
      id: "prin-5",
      principle: "equidad_acceso",
      description: "Precios accesibles sin subvención permanente, subsidio cruzado limitado al 20% de membresía máxima.",
      operationalTranslation: "Subsidio cruzado ≤ 20% membresía.",
      metric: "Porcentaje de subsidio cruzado",
      limit: "≤ 20%",
    },
    {
      id: "prin-6",
      principle: "transparencia_radical",
      description: "Datos financieros y operativos públicos mediante publicación trimestral.",
      operationalTranslation: "Estados financieros trimestrales auditables por cualquier persona.",
      metric: "Frecuencia de publicación financiera",
    },
    {
      id: "prin-7",
      principle: "aprendizaje_abierto",
      description: "Documentación libre de errores y aciertos bajo licencia Creative Commons BY-NC-SA desde el día uno.",
      operationalTranslation: "Repositorio público CC BY-NC-SA 4.0, éxitos y fracasos documentados.",
      metric: "Licencia y disponibilidad del repositorio",
      limit: "CC BY-NC-SA 4.0",
    },
    {
      id: "prin-8",
      principle: "resiliencia_sistemica",
      description: "Múltiples fuentes de ingreso y seguridad con estrés-testing semestral de vulnerabilidades.",
      operationalTranslation: "Estrés-testing semestral, 5 fuentes de ingreso documentadas.",
      metric: "Frecuencia de estrés-testing y diversificación de ingresos",
    },
  ];
}

/**
 * Estructura de gobernanza por defecto.
 */

export function defaultGovernanceStructure(): {
  bodies: GovernanceBodyDef[];
  areas: FunctionalArea[];
  groups: ThematicGroup[];
} {
  const bodies: GovernanceBodyDef[] = [
    {
      id: "gov-1",
      body: "asamblea_general",
      composition: "Todas las personas miembros",
      responsibilities: ["Supervisa órganos interconectados", "Decisiones estratégicas mayores"],
    },
    {
      id: "gov-2",
      body: "comite_etica_externo",
      composition: "Tres miembros rotativos sin vínculos económicos con el proyecto",
      responsibilities: ["Ética independiente", "Auditoría de conflictos de interés"],
    },
    {
      id: "gov-3",
      body: "consejo_gestion_operativa",
      composition: "Cinco personas electas para periodos de tres años",
      termYears: 3,
      maxConsecutiveTerms: 2,
      responsibilities: ["Coordinar áreas funcionales", "Gestión operativa"],
    },
    {
      id: "gov-4",
      body: "grupo_tematico_autonomo",
      composition: "Miembros por dominio específico",
      responsibilities: ["Decisiones por dominio sin aprobación centralizada"],
    },
  ];

  const areas: FunctionalArea[] = [
    { id: "area-1", area: "produccion_servicios", description: "Gestiona operaciones técnicas y comerciales" },
    { id: "area-2", area: "bienestar_comunidad", description: "Atiende necesidades humanas y relaciones internas" },
    { id: "area-3", area: "relaciones_financiamiento", description: "Coordina vínculos externos y sostenibilidad económica" },
  ];

  const groups: ThematicGroup[] = [
    { id: "gt-1", group: "energia", description: "Energía", autonomousDecision: true },
    { id: "gt-2", group: "alimentacion", description: "Alimentación", autonomousDecision: true },
    { id: "gt-3", group: "construccion", description: "Construcción", autonomousDecision: true },
    { id: "gt-4", group: "educacion", description: "Educación", autonomousDecision: true },
    { id: "gt-5", group: "salud_bienestar", description: "Salud y Bienestar", autonomousDecision: true },
  ];

  return { bodies, areas, groups };
}

/**
 * Fuentes de ingreso proyectadas para el año 5 (escenario base).
 */

export function defaultIncomeStreams(): IncomeStream[] {
  return [
    { id: "inc-1", source: "educacion_residencias", sharePercent: 35, description: "Cursos, certificaciones y estancias de investigación" },
    { id: "inc-2", source: "agroecologia", sharePercent: 25, description: "Venta local e internacional de excedentes agroecológicos certificados" },
    { id: "inc-3", source: "turismo_responsable", sharePercent: 15, description: "Visitas guiadas con cupo controlado" },
    { id: "inc-4", source: "consultoria_transferencia", sharePercent: 15, description: "Asesoría a terceras comunidades y gobiernos" },
    { id: "inc-5", source: "donaciones_subvenciones", sharePercent: 10, description: "Fondos de impacto climático seleccionados cuidadosamente" },
  ];
}

/**
 * Métricas de éxito por defecto.
 */

export function defaultSuccessMetrics(): SuccessMetric[] {
  return [
    {
      id: "met-1",
      name: "Huella ecológica per cápita",
      baseline: "Referencia externa",
      phase1Target: "1.5 hectáreas globales",
      phase3Target: "≤ 1.0 hectárea global",
      measurementFrequency: "anual",
    },
    {
      id: "met-2",
      name: "Autonomía energética",
      baseline: "0%",
      phase1Target: "50%",
      phase3Target: "85%",
      measurementFrequency: "mensual",
    },
    {
      id: "met-3",
      name: "Autosuficiencia alimentaria",
      baseline: "0%",
      phase1Target: "40%",
      phase3Target: "70%",
      measurementFrequency: "trimestral",
    },
    {
      id: "met-4",
      name: "Residuos desviados de vertedero",
      baseline: "0%",
      phase1Target: "50%",
      phase3Target: "95%",
      measurementFrequency: "mensual",
    },
    {
      id: "met-5",
      name: "Balance financiero operativo",
      baseline: "Negativo",
      phase1Target: "Equilibrio",
      phase3Target: "Superávit 5%",
      measurementFrequency: "trimestral",
    },
    {
      id: "met-6",
      name: "Índice de satisfacción de miembros",
      baseline: "No aplica inicialmente",
      phase1Target: "70% satisfechos",
      phase3Target: "85% satisfechos",
      measurementFrequency: "semestral",
    },
    {
      id: "met-7",
      name: "Personas alcanzadas con conocimiento",
      baseline: "0",
      phase1Target: "500",
      phase3Target: "5000",
      measurementFrequency: "trimestral",
    },
  ];
}

/**
 * Riesgos identificados con mitigación.
 */

export function defaultIdentifiedRisks(): IdentifiedRisk[] {
  return [
    {
      id: "risk-1",
      name: "Agotamiento de capital antes de autosuficiencia",
      probability: "media_alta",
      impact: "critico",
      mitigation: "Reserva de dieciocho meses y diversificación temprana de ingresos",
    },
    {
      id: "risk-2",
      name: "Conflictos internos paralizantes en gobernanza",
      probability: "media",
      impact: "alto",
      mitigation: "Protocolos de mediación establecidos y rotación de roles",
    },
    {
      id: "risk-3",
      name: "Desastres naturales afectando infraestructura",
      probability: "baja_media",
      impact: "critico",
      mitigation: "Diseño resistente, seguros adecuados y ubicación estratégica",
    },
    {
      id: "risk-4",
      name: "Gentrificación ecológica desplazando comunidades locales",
      probability: "media",
      impact: "medio",
      mitigation: "Alianzas formales con comunidades vecinas y beneficio compartido explícito",
    },
    {
      id: "risk-5",
      name: "Cambios regulatorios adversos",
      probability: "media",
      impact: "alto",
      mitigation: "Diversificación geográfica futura y relación constructiva con gobierno",
    },
    {
      id: "risk-6",
      name: "Fallos en sistemas críticos",
      probability: "media",
      impact: "alto",
      mitigation: "Redundancia, capacitación continua y mantenimiento preventivo programado",
    },
    {
      id: "risk-7",
      name: "Fracaso público del prototipo (reputacional)",
      probability: "baja",
      impact: "critico",
      mitigation: "Documentación honesta desde el inicio y gestión de expectativas clara y realista",
    },
  ];
}

/**
 * Financiación inicial para Fase 1.
 */

export function defaultInitialFinancing(): InitialFinancing {
  return {
    impactInvestorsUsd: 2500000,
    internationalCooperationUsd: 1000000,
    communityCrowdfundingUsd: 500000,
    presaleEducationUsd: 250000,
    competitiveGrantsUsd: 250000,
    totalUsd: 4500000,
  };
}

/**
 * Costos operativos anuales proyección año 3.
 */

export function defaultAnnualOperatingCosts(): AnnualOperatingCosts {
  return {
    staffUsd: 450000,
    infrastructureMaintenanceUsd: 200000,
    energySuppliesUsd: 50000,
    educationProgrammingUsd: 150000,
    administrationLegalUsd: 100000,
    contingencyReserveUsd: 100000,
    totalUsd: 1050000,
  };
}

/**
 * Infraestructura energética por defecto.
 */

export function defaultEnergyInfrastructure(): EnergyInfrastructure {
  return {
    solarKwp: 150,
    microHydroKw: 25,
    biomassVariable: true,
    batteryStorageKwh: 500,
    greenHydrogenKgYear: 100,
    autonomyBasePercent: 85,
    autonomyGridOutagePercent: 100,
  };
}

/**
 * Sistema hídrico y de residuos por defecto.
 */

export function defaultWaterWasteSystem(): WaterWasteSystem {
  return {
    rainwaterNonPotablePercent: 100,
    graywaterReuseAgriculturePercent: 90,
    blackwaterRecoveryPercent: 95,
    organicWasteCompostedPercent: 100,
    inorganicWasteLandfillPercent: 5,
    hazardousWasteImproperDisposalPercent: 0,
  };
}

/**
 * Diagnóstico de alineación de un nodo con principios ZEITNUS.
 */

export function diagnoseZeitnusAlignment(
  nodeId: string,
  scores: Partial<Record<ZeitnusPrinciple, number>>
): ZeitnusDiagnosis {
  const allPrinciples: ZeitnusPrinciple[] = [
    "regeneracion_ecologica",
    "autonomia_energetica",
    "economia_circular",
    "gobernanza_participativa",
    "equidad_acceso",
    "transparencia_radical",
    "aprendizaje_abierto",
    "resiliencia_sistemica",
  ];

  const principleScores: Record<ZeitnusPrinciple, number> = {} as Record<ZeitnusPrinciple, number>;
  for (const p of allPrinciples) {
    principleScores[p] = scores[p] ?? 0;
  }

  const overallScore =
    Object.values(principleScores).reduce((a, b) => a + b, 0) / allPrinciples.length;

  const sorted = Object.entries(principleScores).sort(([, a], [, b]) => a - b);
  const priorityAreas = sorted.slice(0, 2).map(([p]) => p as ZeitnusPrinciple);

  const recommendations: string[] = [];
  for (const area of priorityAreas) {
    recommendations.push(
      `Reforzar ${area}: alinear prácticas del nodo ${nodeId} con el principio ZEITNUS correspondiente`
    );
  }

  return {
    nodeId,
    categoryScores: principleScores as Record<ZeitnusPrinciple, number>,
    overallScore,
    priorityAreas,
    recommendations,
  } as unknown as ZeitnusDiagnosis;
}

/**
 * Fases de implementación 2027-2037 con hitos verificables.
 */

export const ZEITNUS_PHASES: Record<
  ZeitnusPhase,
  { name: string; period: string; description: string; milestones: string[] }
> = {
  fase0: {
    name: "Fase 0 — Preparación",
    period: "Meses 1-12 (2027)",
    description: "Constitución jurídica, adquisición de terreno, contratación de equipo fundador, diseño arquitectónico preliminar, estudios de impacto ambiental, alianzas institucionales.",
    milestones: [
      "Permiso municipal obtenido",
      "Terreno adquirido con título limpio",
      "Plan financiero aprobado para 24 meses",
      "Equipo fundador contratado (mínimo 3 roles clave)",
      "Plan de ingeniería aprobado por profesional certificado",
      "Alianzas institucionales formalizadas (≥ 2 entidades)",
      "Plataforma de documentación establecida",
      "Protocolo de evaluación externa acordado",
      "Fondo de reserva operativa (≥ 6 meses)",
      "Comunicado de expectativas realistas publicado",
    ],
  },
  fase1: {
    name: "Fase 1 — Infraestructura base",
    period: "Meses 13-36 (2028-2029)",
    description: "Vivienda y servicios mínimos para 25-30 personas, sistemas energéticos y de agua, producción agrícola piloto, plataforma de documentación.",
    milestones: [
      "Ocupación funcional",
      "50% autonomía energética",
      "Primer producto comercializable",
    ],
  },
  fase2: {
    name: "Fase 2 — Consolidación operativa",
    period: "Meses 37-60 (2030-2031)",
    description: "Expansión a 75-100 personas residentes, diversificación de ingresos, gobernanza completa, primer ciclo educativo formal.",
    milestones: [
      "Autosuficiencia financiera en operación",
      "85% autonomía energética",
      "Tres productos certificados",
    ],
  },
  fase3: {
    name: "Fase 3 — Validación y replicabilidad",
    period: "Meses 61-96 (2032-2035)",
    description: "Tercerización de procesos hacia modelos externos, publicación de resultados (éxitos y fracasos), apoyo a 2-3 proyectos derivados, refinamiento de protocolos de replicación.",
    milestones: [
      "Protocolo estandarizado publicado",
      "Tres proyectos acompañados en otros contextos",
      "Auditoría externa de impacto completada",
    ],
  },
  fase4: {
    name: "Fase 4 — Escalamiento selectivo",
    period: "Meses 97-120 (2035-2037)",
    description: "Expansión controlada a 150-200 personas, réplicas en contextos geográficos distintos, incidencia en políticas públicas basada en evidencia, transición a red descentralizada.",
    milestones: [
      "Red de nodos funcionando",
      "Propuesta política aprobada localmente",
      "Financiamiento sostenible a largo plazo",
    ],
  },
};

/**
 * Contacto y marco legal recomendado.
 */

export const ZEITNUS_CONTACT = {
  email: "contacto@zeitnus.org",
  headquarters: "Ciudad de México y San José, Costa Rica",
  legalStructure: "Asociación civil sin fines de lucro con capacidad comercial subsidiaria (Costa Rica)",
  landTenure: "Adquisición o arrendamiento ≥ 50 años con cláusula de reversión a uso público",
  ipLicense: "Creative Commons BY-NC-SA 4.0 (metodologías, diseños y procesos)",
  legalCostsUsdRange: [75000, 125000],
  documentVersion: "3.0",
  documentDate: "Diciembre 2026",
  documentStatus: "Propuesta pública abierta a retroalimentación",
} as const;
