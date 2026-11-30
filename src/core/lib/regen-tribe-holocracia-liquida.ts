// src/core/lib/regen-tribe-holocracia-liquida.ts
// Asimilación: La Organización Holocrática Líquida (Escorihuela "Ulises", 2016)
// + La Organización Holocrática Líquida y Sistémica orientada a EBR (EBR Hub / Dario Norberto Ruiz, 2026)
// Fuentes: docx + pdf en Downloads/documentos HSCSG/
// Método: síntesis conceptual, no reproducción literal de terceros. Respeto a derechos de autor y licencias.
// Licencia: CC0 1.0 (Sistema Alráico) — dominio público, sin restricciones.

/**
 * Tipos de dominio para la Holocracia Líquida orientada a la Economía Basada en Recursos (EBR).
 * Incluye holones líquidos, círculos, roles líquidos, dobles enlaces líquidos,
 * consentimiento dinámico, veto físico (límites biofísicos), federación de agentes IA,
 * y funciones metabólicas EBR.
 */

export type CircleType = "structural" | "project" | "spontaneous";

export type CircleLifecycle =
  | "nascent"
  | "active"
  | "maturing"
  | "dissolving"
  | "dissolved";

export type DecisionPhase = "clarify" | "decide" | "document" | "review";

export type ConsentState =
  | "proposed"
  | "clarifying"
  | "consented"
  | "objected"
  | "expired"
  | "reaffirmed";

export type EconomicModel = "monetarism" | "ebr" | "postmonetary";

export type GovernanceModel =
  | "holacracy"
  | "sociocracy3"
  | "dao"
  | "dho";

export type MetabolicFunction =
  | "needs_detection"
  | "design"
  | "production"
  | "distribution"
  | "monitoring"
  | "feedback";

export type RoleStatus = "active" | "rotating" | "archived";

/**
 * Holón líquido: unidad autónoma que es a la vez todo y parte de un todo mayor.
 */

export interface LiquidHolon {
  id: string;
  name: string;
  purpose: string;
  domain: string;
  circleType: CircleType;
  lifecycle: CircleLifecycle;
  members: string[];
  roles: LiquidRole[];
  links: LiquidLink[];
  decisions: LiquidDecision[];
  metabolicFunction?: MetabolicFunction;
  createdAt: number;
  reviewAt: number;
  dissolvedAt?: number;
  parentHolonId?: string;
  childHolonIds: string[];
}

/**
 * Rol líquido: función con propósito, dominio y vigencia definidos, ocupable por cualquier miembro.
 */

export interface LiquidRole {
  id: string;
  name: string;
  purpose: string;
  domain: string;
  status: RoleStatus;
  holderId?: string;
  successors: string[];
  deliverables: string[];
  reviewAt: number;
  archivedAt?: number;
  holonId: string;
}

/**
 * Doble enlace líquido: conexión bidireccional entre holones de diferente nivel.
 */

export interface LiquidLink {
  id: string;
  fromHolonId: string;
  toHolonId: string;
  type: "operational_leader" | "representative" | "multi_link" | "digital_link";
  rotationPeriodDays: number;
  lastRotationAt: number;
  active: boolean;
}

/**
 * Decisión con consentimiento dinámico.
 */

export interface LiquidDecision {
  id: string;
  holonId: string;
  proposal: string;
  phase: DecisionPhase;
  state: ConsentState;
  proposedBy: string;
  proposedAt: number;
  reviewedAt?: number;
  expiresAt: number;
  objections: LiquidObjection[];
  reaffirmedBy?: string[];
  dataBacked: boolean; // EBR: decisión apoyada en datos empíricos
}

/**
 * Objeción razonada en proceso de consentimiento.
 */

export interface LiquidObjection {
  id: string;
  decisionId: string;
  raisedBy: string;
  raisedAt: number;
  reason: string;
  isReasoned: boolean; // ¿demuestra riesgo para el sistema o sus partes?
  resolved: boolean;
  resolvedAt?: number;
}

/**
 * Configuración de gobernanza líquida.
 */

export interface LiquidGovernanceConfig {
  economicModel: EconomicModel;
  governanceModel: GovernanceModel;
  consentDynamic: boolean;
  vetoPhysical: boolean; // EBR: límites biofísicos tienen veto
  openSourceIA: boolean;
  radicalTransparency: boolean;
  roleRotation: boolean;
  dignifiedExit: boolean;
}

/**
 * Agente de IA federado por holón (holón cognitivo líquido).
 */

export interface IAAgent {
  id: string;
  holonId: string;
  name: string;
  specialization: string;
  dataSources: string[];
  modelVersion: string;
  weightsPublished: boolean;
  createdAt: number;
  reviewedAt: number;
  dissolvedAt?: number;
  autonomyLevel: "local" | "coordinated" | "federated";
}

