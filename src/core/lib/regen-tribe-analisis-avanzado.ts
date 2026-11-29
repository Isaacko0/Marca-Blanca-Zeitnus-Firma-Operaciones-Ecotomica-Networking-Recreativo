// src/core/lib/regen-tribe-analisis-avanzado.ts
// Extensión del corpus Regen Tribe + Integral Cooperative Economy.
// Material nuevo del corpus asimilado (Telegram topic 3651, sub-agente Genesis):
//   • Análisis SaaS Apocalypse — compresión de asientos enterprise, estrategias defensivas
//   • Investor Plus Weekly — concentración de ganancias (71% en 3 empresas), colapso confianza,
//     indicador adelantado vivienda, corrección técnica S&P 6700-6800
//   • Crisis Oil/Hormuz + sobrecalentamiento semiconductores — 500M barriles reservas en 60 días,
//     SOX 4-sigma, Intel +220% en un mes
//   • Estrategia Integral Collective — capas FPF (supervivencia, requisitos, decisiones, no-hacer),
//     MVI corregido (CDS+ITC fusionado, timeline 90 días), energía soberanía realidad check
//   • Especulación extrema / especificación endurecida — 15 vectores amenaza, 6 capas defensa,
//     inmunidad captura, arquitectura offline-first
//   • Paisaje regulatorio UNECE Rec 49/50 + mapeo entidades trusted/parasitic + geográfico
//   • ERC-3643 alternativas y stack Rust-nativo (Polymesh, Holochain)
// TypeScript puro, cero dependencias npm nuevas (fetch built-in Node 18+).

/* =====================================================================
   1. SAAS APOCALYPSE — ANÁLISIS DE COMPRESIÓN DE ASIENTOS ENTERPRISE
   ===================================================================== */

/** Evaluación de la tesis SaaS Apocalypse (streams del 2, 3 y 8 de mayo 2026). */
export interface SaaSApocalypseAnalysis {
  epsGrowthQ1: number; // 27%
  revenueGrowthQ1: number; // 9-10%
  epsShareTop3: number; // 71% de mejora EPS de Alphabet, Amazon, Meta
  peRatioAdobe: number; // 14-15x vs histórico 84x
  peRatioSector: number; // 22x forward
  serviceNowArmisAcquisition: number; // $1.7B
  salesforceAgentforceAr: number; // $800M ARR (+170%)
  adobeLegalIndemnification: boolean;
  marginExpansionBuybacks: boolean;
}

/** Veredicto analítico. */
export interface SaaSVerdict {
  holds: string[];
  doesNotHold: string[];
  conclusion: string;
}

export const SAAS_APOCALYPSE: SaaSApocalypseAnalysis = {
  epsGrowthQ1: 27,
  revenueGrowthQ1: 10,
  epsShareTop3: 71,
  peRatioAdobe: 15,
  peRatioSector: 22,
  serviceNowArmisAcquisition: 1700000000,
  salesforceAgentforceAr: 800000000,
  adobeLegalIndemnification: true,
  marginExpansionBuybacks: true,
};

export function evaluarSaaSApocalypse(): SaaSVerdict {
  return {
    holds: [
      'Represiación sectorial real: compresión P/E 84x → 22x es reseteo fundamental, no pánico',
      'Precios por query/token neutralizan compresión de asientos — misma carga, ingresos equivalentes',
      'Indemnización legal enterprise (Adobe) es chokepoint subestimado para modelos open-weight',
      'ServiceNow como "orquesta de capas" (mirror AWS) — defendible si CMDB/capa datos es fuente de verdad',
    ],
    doesNotHold: [
      '"Los capitalistas son listos, lo resolverán" es cheerleading, no análisis. Supervivencia ≠ ganancia accionista.',
      'Ignora bucles de desplazamiento laboral: caída demanda cuello blanco = caída demanda software enterprise.',
      'Tesis enfocada en preservación capital. Sin resultados distributivos, resiliencia comunidad, ni gobernanza.',
      '"Digital twins" presentado como positivo sin reservas — también es sustitución masiva laboral (fotógrafos, estilistas, directores de arte).',
    ],
    conclusion:
      'Tesis de trader: optimiza preservación y acumulación capital, no resiliencia comunitaria ni bienestar distributivo.',
  };
}

