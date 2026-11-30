// src/core/lib/regen-tribe-destroysaas-cell-model.ts
// Asimilación: destroysaas.ai — Collective Software (CS) model + Cell model + LCA/DAO
// Fuente: https://github.com/ahoward/destroysaas (README.md, docs/philosophy.md, docs/business-model.md, docs/product-vision.md)
// Método: síntesis conceptual y arquitectónica, no reproducción literal de código fuente.
// Respetando derechos de autor y licencias: el código fuente del repo está bajo COSM/AGPL/MIT —
// solo lógica pura reimplementada en TypeScript puro, cero dependencias npm nuevas.
// Licencia: CC0 1.0 (Sistema Alráico) — dominio público, sin restricciones.

/**
 * Modelo de Célula (Cell Model) de destroysaas.ai, adaptado al ecosistema ALRAC/Zeitnus.
 * Una célula es una micro-saas cooperativa formada por pymes que financian, poseen y
 * mantienen software compartido bajo una LCA (Limited Cooperative Association) y un DAO.
 */

export type CellLifecyclePhase =
  | "idea"
  | "pledging"
  | "triggered"
  | "building"
  | "operating"
  | "dissolved";

export type CellMemberClass = "class_a" | "class_b";

export type GovernancePhase = "genesis" | "maintenance";

export type CellRole = "founder" | "member" | "developer_coop" | "governance";

export type LicenseType = "agpl" | "mit";

export type TreasuryState = "escrow" | "active" | "severed";

/**
 * Miembro de una célula (patron-owner).
 */

export interface CellMember {
  id: string;
  businessId: string;
  businessName: string;
  memberClass: CellMemberClass;
  shares: number;
  monthlyFee: number;
  joinedAt: number;
  active: boolean;
  recruitedBy?: string; // founder que reclutó a este miembro (bounty de reclutamiento)
}

/**
 * Compromiso mensual (pledge) de una pyme a un concepto de software.
 */

export interface Pledge {
  id: string;
  conceptId: string;
  businessId: string;
  monthlyAmount: number; // $50–200/mes sugerido
  state: TreasuryState;
  pledgedAt: number;
  convertedToMemberAt?: number;
  refundedAt?: number;
}

/**
 * Concepto de software propuesto en el Board.
 */

export interface SoftwareConcept {
  id: string;
  proposerBusinessId: string;
  proposerBusinessName: string;
  title: string;
  description: string;
  problemStatement: string;
  targetUsers: string[];
  monthlyFeeTarget: number; // cuota mensual objetivo por miembro
  minSponsors: number; // umbral para activar la célula
  committedMonthlyDollars: number; // suma de pledges activos
  sponsorCount: number;
  state: CellLifecyclePhase;
  createdAt: number;
  triggeredAt?: number;
  lcaId?: string;
  daoId?: string;
}

/**
 * Célula activa (micro-saas cooperativa).
 */

export interface Cell {
  id: string;
  conceptId: string;
  lcaId: string; // Limited Cooperative Association (wrapper legal)
  daoId: string; // gobernanza operativa y votación
  treasuryId: string; // opencollective o similar
  founder: CellMember;
  members: CellMember[];
  developerCoopId?: string; // coop de desarrollo certificada (contratista, no dueña)
  slaMetrics: SlaMetrics;
  license: LicenseType;
  ipOwner: "lca"; // siempre la LCA, ni devs, ni plataforma, ni VC
  phase: GovernancePhase;
  lifecycle: CellLifecyclePhase;
  formedAt: number;
  dissolvedAt?: number;
  monthlyTreasury: number; // suma de cuotas de miembros
}

/**
 * Métricas de SLA del desarrollador cooperativo.
 */

export interface SlaMetrics {
  uptimePercent: number;
  bugResolutionHours: number;
  lastReviewedAt: number;
  compliant: boolean;
}

/**
 * Configuración de equity del inventor (fórmula Wyoming LCA).
 */

export interface InventorEquityConfig {
  foundingGrantClassA: number; // 200,000 acciones clase A en formación
  coSponsorClassB: number; // 10,000 acciones clase B por miembro
  recruitmentBonusClassA: number; // +2,000 clase A por recluta (máx 10)
  maxRecruitmentBonuses: number; // 10
  genesisMonths: number; // 18 meses de votación ponderada por acciones
}

