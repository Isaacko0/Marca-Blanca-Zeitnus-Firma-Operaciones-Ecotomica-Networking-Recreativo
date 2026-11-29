// src/core/lib/regen-tribe-percon-flow-potentialism.ts
// Asimilación: Regenerative Neighborhood Framework + PerCon Flow / Potentialism + Comunidades Autosuficientes
// Fuentes: Regenerative Neighborhood Framework Report (RNF); Need to build self-sufficient Christian Communities (Thomas Poetter);
//          PerCon Flow / Capitalism 6.0 / Potentialism (Thomas Poetter, 3 PDFs).
// Método: síntesis conceptual, no reproducción literal de terceros. Respeto a derechos de autor y licencias.
// Licencia: CC0 1.0 (Sistema Alráico) — dominio público, sin restricciones.

/**
 * Tipos de dominio para el marco de vecindarios regenerativos (RNF) y el modelo
 * socioeconómico PerCon Flow (Potentialism / Capitalism 6.0).
 */

export type NeighborhoodCategory =
  | "Ecology"
  | "Hardware"
  | "HumanSystems"
  | "Software"
  | "Economy";

export interface EcologySubcategory {
  id: string;
  name: string;
  subcategories: string[];
  description: string;
}

export interface NeighborhoodNode {
  id: string;
  name: string;
  category: NeighborhoodCategory;
  location?: string;
  active: boolean;
  layers: string[];
  metrics: Record<string, number>;
}

export type RtrnTier = "survival" | "basic" | "comfort" | "abundance" | "sovereign";

export interface RtrnProfile {
  tier: RtrnTier;
  minIncome: number;
  maxIncome: number;
  description: string;
}

export interface NBVResult {
  entityId: string;
  netBenefitValue: number;
  ecologicalScore: number;
  socialScore: number;
  temporalScore: number;
  relationalScore: number;
  timestamp: number;
}

/**
 * Modelo socioeconómico PerCon Flow / Potentialism (Capitalism 6.0).
 */

export type EconomicModel = "capitalism5" | "potentialism6" | "postmonetary";

export interface PotentialismConfig {
  ubiAmount: number;
  interestRate: number; // 0 en Potentialism
  speculationAllowed: boolean; // false en Potentialism
  aiManaged: boolean;
  currency: string;
  rewardFunction: string;
}

export interface CommunityCell {
  id: string;
  name: string;
  type: "neighborhood" | "village" | "tribe" | "daos";
  population: number;
  economicModel: EconomicModel;
  selfSufficiencyRatio: number; // 0-1
  governance: "holacracy" | "sociocracy" | "dao" | "dho";
}

/**
 * Resultado de diagnóstico de vecindario regenerativo.
 */

export interface NeighborhoodDiagnosis {
  nodeId: string;
  categoryScores: Record<NeighborhoodCategory, number>;
  overallScore: number;
  priorityAreas: NeighborhoodCategory[];
  recommendations: string[];
}

/**
 * Funciones de dominio puro (cero dependencias externas).
 */

export function defaultPotentialismConfig(): PotentialismConfig {
  return {
    ubiAmount: 1000,
    interestRate: 0,
    speculationAllowed: false,
    aiManaged: true,
    currency: "POT",
    rewardFunction: "NBV",
  };
}

export function calculateNBV(
  entityId: string,
  ecological: number,
  social: number,
  temporal: number,
  relational: number,
  weights: Record<string, number> = {
    ecological: 0.25,
    social: 0.25,
    temporal: 0.25,
    relational: 0.25,
  }
): NBVResult {
  const netBenefitValue =
    ecological * weights.ecological +
    social * weights.social +
    temporal * weights.temporal +
    relational * weights.relational;

  return {
    entityId,
    netBenefitValue,
    ecologicalScore: ecological,
    socialScore: social,
    temporalScore: temporal,
    relationalScore: relational,
    timestamp: Date.now(),
  };
}

export function rtrnTierForIncome(income: number): RtrnTier {
  if (income < 1000) return "survival";
  if (income < 3000) return "basic";
  if (income < 6000) return "comfort";
  if (income < 12000) return "abundance";
  return "sovereign";
}