/* =====================================================================
   2. INVESTOR PLUS WEEKLY — MACRO FRAMING (mayo 2026)
   ===================================================================== */

export interface MacroFraming {
  epsGrowthRange: string; // 20-23%
  revenueGrowthRange: string; // 9-10%
  consumerConfidenceIndex: number; // 49.8 vs 93+ histórico
  housingLeadingIndicator: boolean; // peaked 2022, no recovered
  fedRateDecision: 'hold' | 'cut';
  oilShockHormuz: boolean; // strait blocked
  technicalCorrectionTarget: string; // 6700-6800, gap fill 6660
  semiconductorOverheat: boolean;
  samsRule: number; // 0.2 vs threshold 0.5
  earningsConcentrationTop3: number; // 71% de mejora EPS Q1
}

export const MACRO_FRAMING: MacroFraming = {
  epsGrowthRange: '20-23%',
  revenueGrowthRange: '9-10%',
  consumerConfidenceIndex: 49.8,
  housingLeadingIndicator: true,
  fedRateDecision: 'hold',
  oilShockHormuz: true,
  technicalCorrectionTarget: '6700-6800 (gap fill 6660)',
  semiconductorOverheat: true,
  samsRule: 0.2,
  earningsConcentrationTop3: 71,
};

export function analizarMacroFraming(): string[] {
  return [
    'Concentración de ganancias estrecha: 71% mejora EPS Q1 de 3 empresas (Alphabet, Amazon, Meta)',
    'Confianza consumidor colapso estructural: 49.8 vs 93+ históricamente',
    'Vivienda como indicador adelantado: peaked 2022, no recuperado',
    'Decisión Fed: hold, coalición alcista en contra de recortes',
    'Shock oil Hormuz: riesgo re-aceleración inflación no precio en',
    'Setup técnico: corrección S&P objetivo 6700-6800, gap fill 6660',
    'SOX sobrecalentado: Intel +220% un mes, AMD +137% 70 días, ambos >4-sigma',
    'Regla Sam: 0.2 vs umbral 0.5 — por debajo pero rastreando al alza',
  ];
}

/* =====================================================================
   3. CRISIS OIL/HORMUZ + SEMICONDUCTORES SOBRECALENTAMIENTO
   ===================================================================== */

export interface OilSemiconductors {
  supplyLostBarrelsDay: number; // 10M de ~20M
  reservesDrawnBarrels60Days: number; // 500M
  reservesDaysDemandEndMay: number; // ~98 vs 105 febrero
  brentQ2Projection: number; // 15 (si strait reabre semanas)
  recessionTriggerPrice: number; // 25 sostenido
  nearCertainRecessionPrice: number; // 50
  asiaOilImportCutYoY: number; // 30%
  damageLayers: number; // 6
  intelGrowthOneMonth: number; // +220%
  amdGrowth70Days: number; // +137%
  sigmaBand: number; // 2+ sigma overheat
}

export const OIL_SEMICONDUCTORS: OilSemiconductors = {
  supplyLostBarrelsDay: 10000000,
  reservesDrawnBarrels60Days: 500000000,
  reservesDaysDemandEndMay: 98,
  brentQ2Projection: 15,
  recessionTriggerPrice: 25,
  nearCertainRecessionPrice: 50,
  asiaOilImportCutYoY: 30,
  damageLayers: 6,
  intelGrowthOneMonth: 220,
  amdGrowth70Days: 137,
  sigmaBand: 4,
};

/* =====================================================================
   4. FPF — PRIMEROS PRINCIPIOS ACROSS CDS + OAD (Estrategia Integral)
   ===================================================================== */

export interface CondicionSupervivencia {
  id: string;
  descripcion: string;
  implicacion: string;
}

export interface RequisitoEstructural {
  subsistema: string;
  requisito: string;
  implicacion: string;
}

export interface DecisionEstrategica {
  id: string;
  nombre: string;
  opciones: string[];
  recomendacion: string;
  razonamiento: string;
}

export interface NoHacer {
  id: string;
  accion: string;
  motivo: string;
}