/**
 * Flujo de ingresos de destroysaas.ai (marketplace layer).
 */

export interface RevenueStream {
  id: string;
  name: string;
  phase: 1 | 2 | 3;
  description: string;
}

/**
 * Diagnóstico de célula.
 */

export interface CellDiagnosis {
  cellId: string;
  healthScore: number; // 0-1
  treasuryRunwayMonths: number;
  slaCompliant: boolean;
  governancePhase: GovernancePhase;
  memberRetentionRisk: "low" | "medium" | "high";
  recommendations: string[];
}

/**
 * Configuración por defecto de equity del inventor (Wyoming LCA).
 */

export function defaultInventorEquityConfig(): InventorEquityConfig {
  return {
    foundingGrantClassA: 200000,
    coSponsorClassB: 10000,
    recruitmentBonusClassA: 2000,
    maxRecruitmentBonuses: 10,
    genesisMonths: 18,
  };
}

/**
 * Crea un concepto de software en el Board.
 */

export function createSoftwareConcept(
  id: string,
  proposerBusinessId: string,
  proposerBusinessName: string,
  title: string,
  description: string,
  problemStatement: string,
  targetUsers: string[],
  monthlyFeeTarget: number,
  minSponsors: number
): SoftwareConcept {
  return {
    id,
    proposerBusinessId,
    proposerBusinessName,
    title,
    description,
    problemStatement,
    targetUsers,
    monthlyFeeTarget,
    minSponsors,
    committedMonthlyDollars: 0,
    sponsorCount: 0,
    state: "idea",
    createdAt: Date.now(),
  };
}

/**
 * Registra un pledge mensual a un concepto.
 */

export function recordPledge(
  concept: SoftwareConcept,
  pledgeId: string,
  businessId: string,
  monthlyAmount: number
): { concept: SoftwareConcept; pledge: Pledge } {
  const pledge: Pledge = {
    id: pledgeId,
    conceptId: concept.id,
    businessId,
    monthlyAmount,
    state: "escrow",
    pledgedAt: Date.now(),
  };

  const updated: SoftwareConcept = {
    ...concept,
    committedMonthlyDollars: concept.committedMonthlyDollars + monthlyAmount,
    sponsorCount: concept.sponsorCount + 1,
    state:
      concept.committedMonthlyDollars + monthlyAmount >=
      concept.monthlyFeeTarget * concept.minSponsors
        ? "triggered"
        : "pledging",
  };

  return { concept: updated, pledge };
}

/**
 * Verifica si una célula ha alcanzado el umbral de activación (trigger).
 */

export function isCellTriggered(concept: SoftwareConcept): boolean {
  return (
    concept.state === "triggered" ||
    concept.committedMonthlyDollars >=
      concept.monthlyFeeTarget * concept.minSponsors
  );
}

/**
 * Crea una célula tras activación del concepto.
 */

export function createCell(
  id: string,
  conceptId: string,
  lcaId: string,
  daoId: string,
  treasuryId: string,
  founder: CellMember,
  license: LicenseType = "agpl"
): Cell {
  return {
    id,
    conceptId,
    lcaId,
    daoId,
    treasuryId,
    founder,
    members: [founder],
    slaMetrics: {
      uptimePercent: 100,
      bugResolutionHours: 24,
      lastReviewedAt: Date.now(),
      compliant: true,
    },
    license,
    ipOwner: "lca",
    phase: "genesis",
    lifecycle: "building",
    formedAt: Date.now(),
    monthlyTreasury: founder.monthlyFee,
  };
}

/**
 * Añade un miembro a la célula (acciones clase B).
 */

export function addCellMember(
  cell: Cell,
  member: CellMember,
  equityConfig: InventorEquityConfig
): Cell {
  const updatedMembers = [...cell.members, member];
  const monthlyTreasury = updatedMembers.reduce(
    (sum, m) => sum + m.monthlyFee,
    0
  );
  const phase: GovernancePhase =
    cell.phase === "genesis" &&
    Date.now() - cell.formedAt > equityConfig.genesisMonths * 30 * 24 * 60 * 60 * 1000
      ? "maintenance"
      : cell.phase;

  return {
    ...cell,
    members: updatedMembers,
    monthlyTreasury,
    phase,
    lifecycle: "operating",
  };
}