export function diagnoseNeighborhood(node: NeighborhoodNode): NeighborhoodDiagnosis {
  const categoryScores: Record<NeighborhoodCategory, number> = {
    Ecology: 0,
    Hardware: 0,
    HumanSystems: 0,
    Software: 0,
    Economy: 0,
  };

  const layerWeight = 0.2;
  const metricWeight = 0.8;

  for (const category of Object.keys(categoryScores) as NeighborhoodCategory[]) {
    const layerScore = node.layers.includes(category) ? 1 : 0;
    const metricValues = Object.values(node.metrics);
    const avgMetric =
      metricValues.length > 0
        ? metricValues.reduce((a, b) => a + b, 0) / metricValues.length
        : 0;
    categoryScores[category] =
      layerScore * layerWeight + Math.min(avgMetric / 100, 1) * metricWeight;
  }

  const overallScore =
    Object.values(categoryScores).reduce((a, b) => a + b, 0) /
    Object.keys(categoryScores).length;

  const sorted = Object.entries(categoryScores).sort(([, a], [, b]) => a - b);
  const priorityAreas = sorted.slice(0, 2).map(([c]) => c as NeighborhoodCategory);

  const recommendations: string[] = [];
  for (const category of priorityAreas) {
    recommendations.push(
      `Priorizar ${category}: fortalecer capas y métricas del nodo ${node.id}`
    );
  }

  return {
    nodeId: node.id,
    categoryScores,
    overallScore,
    priorityAreas,
    recommendations,
  };
}

export function selfSufficiencyPath(
  currentRatio: number,
  targetRatio: number = 0.8,
  monthlyImprovement: number = 0.05
): { months: number; ratios: number[] } {
  let ratio = currentRatio;
  const ratios: number[] = [ratio];
  let months = 0;

  while (ratio < targetRatio && months < 120) {
    ratio = Math.min(ratio + monthlyImprovement, 1);
    ratios.push(ratio);
    months += 1;
  }

  return { months, ratios };
}

export function potentialismTransitionSteps(
  from: EconomicModel,
  to: EconomicModel
): string[] {
  if (from === "capitalism5" && to === "potentialism6") {
    return [
      "Establecer UBI base y eliminar intereses bancarios",
      "Prohibir especulación financiera pura",
      "Implementar función de recompensa NBV (Net Benefit Value)",
      "Migrar a moneda gestionada por IA",
      "Transitar gobernanza a Holacracia/Sociocracia",
      "Validar con DAOs/DHOs como bancas de prueba",
    ];
  }
  return [`Transición de ${from} a ${to} no definida`];
}

export const RTRN_PROFILES: Record<RtrnTier, RtrnProfile> = {
  survival: {
    tier: "survival",
    minIncome: 0,
    maxIncome: 1000,
    description: "Nivel de supervivencia básica",
  },
  basic: {
    tier: "basic",
    minIncome: 1000,
    maxIncome: 3000,
    description: "Nivel básico de necesidades cubiertas",
  },
  comfort: {
    tier: "comfort",
    minIncome: 3000,
    maxIncome: 6000,
    description: "Nivel de confort medio",
  },
  abundance: {
    tier: "abundance",
    minIncome: 6000,
    maxIncome: 12000,
    description: "Nivel de abundancia",
  },
  sovereign: {
    tier: "sovereign",
    minIncome: 12000,
    maxIncome: Number.MAX_SAFE_INTEGER,
    description: "Nivel de soberanía plena",
  },
};

export const ECOLOGY_SUBCATEGORIES: EcologySubcategory[] = [
  {
    id: "eco-land-use",
    name: "Uso del suelo",
    subcategories: [
      "Zonificación",
      "Agricultura regenerativa",
      "Reforestación",
      "Gestión del agua",
    ],
    description: "Planificación del uso del suelo en el vecindario regenerativo.",
  },
  {
    id: "eco-energy",
    name: "Energía",
    subcategories: [
      "Energía renovable",
      "Autoconsumo",
      "Almacenamiento",
      "Microgrid",
    ],
    description: "Sistemas energéticos descentralizados y renovables.",
  },
  {
    id: "eco-water",
    name: "Agua",
    subcategories: [
      "Captación de lluvia",
      "Filtración",
      "Riego",
      "Reciclaje de aguas grises",
    ],
    description: "Gestión hídrica autosuficiente del vecindario.",
  },
  {
    id: "eco-waste",
    name: "Residuos",
    subcategories: [
      "Compostaje",
      "Reciclaje",
      "Economía circular",
      "Cero residuos",
    ],
    description: "Gestión de residuos bajo principios de economía circular.",
  },
  {
    id: "eco-biodiversity",
    name: "Biodiversidad",
    subcategories: [
      "Especies nativas",
      "Corredores ecológicos",
      "Polinizadores",
      "Bosque comestible",
    ],
    description: "Restauración y fomento de la biodiversidad local.",
  },
  {
    id: "eco-food",
    name: "Alimentación",
    subcategories: [
      "Huertos comunitarios",
      "Invernaderos",
      "Ganadería regenerativa",
      "Almacenamiento de alimentos",
    ],
    description: "Producción local de alimentos en el vecindario.",
  },
  {
    id: "eco-building",
    name: "Construcción",
    subcategories: [
      "Materiales naturales",
      "Diseño bioclimático",
      "Eficiencia energética",
      "Vivienda asequible",
    ],
    description: "Construcción sostenible y bioclimática del vecindario.",
  },
];