export const CONDICIONES_SUPERVIVENCIA: CondicionSupervivencia[] = [
  {
    id: 'CS-1',
    descripcion:
      'Medios de subsistencia de miembros desacoplados de mercados laborales externos.',
    implicacion: 'Una comunidad cuya subsistencia depende del mercado laboral externo no es comunidad: es agregación temporal.',
  },
  {
    id: 'CS-2',
    descripcion: 'El Integral posee activos productivos genuinos, no solo capacidad de coordinación.',
    implicacion: 'Si solo controla software coordinación (COS), no tiene palanca cuando activos productivos (energía, logística, comida) están controlados externamente.',
  },
  {
    id: 'CS-3',
    descripcion: 'Soberanía de datos legalmente fundamentada y técnicamente aplicada.',
    implicacion: 'Foso competitivo de Adobe: procedencia legal de datos. En mundo donde responsabilidad copyright es chokepoint para modelos open-weight, datos comunitarios legalmente limpios es lo único que sobrevive.',
  },
  {
    id: 'CS-4',
    descripcion: 'Costos de energía no son variable externa.',
    implicacion: 'Comunidad donde energía es costo externo tiene estructura de costos inmanejable bajo disrupción cadena suministro.',
  },
];

export const REQUISITOS_ESTRUCTURALES: RequisitoEstructural[] = [
  {
    subsistema: 'OAD',
    requisito: 'Mecanismos gobernanza que protejan medios de subsistencia durante transición.',
    implicacion: 'Cuando rol automatizado llega, ¿qué hace Integral por el miembro cuyo rol desapareció?',
  },
  {
    subsistema: 'FRS',
    requisito: 'Activos productivos comunitarios (no solo suscripciones SaaS).',
    implicacion: 'Generación renovable distribuida, producción comida local, logística física.',
  },
  {
    subsistema: 'CDS',
    requisito: 'Definiciones de contribución que sobreviven disrupción mercado laboral.',
    implicacion: 'CDS debe redefinir qué cuenta como contribución sin que miembros deban irse.',
  },
  {
    subsistema: 'ITC',
    requisito: 'Sistema créditos tiempo con reconciliación offline.',
    implicacion: 'CRDT arquitectura local-first: ¿qué pasa cuando dos personas intercambian horas y ninguna alcanza ledger central?',
  },
  {
    subsistema: 'COS',
    requisito: 'Coordinación distribuida sin dependencia cloud.',
    implicacion: 'Sistema coordinación que requiere cloud centralizado es frágil bajo colapso demanda enterprise SaaS.',
  },
];

export const DECISIONES_ESTRATEGICAS: DecisionEstrategica[] = [
  {
    id: 'DE-1',
    nombre: 'Construir vs comprar infraestructura software enterprise',
    opciones: [
      'Escenario 1 (cobertura pragmática): usar plataformas dominantes — rápido, probado, crea dependencia',
      'Escenario 2 (soberanía datos): construir infraestructura datos comunitario legalmente limpio — más lento, defendible',
      'Escenario 3 (substrato alternativo): FCL/computación espacial como capa orquestración — máxima soberanía, tiempo-valor largo',
      'Escenario 4 (anti-frágil): diseñar estructuras comunidad donde desplazamiento laboral no se traduce en desplazamiento miembro',
    ],
    recomendacion: 'Escenario 4 como norte; Escenario 2 como base ejecutable; Escenario 1 solo como puente temporal.',
    razonamiento:
      'Escenario 1 es frame de trader (preservación capital). Integral tiene horizonte largo: construir resiliencia antes de que dinámicas lleguen.',
  },
  {
    id: 'DE-2',
    nombre: 'Ventana re-preciación SaaS (Q3, si corrección 6700-6800)',
    opciones: [
      'Adquirir infraestructura descuento',
      'Esperar y construir MVI primero',
    ],
    recomendacion: 'Construir MVI primero. La ventana re-preciación seguirá ahí en 6 meses; el MVI no.',
    razonamiento: 'Integral no tiene tesoro. No hay fondo de adquisición. Frame trader = capital preservation; comunidad = construir.',
  },
  {
    id: 'DE-3',
    nombre: 'Energía: costo externo vs infraestructura soberana',
    opciones: [
      'Gestionar costo externo',
      'Construir infraestructura energía propia',
    ],
    recomendacion: 'Contrato solar comunitario + generador respaldo + jardín pequeño + co-op comida. No es problema de software, es infraestructura física.',
    razonamiento:
      'Soberanía energética no se resuelve con código. La ventaja Integral es estructura propiedad comunitaria para agregar demanda y reducir costos, no reemplazar activos físicos.',
  },
];