/**
 * Resultado de diagnóstico de holón líquido.
 */

export interface HolonDiagnosis {
  holonId: string;
  autonomyScore: number;
  integrationScore: number;
  liquidityScore: number;
  metabolicEfficiency?: number;
  priorityAreas: string[];
  recommendations: string[];
}

/**
 * Configuración por defecto para gobernanza líquida orientada a EBR.
 */

export function defaultLiquidGovernanceConfig(): LiquidGovernanceConfig {
  return {
    economicModel: "ebr",
    governanceModel: "sociocracy3",
    consentDynamic: true,
    vetoPhysical: true,
    openSourceIA: true,
    radicalTransparency: true,
    roleRotation: true,
    dignifiedExit: true,
  };
}

/**
 * Crea un holón líquido con ciclo de vida explícito.
 */

export function createLiquidHolon(
  id: string,
  name: string,
  purpose: string,
  domain: string,
  circleType: CircleType,
  metabolicFunction?: MetabolicFunction,
  parentHolonId?: string
): LiquidHolon {
  const now = Date.now();
  return {
    id,
    name,
    purpose,
    domain,
    circleType,
    lifecycle: "nascent",
    members: [],
    roles: [],
    links: [],
    decisions: [],
    metabolicFunction,
    createdAt: now,
    reviewAt: now + 90 * 24 * 60 * 60 * 1000, // revisión a los 90 días
    childHolonIds: [],
    parentHolonId,
  };
}

/**
 * Crea un rol líquido.
 */

export function createLiquidRole(
  id: string,
  name: string,
  purpose: string,
  domain: string,
  holonId: string,
  deliverables: string[] = [],
  reviewDays: number = 90
): LiquidRole {
  const now = Date.now();
  return {
    id,
    name,
    purpose,
    domain,
    status: "active",
    successors: [],
    deliverables,
    reviewAt: now + reviewDays * 24 * 60 * 60 * 1000,
    holonId,
  };
}

/**
 * Propone una decisión con consentimiento dinámico.
 */

export function proposeDecision(
  id: string,
  holonId: string,
  proposal: string,
  proposedBy: string,
  reviewDays: number = 30,
  dataBacked: boolean = false
): LiquidDecision {
  const now = Date.now();
  return {
    id,
    holonId,
    proposal,
    phase: "clarify",
    state: "proposed",
    proposedBy,
    proposedAt: now,
    expiresAt: now + reviewDays * 24 * 60 * 60 * 1000,
    objections: [],
    reaffirmedBy: [],
    dataBacked,
  };
}

/**
 * Registra una objeción razonada.
 */

export function raiseObjection(
  decision: LiquidDecision,
  objectionId: string,
  raisedBy: string,
  reason: string,
  isReasoned: boolean
): LiquidDecision {
  const objection: LiquidObjection = {
    id: objectionId,
    decisionId: decision.id,
    raisedBy,
    raisedAt: Date.now(),
    reason,
    isReasoned,
    resolved: false,
  };
  return {
    ...decision,
    state: "objected",
    objections: [...decision.objections, objection],
  };
}

/**
 * Evalúa si una decisión tiene consentimiento (cero objeciones razonadas no resueltas).
 */

export function hasConsent(decision: LiquidDecision): boolean {
  const unresolvedReasonedObjections = decision.objections.filter(
    (o) => o.isReasoned && !o.resolved
  );
  return unresolvedReasonedObjections.length === 0 && decision.state !== "expired";
}

/**
 * Verifica si una decisión ha expirado (consentimiento dinámico: fecha de caducidad).
 */

export function isDecisionExpired(decision: LiquidDecision, now: number = Date.now()): boolean {
  return now > decision.expiresAt && decision.state !== "reaffirmed";
}

/**
 * Reafirma una decisión antes de que expire (consentimiento-estado continuo).
 */

export function reaffirmDecision(
  decision: LiquidDecision,
  reaffirmedBy: string,
  newReviewDays: number = 30
): LiquidDecision {
  const now = Date.now();
  return {
    ...decision,
    state: "reaffirmed",
    reaffirmedBy: [...decision.reaffirmedBy, reaffirmedBy],
    reviewedAt: now,
    expiresAt: now + newReviewDays * 24 * 60 * 60 * 1000,
  };
}

/**
 * Crea un agente de IA federado para un holón (holón cognitivo líquido).
 */