/**
 * Calcula equity del inventor (fórmula Wyoming LCA).
 */

export function calculateInventorEquity(
  config: InventorEquityConfig,
  directRecruits: number
): { classA: number; classB: number; totalShares: number } {
  const recruitmentBonuses = Math.min(
    directRecruits,
    config.maxRecruitmentBonuses
  ) * config.recruitmentBonusClassA;
  const classA = config.foundingGrantClassA + recruitmentBonuses;
  // class B se calcula por cada co-patrocinador (se pasa desde fuera)
  return { classA, classB: 0, totalShares: classA };
}

/**
 * Diagnóstico de salud de una célula.
 */

export function diagnoseCell(cell: Cell): CellDiagnosis {
  const recommendations: string[] = [];
  let healthScore = 1;

  if (!cell.developerCoopId) {
    healthScore -= 0.3;
    recommendations.push("Seleccionar una coop de desarrollo certificada para el build");
  }
  if (!cell.slaMetrics.compliant) {
    healthScore -= 0.2;
    recommendations.push("Revisar cumplimiento de SLA (uptime y resolución de bugs)");
  }
  if (cell.members.length < 3) {
    healthScore -= 0.2;
    recommendations.push("Captar más miembros patrocinadores para diversificar el tesoro");
  }
  if (cell.monthlyTreasury < 500) {
    healthScore -= 0.1;
    recommendations.push("Incrementar cuotas mensuales para cubrir costos de mantenimiento");
  }
  if (cell.lifecycle === "dissolved") {
    healthScore = 0;
    recommendations.push("La célula está disuelta; el tesoro debe reasignarse a una nueva celda");
  }

  const treasuryRunwayMonths =
    cell.monthlyTreasury > 0 ? Math.floor(12 / (cell.monthlyTreasury / 1000)) : 0;

  const memberRetentionRisk: "low" | "medium" | "high" =
    cell.members.length >= 8 ? "low" : cell.members.length >= 4 ? "medium" : "high";

  return {
    cellId: cell.id,
    healthScore: Math.max(healthScore, 0),
    treasuryRunwayMonths,
    slaCompliant: cell.slaMetrics.compliant,
    governancePhase: cell.phase,
    memberRetentionRisk,
    recommendations,
  };
}

/**
 * Flujo de ingresos de destroysaas.ai (marketplace layer).
 */

export const DESTROYSAAS_REVENUE_STREAMS: RevenueStream[] = [
  {
    id: "rev-1",
    name: "Cell formation fee",
    phase: 1,
    description:
      "Fee único por incorporación LCA, setup DAO y onboarding OpenCollective (coop-in-a-box)",
  },
  {
    id: "rev-2",
    name: "Premium listing",
    phase: 1,
    description: "Pymes pagan para impulsar visibilidad de su idea en el board",
  },
  {
    id: "rev-3",
    name: "Platform take-rate",
    phase: 2,
    description: "5–10% del tesoro mensual de cada célula",
  },
  {
    id: "rev-4",
    name: "Cell certification",
    phase: 2,
    description: "Vetado y credencialización de coops de desarrollo",
  },
  {
    id: "rev-5",
    name: "Inter-cell routing",
    phase: 3,
    description:
      "Micro-transacciones en llamadas API entre células y liquidez de datos",
  },
];

/**
 * Ciclo de vida de una célula (secuencia de estados).
 */

export const CELL_LIFECYCLE: Record<
  CellLifecyclePhase,
  { name: string; description: string }
> = {
  idea: {
    name: "Idea",
    description: "Una pyme propone un concepto de software que necesita",
  },
  pledging: {
    name: "Pledging",
    description: "Otras pymes con el mismo problema comprometen dinero mensual",
  },
  triggered: {
    name: "Triggered",
    description: "Umbral alcanzado; se forma la LCA, se inicia el DAO, se activa el tesoro",
  },
  building: {
    name: "Building",
    description: "Coop de desarrollo certificada construye y mantiene bajo SLA",
  },
  operating: {
    name: "Operating",
    description: "La célula opera indefinidamente, autogobernada",
  },
  dissolved: {
    name: "Dissolved",
    description:
      "La LCA vota, despide a la coop y reasigna el tesoro a una nueva célula; el software sobrevive",
  },
};