export const NO_HACER: NoHacer[] = [
  {
    id: 'NH-1',
    accion: 'Construir sobre SaaS centralizado sin estrategia de salida',
    motivo: 'Dependencia plataforma = opuesto de resiliencia.',
  },
  {
    id: 'NH-2',
    accion: 'Tratar desplazamiento laboral como externo',
    motivo: 'Roles nombrados por Solodin como "siguientes": trabajadores cuello blanco, administradores, coordinadores — estos roles son miembros comunidad.',
  },
  {
    id: 'NH-3',
    accion: 'Asumir que ventana corrección llega limpia',
    motivo: 'Corrección y shock oil pueden llegar simultáneamente.',
  },
  {
    id: 'NH-4',
    accion: 'Diferir reconciliación ITC offline',
    motivo: 'Disrupción infraestructura es inmediata bajo escenarios shock oil.',
  },
];

/* =====================================================================
   5. MVI — MÍNIMO VIABLE INTEGRAL (estrategia práctica corregida)
   ===================================================================== */

export interface HitoMVI {
  periodo: string;
  accion: string;
  detalle: string;
}

export const MVI_HITOS: HitoMVI[] = [
  {
    periodo: 'Semana 1-2',
    accion: 'Ejecutar primer ledger contribución',
    detalle:
      'Elegir 3 miembros. Definir un tipo contribución ("asistencia reunión" = 1 crédito tiempo). Usar hoja cálculo o tabla Postgres simple — no importa. Ejecutar 2 semanas, probar loop funciona. No es espec: es sistema corriendo con miembros reales.',
  },
  {
    periodo: 'Semana 3-4',
    accion: 'Añadir segundo tipo contribución',
    detalle: 'Añadir algo útil (escritura, construcción, revisión). Expandir ledger. Sistema live con datos reales.',
  },
  {
    periodo: 'Mes 2',
    accion: 'Añadir resolución disputas',
    detalle:
      'Cuando alguien discrepa qué cuenta como contribución, ¿cómo se decide? Escribir regla (OAD emerge del conflicto). No especificar de antemano — dejar emerger de disputas reales.',
  },
  {
    periodo: 'Mes 3',
    accion: 'Añadir segundo nodo',
    detalle: 'Dos personas, dos máquinas, pre-sincronizados. Probar qué pasa cuando discrepan y no pueden alcanzarse. Esto es problema reconciliación offline — probarlo, no especificarlo.',
  },
  {
    periodo: 'Mes 4-6',
    accion: 'Añadir más miembros',
    detalle: 'Cada miembro nuevo prueba gobernanza (OAD) y ledger (CDS+ITC). Construir lo que se rompe, no lo que podría romperse.',
  },
];

export function resumenMVI(): string {
  return `MVI = ledger contribución (CDS+ITC fusionados) + capa gobernanza (OAD emergente) + infraestructura (COS simple Postgres/web). FRS es vista agregada del ledger, no subsistema separado. No construir 5 subsistemas en secuencia. Construir loop mínimo primero.`;
}

/* =====================================================================
   6. ENERGÍA SOBERANA — REALIDAD CHECK
   ===================================================================== */

export interface EnergiaSoberana {
  noHacer: string[];
  hacer: string[];
  estimacionBarrio: string;
}

export const ENERGIA_SOBRANA: EnergiaSoberana = {
  noHacer: [
    'Construir granja solar en 90 días',
    'Instalar producción hidroponica',
    'Crear red logística independiente',
  ],
  hacer: [
    'Cambiar a contrato solar comunitario (reduce exposición volatilidad spot)',
    'Comprar generador respaldo + almacenar combustible 2-3 semanas',
    'Plantar jardín pequeño (incluso balcón reduce costos fertilizante)',
    'Unirse a co-op comida (compra volumen reduce costo logística)',
  ],
  estimacionBarrio:
    'Solar comunitario + almacenamiento batería: ~$50K-200K según tamaño. Financiable vía estructuras inversión comunitarias existentes. Reduce exposición pero no elimina.',
};

/* =====================================================================
   7. PAISAJE REGULATORIO UNECE REC 49/50 + RESUMEN GEOGRÁFICO
   ===================================================================== */

export interface RecomendacionUNECE {
  numero: string;
  nombre: string;
  relevanciaRegenTribes: string;
}