export function createIAAgent(
  id: string,
  holonId: string,
  name: string,
  specialization: string,
  dataSources: string[],
  modelVersion: string,
  autonomyLevel: IAAgent["autonomyLevel"] = "local"
): IAAgent {
  const now = Date.now();
  return {
    id,
    holonId,
    name,
    specialization,
    dataSources,
    modelVersion,
    weightsPublished: true,
    createdAt: now,
    reviewedAt: now,
    autonomyLevel,
  };
}

/**
 * Veto físico: una propuesta viola límites biofísicos/termodinámicos (EBR).
 */

export function physicalVeto(
  decision: LiquidDecision,
  ecologicalImpact: number,
  thermodynamicLimit: number
): { vetoed: boolean; reason?: string } {
  if (ecologicalImpact > thermodynamicLimit) {
    return {
      vetoed: true,
      reason: `La propuesta excede el límite termodinámico/ecológico (${ecologicalImpact} > ${thermodynamicLimit}). La realidad biofísica tiene veto.`,
    };
  }
  return { vetoed: false };
}

/**
 * Diagnóstico de holón líquido.
 */

export function diagnoseHolon(holon: LiquidHolon): HolonDiagnosis {
  const autonomyScore =
    holon.childHolonIds.length > 0
      ? Math.min(holon.childHolonIds.length / 5, 1)
      : 0.5;

  const integrationScore =
    holon.links.length > 0 ? Math.min(holon.links.length / 3, 1) : 0.3;

  const liquidityScore =
    holon.lifecycle === "active" || holon.lifecycle === "maturing" ? 0.8 : 0.5;

  const priorityAreas: string[] = [];
  const recommendations: string[] = [];

  if (autonomyScore < 0.5) {
    priorityAreas.push("Autonomía del holón");
    recommendations.push("Fortalecer el dominio y la toma de decisiones interna del holón");
  }
  if (integrationScore < 0.5) {
    priorityAreas.push("Integración con holones superiores");
    recommendations.push("Reforzar dobles enlaces (líder operativo + representante)");
  }
  if (holon.lifecycle === "dissolving" || holon.lifecycle === "dissolved") {
    priorityAreas.push("Ciclo de vida del holón");
    recommendations.push("Gestionar disolución sin estigma y archivar memoria institucional");
  }

  return {
    holonId: holon.id,
    autonomyScore,
    integrationScore,
    liquidityScore,
    metabolicEfficiency: holon.metabolicFunction
      ? Math.min((autonomyScore + integrationScore + liquidityScore) / 3, 1)
      : undefined,
    priorityAreas,
    recommendations,
  };
}

/**
 * Transición de cargos permanentes a roles líquidos.
 */

export function cargoToLiquidRole(
  cargoName: string,
  cargoDomain: string,
  holonId: string
): LiquidRole {
  return createLiquidRole(
    `role-${Date.now()}`,
    cargoName,
    `Rol líquido derivado del cargo: ${cargoName}`,
    cargoDomain,
    holonId,
    [],
    90
  );
}

/**
 * Caminos de funciones metabólicas EBR (holones metabólicos).
 */

export const METABOLIC_FUNCTIONS: Record<
  MetabolicFunction,
  { name: string; description: string }
> = {
  needs_detection: {
    name: "Detección de necesidades",
    description: "Identifica carencias humanas y ecológicas en un territorio.",
  },
  design: {
    name: "Diseño",
    description: "Propone soluciones técnicas y sociales basadas en el método científico.",
  },
  production: {
    name: "Producción",
    description: "Transforma recursos en bienes y servicios dentro de límites ecológicos.",
  },
  distribution: {
    name: "Distribución",
    description: "Asegura que bienes y servicios lleguen a quienes los necesitan.",
  },
  monitoring: {
    name: "Monitorización",
    description: "Mide el impacto real sobre recursos, personas y ecosistemas.",
  },
  feedback: {
    name: "Retroalimentación",
    description: "Procesa datos de monitorización para ajuste continuo del sistema.",
  },
};

export const CIRCLE_TYPES: Record<
  CircleType,
  { name: string; description: string; dissolutionRule: string }
> = {
  structural: {
    name: "Círculo estructural",
    description: "Funciones metabólicas permanentes (cuidado humano, logística, investigación).",
    dissolutionRule: "Requiere consentimiento del círculo general para disolverse.",
  },
  project: {
    name: "Círculo de proyecto",
    description: "Mandato explícito, presupuesto en recursos, plazo y criterios de finalización.",
    dissolutionRule: "Se auto-disuelve al cumplir su propósito o se transforma en estructural.",
  },
  spontaneous: {
    name: "Círculo espontáneo / ad hoc",
    description: "Cualquier miembro lo convoca ante una necesidad detectada.",
    dissolutionRule: "Si en dos ciclos de revisión demuestra valor, se formaliza como proyecto.",
  },
};