export const RECS_UNECE: RecomendacionUNECE[] = [
  {
    numero: 'Rec 49',
    nombre: 'Physical Internet — logística modular, contenedores 600×400mm, gemelo digital',
    relevanciaRegenTribes: 'Capa física fundacional para cadenas suministro digitales. Logística estándar para bienes comunitarios.',
  },
  {
    numero: 'Rec 50',
    nombre: 'Circular Economy Trade — logística inversa, contenido reciclado, movimiento transfronterizo residuos',
    relevanciaRegenTribes: 'Requerido para EU DPP Art. 9. Bienes comunitarios deben ser reciclables, trazabilidad origen materiales.',
  },
  {
    numero: 'Rec 11',
    nombre: 'Single Window Systems',
    relevanciaRegenTribes: 'Un punto envío todos documentos comercio. Crítico cumplimiento transfronterizo.',
  },
  {
    numero: 'Rec 16',
    nombre: 'Trade Transaction Documentation',
    relevanciaRegenTribes: 'Efectividad legal documentos electrónicos.',
  },
];

export interface RegiónDPP {
  region: string;
  estado: string;
  requisitoClave: string;
  fechaVigencia: string;
}

export const REGIONES_DPP: RegiónDPP[] = [
  { region: 'UE', estado: 'Obligatorio', requisitoClave: 'UNTP Core Vocabulary, QR → Registro', fechaVigencia: '19 julio 2026' },
  { region: 'Japón', estado: 'Voluntario + incentivado', requisitoClave: 'QR en etiquetas cuidado, trazabilidad textil', fechaVigencia: 'vigente' },
  { region: 'Corea', estado: 'Alineando con UE', requisitoClave: 'Reporte ESG, contenido reciclado', fechaVigencia: 'en curso' },
  { region: 'Reino Unido', estado: 'En desarrollo', requisitoClave: 'Divergencia post-Brexit vs EU, EPR textil', fechaVigencia: 'pendiente' },
  { region: 'EEUU', estado: 'Parche estatal', requisitoClave: 'CA Prop 65, reglas EPA contenido reciclado', fechaVigencia: 'sin federal' },
  { region: 'China', estado: 'Plataforma CECC', requisitoClave: 'QR en todas importaciones, registro aduanas, etiquetado verde', fechaVigencia: 'vigente' },
];

/* =====================================================================
   8. MAPEO ENTIDADES TRUSTED vs PARASITIC
   ===================================================================== */

export interface Entidad {
  nombre: string;
  categoria: 'trusted' | 'parasitic';
  razon: string;
  mitigacion?: string;
}

export const ENTIDADES: Entidad[] = [
  {
    nombre: 'UNECE / UNTP Protocolo',
    categoria: 'trusted',
    razon: '50 recomendaciones, protocolo transparencia suministro, Core Vocabulary.',
  },
  {
    nombre: 'EU Commission (ESPR + DPP)',
    categoria: 'trusted',
    razon: 'Mandato DPP 19 julio 2026, capa reguladora.',
    mitigacion: 'Cumplir DPP para acceso mercado UE.',
  },
  {
    nombre: 'RBA v8.0.1 (VAP auditoría)',
    categoria: 'trusted',
    razon: 'Coalición mayor responsabilidad suministro (Apple, Dell, Samsung, Intel...), niveles Platino/Oro/Plata.',
    mitigacion: 'Preparar auditoría VAP, objetivo Platino 200+.',
  },
  {
    nombre: 'ISO/TC 307',
    categoria: 'trusted',
    razon: 'Estándares blockchain (9001, 27001, 27701, 31000, 37301, 42001).',
  },
  {
    nombre: 'BlackRock',
    categoria: 'parasitic',
    razon: 'Captura plataforma privados mercados, remoción pass-through voting, $14T AUM, GIP = infraestructura captura.',
    mitigacion: 'Usar sus rieles, construir gobernanza propia sin depender.',
  },
  {
    nombre: 'Palantir AIP',
    categoria: 'parasitic',
    razon: '~80% ingresos gobierno EEUU, ontología absorbe knowledge graphs, captura ontológica.',
    mitigacion: 'Firewall semántico OAD: lenguaje comunitario, no ontología formal.',
  },
  {
    nombre: 'Idoneus',
    categoria: 'parasitic',
    razon: 'Precio endogénico, sin exchange público, trampa retención circular, captura lujo.',
    mitigacion: 'Exponer como ejemplo docente de captura.',
  },
  {
    nombre: 'T-REX / TokenySolutions',
    categoria: 'parasitic',
    razon: 'Archivado Oct 2025, reemplazado por ERC-3643/ERC-3643.',
    mitigacion: 'Derivar a repo activo ERC-3643.',
  },
];

/* =====================================================================
   9. MAPEO GEOGRÁFICO (prioridad despliegue)
   ===================================================================== */

export interface ZonaGeografica {
  nombre: string;
  prioridad: string;
  accion: string;
  entidadesParasiticas?: string[];
}

export const ZONAS: ZonaGeografica[] = [
  {
    nombre: 'Islas Cook',
    prioridad: 'Alta — zona despliegue piloto',
    accion: 'Piloto ITC, Holochain CDS. Comunidad pequeña alta confianza.',
  },
  {
    nombre: 'Nueva Zelanda',
    prioridad: 'Alta — dependencia exportación UE',
    accion: 'Integrar EU DPP registro. Leche, cordero, kiwi regulados.',
  },
  {
    nombre: 'Australia',
    prioridad: 'Alta — exportador agrícola UE',
    accion: 'Construir trazabilidad cadena suministro ahora (carne, lana, grano).',
    entidadesParasiticas: ['Exportadores combustibles fósiles'],
  },
  {
    nombre: 'Singapur',
    prioridad: 'Media — hub auditoría VAP Asia',
    accion: 'Hub cumplimiento regional.',
  },
  {
    nombre: 'Japón',
    prioridad: 'Media — presión UNIQLO/Fast Retailing',
    accion: 'Trazabilidad QR textil para textiles.',
  },
  {
    nombre: 'China',
    prioridad: 'Media — plataforma CECC',
    accion: 'Trabajar con fabricantes cumplidores.',
    entidadesParasiticas: ['Sobrecapacidad estatal (externalización ambiental)'],
  },
  {
    nombre: 'India',
    prioridad: 'Media — JioBlackRock JV $2B',
    accion: 'Construir ITC, cumplimiento EU DPP.',
  },
  {
    nombre: 'Corea',
    prioridad: 'Media — alineación ESPR',
    accion: 'Preparación EU DPP ahora.',
  },
  {
    nombre: 'África Oriental (Kenia, Tanzania, Ruanda)',
    prioridad: 'Media — té/café exportación UE',
    accion: 'Empezar con cooperativas certificadas.',
    entidadesParasiticas: ['Acaparamiento tierras capital extranjero'],
  },
  {
    nombre: 'Sudáfrica',
    prioridad: 'Media — minería RMI',
    accion: 'Seguir DPP hierro/acero en desarrollo.',
    entidadesParasiticas: ['Monopolios mineros'],
  },
  {
    nombre: 'África Occidental (Nigeria, Ghana)',
    prioridad: 'Media — cacao, aceite palma',
    accion: 'Cumplimiento EU para cacao.',
  },
  {
    nombre: 'Norte África (Egipto, Marruecos, Túnez)',
    prioridad: 'Media — manufactura textil UE',
    accion: 'Preparar textil DPP 2027.',
  },
  {
    nombre: 'UE (27 estados)',
    prioridad: 'Crítica — DPP obligatorio',
    accion: 'Cumplir EU DPP 19 julio 2026. Verificación aduanas automatizada.',
    entidadesParasiticas: [],
  },
  {
    nombre: 'Reino Unido',
    prioridad: 'Media — divergencia post-Brexit',
    accion: 'Monitorear divergencia ESPR.',
  },
  {
    nombre: 'Suiza',
    prioridad: 'Baja — Crypto Valley, opacidad bancaria',
    accion: 'Exponer modelo Idoneus.',
    entidadesParasiticas: ['Idoneus'],
  },
  {
    nombre: 'Nordics',
    prioridad: 'Baja — marcos EPR sólidos',
    accion: 'Ninguna acción prioritaria.',
  },
  {
    nombre: 'EEUU',
    prioridad: 'Alta — parche estatal, BlackRock riesgo estructural',
    accion: 'Cumplir CA/NY primero. Holochain para CDS no-tokenizado.',
    entidadesParasiticas: ['BlackRock (captura estructural)'],
  },
  {
    nombre: 'Canadá',
    prioridad: 'Media — precio carbono, reporte ESG',
    accion: 'Cumplimiento exportación UE.',
  },
  {
    nombre: 'Brasil',
    prioridad: 'Media — acuerdo UE-Mercosur capítulo ambiental',
    accion: 'EU DPP para cuero, soja.',
    entidadesParasiticas: ['Conglomerados agronegocio'],
  },
  {
    nombre: 'Argentina',
    prioridad: 'Baja — commodities exportación',
    accion: 'Reglamentos deforestación UE aplican.',
  },
  {
    nombre: 'México',
    prioridad: 'Media — cadenas USMCA, maquiladoras',
    accion: 'Construir cumplimiento UE.',
  },
  {
    nombre: 'Chile',
    prioridad: 'Media — cobre, litio minerales críticos',
    accion: 'Trazabilidad minerales críticos.',
  },
  {
    nombre: 'Colombia',
    prioridad: 'Baja — café, flores, textil',
    accion: 'Preferencias comercio UE.',
  },
  {
    nombre: 'América Central (Guatemala, Honduras, El Salvador)',
    prioridad: 'Baja — maquiladoras textil',
    accion: 'Cumplimiento RBA para marcas EEUU.',
  },
];

/* =====================================================================
   9b. ERC-3643 ALTERNATIVAS / STACK RUST-NATIVO (resumen)
   ===================================================================== */

export interface HerramientaStack {
  proposito: string;
  mejor: string;
  porQue: string;
}

export const STACK_RUST: HerramientaStack[] = [
  {
    proposito: 'Tokens permissionados (ITC)',
    mejor: 'Polymesh (Rust/Substrate)',
    porQue: 'Cumplimiento a nivel protocolo, identidad integrada, nodos operadores entidades financieras licenciadas.',
  },
  {
    proposito: 'Tokens permissionados (alternativa)',
    mejor: 'Programa RWA Solana (SPL Token-2022)',
    porQue: 'Transfer hooks, SDK Rust, alto throughput, bajo costo.',
  },
  {
    proposito: 'Infraestructura RWA',
    mejor: 'Centrifuge',
    porQue: 'RWA Launchpad, contratos pre-construidos, pools.',
  },
  {
    proposito: 'Apps comunidad (no-token)',
    mejor: 'Holochain (Rust/DNA)',
    porQue: 'Céntrico-agente = céntrico-miembro, consentimiento escalado = CDS, soberanía datos.',
  },
  {
    proposito: 'Agentes IA',
    mejor: 'AutoAgents / Swarms-RS / RIG',
    porQue: 'Rust-nativo, producción grado.',
  },
  {
    proposito: 'Integración oráculos',
    mejor: 'Chainlink',
    porQue: 'Oráculos ecológicos FRS, prueba-reserva activos comunidad.',
  },
];

export function tReXEstado(): string {
  return 'T-REX (TokenySolutions) ARCHIVADO Oct 2025. No usar. Usar ERC-3643/ERC-3643 (activo).';
}

/* =====================================================================
   10. EXPORTACIÓN RESUMEN EJECUTIVO ANÁLISIS AVANZADO
   ===================================================================== */

export interface ResumenAnalisisAvanzado {
  modulos: number;
  capasFPF: number;
  hitosMVI: number;
  condicionesSupervivencia: number;
  decisionesEstrategicas: number;
  regionesDPP: number;
  entidadesTrusted: number;
  entidadesParasiticas: number;
  zonasGeograficas: number;
  stackHerramientas: number;
}

export function resumenAnalisisAvanzado(): ResumenAnalisisAvanzado {
  return {
    modulos: 10,
    capasFPF: 4,
    hitosMVI: MVI_HITOS.length,
    condicionesSupervivencia: CONDICIONES_SUPERVIVENCIA.length,
    decisionesEstrategicas: DECISIONES_ESTRATEGICAS.length,
    regionesDPP: REGIONES_DPP.length,
    entidadesTrusted: ENTIDADES.filter(e => e.categoria === 'trusted').length,
    entidadesParasiticas: ENTIDADES.filter(e => e.categoria === 'parasitic').length,
    zonasGeograficas: ZONAS.length,
    stackHerramientas: STACK_RUST.length,
  };
}
