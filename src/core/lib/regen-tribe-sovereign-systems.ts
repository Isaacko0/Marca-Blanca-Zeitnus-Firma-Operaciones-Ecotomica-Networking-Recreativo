// src/core/lib/regen-tribe-sovereign-systems.ts
// Asimilación del nuevo corpus REGEN Tribe + Integral Cooperative Economy
// (Telegram topic 3651, 17/05/2026 - 19/10/2026, sub-agente Genesis + usuarios Airic Easm,
// Ian Tairea, Oscar C ii, Alexia, Lord AGNUcius).
//
// Temas cubiertos:
//   1. Jardín forestal / guild de pawpaw / gestión sintrópica (Maryland, EEUU)
//   2. Sovereignty Hub — 3 fases × 7 capas × 13 pilares (Ian Tairea)
//   3. Crítica al DPP (Digital Product Passport) + alternativa OAE (Integral Collective)
//   4. Comercio desde primeros principios + OAD/ITC/COS/FRS (comercio post-monetario federado)
//   5. Conferencia BCCA 2026 — análisis y jugadas para Integral Collective
//   6. Company OS de Ian Tairea — IA agente para pequeñas empresas (oferta 50/50)
//   7. Teoría del origen del Profit + User Ownership / vesting de tierra (Lord AGNUcius)
//
// TypeScript puro, cero dependencias npm nuevas (fetch built-in Node 18+).
// tsc --noEmit debe reportar 0 errores nuevos.

/* =====================================================================
   1. JARDÍN FORESTAL / GUILD DE PAWPAW / GESTIÓN SINTROPÍCA
   ===================================================================== */

export interface ZonaJardinForestal {
  nombre: string;
  rangoAltura: string; // ej. "40-120 ft"
  luz: string;
  rol: string;
  arboles: string[];
  arbustos: string[];
  sotobosque: string[];
  porQueFunciona: string;
}

export const ZONAS_JARDIN_FORESTAL: ZonaJardinForestal[] = [
  {
    nombre: 'Zona 1 — Bajo dosel (no listada explícitamente pero implícita)',
    rangoAltura: '0-40 ft',
    luz: 'Soleado diferido por la mañana, bajo dosel de árboles maduros',
    rol: 'Especies que evolucionaron bajo dosel de bosque',
    arboles: ['Pawpaw (Asimina triloba)'],
    arbustos: ['Sauró (Sambucus canadensis / elderberry)'],
    sotobosque: ['Comfrey (Bocking 14, estéril)'],
    porQueFunciona: 'Especies adaptadas a dosel forestal; prosperan con sol diferido por la mañana.',
  },
  {
    nombre: 'Zona 2 — Núcleo productivo pendiente media',
    rangoAltura: '40-120 ft',
    luz: 'Sol pleno desde ~9 AM, sol todo el verano',
    rol: 'Producción principal de alimentos',
    arboles: ['Manzanas (variedades resistentes a enfermedad)', 'Peras', 'Cereza ácida (tart cherry)'],
    arbustos: ['Arándano (con enmienda de suelo)', 'Grosellas y grosellas espinosas (currants and gooseberries)'],
    sotobosque: ['Trébol blanco', 'Cebollino, orégano, monarda (bee balm)', 'Fresas como mantillo viviente'],
    porQueFunciona:
      'Mejor equilibrio de luz y protección, ideal para frutales en el clima húmedo de Maryland.',
  },
  {
    nombre: 'Zona 3 — Zona de sol occidental / superior',
    rangoAltura: '>120 ft',
    luz: 'Sol más temprano y más prolongado',
    rol: 'Cultivos de alta energía y rendimientos rápidos',
    arboles: [],
    arbustos: [],
    sotobosque: ['Verduras anuales', 'Hierbas culinarias', 'Verduras de corte y vuelve a crecer', 'Topinambur o cultivos de biomasa anual'],
    porQueFunciona:
      'Escapa la mayoría de la sombra matutina y se calienta rápido — perfecto para plantas que aman el sol.',
  },
];

export interface GestionSintropica {
  principio: string;
  accion: string;
}

export const GESTION_SINTROPICA: GestionSintropica[] = [
  { principio: 'Plantación densa y poda regular', accion: 'Generar mantillo mediante poda frecuente' },
  { principio: 'Plantas de biomasa de rápido crecimiento', accion: 'Alimentar el suelo (comfrey, trébol)' },
  { principio: 'Sucesión ecológica', accion: 'Anuales tempranos → arbustos → dominancia arbórea' },
  { principio: 'Poda como perturbación ecológica', accion: 'No como mantenimiento pasivo' },
];

export interface CronogramaSucesion {
  anio: string;
  hito: string;
}

export const CRONOGRAMA_SUCESION: CronogramaSucesion[] = [
  { anio: 'Año 1', hito: 'Establecer mantillo y biología del suelo' },
  { anio: 'Año 2', hito: 'Los arbustos comienzan a dar fruto' },
  { anio: 'Año 3', hito: 'Canopy de pawpaw se llena, inician ciclos de poda reales' },
  { anio: 'Año 5', hito: 'Sistema mayormente autogestionado mediante poda/mantillo' },
];

export interface GuildPawpaw {
  componente: string;
  rol: string;
  nota: string;
}

export const GUILD_PAWPAW: GuildPawpaw[] = [
  { componente: 'Pawpaw', rol: 'Canopy principal, fruto', nota: 'Necesita polinización cruzada de al menos 2 variedades genéticas distintas' },
  { componente: 'Sauró (elderberry)', rol: 'Forraje temprano para polinizadores', nota: 'Vecino natural fuerte del pawpaw' },
  { componente: 'Spicebush', rol: 'Especie conector', nota: 'Da fruto antes, llena el vacío entre sauró y pawpaw' },
  { componente: 'Comfrey (Bocking 14)', rol: 'Biomassa', nota: 'Cultivar estéril (no se vuelve maleza); borde soleado de Zona 1, no sombra profunda' },
];

export interface HorarioPoda {
  epoca: string;
  accion: string;
}

export const HORARIO_PODA: HorarioPoda[] = [
  { epoca: 'Principios de primavera', accion: 'Corte de biomasa' },
  { epoca: 'Medio verano', accion: 'Entrenamiento de frutales' },
  { epoca: 'Otoño', accion: 'Distribución de mantillo para construcción de suelo' },
];

export interface ModeloNegocioPawpaw {
  problema: string;
  solucion: string;
  modelo: string;
}

export const MODELO_NEGOCIO_PAWPAW: ModeloNegocioPawpaw = {
  problema: 'Ventana de procesamiento corta — fruto maduro solo 2-3 semanas',
  solucion: 'Unidad de congelación pequeña en el sitio',
  modelo: 'Congelar pulpa IQF → vender a fabricantes de alimentos durante todo el año. Ese es el modelo de negocio real, no ventas frescas.',
};

/* =====================================================================
   2. SOVEREIGNTY HUB — 3 FASES × 7 CAPAS × 13 PILARES
   ===================================================================== */

export type FaseSoberania = 'Survive' | 'Build' | 'Scale';
export type CapaSoberania =
  | 'Survival'
  | 'Preparedness'
  | 'Stockpile'
  | 'Production'
  | 'Commerce'
  | 'Teaching'
  | 'Innovation';
export type PilarSoberania =
  | 'Water'
  | 'Food'
  | 'Shelter'
  | 'Energy'
  | 'Medicine'
  | 'Communication'
  | 'Manufacturing'
  | 'Security'
  | 'Transportation'
  | 'Trade'
  | 'Governance'
  | 'Knowledge'
  | 'Culture';

export interface CeldaSoberania {
  fase: FaseSoberania;
  capa: CapaSoberania;
  pilar: PilarSoberania;
  estado: 'pending' | 'in_progress' | 'done';
}

export const SOVEREIGNTY_HUB = {
  descripcion:
    'Sistema que desafía a avanzar por 3 fases (Survive, Build, Scale) dentro de cada una de las 7 capas y los 13 pilares. Objetivo aspiracional: llegar a "Build" en todas las capas de todos los pilares (vendiendo y enseñando lo que se construye), y finalmente "Scale" — autosuficiencia plena, soberanía financiera.',
  fases: ['Survive', 'Build', 'Scale'] as FaseSoberania[],
  capas: [
    'Survival',
    'Preparedness',
    'Stockpile',
    'Production',
    'Commerce',
    'Teaching',
    'Innovation',
  ] as CapaSoberania[],
  pilares: [
    'Water',
    'Food',
    'Shelter',
    'Energy',
    'Medicine',
    'Communication',
    'Manufacturing',
    'Security',
    'Transportation',
    'Trade',
    'Governance',
    'Knowledge',
    'Culture',
  ] as PilarSoberania[],
  totalCeldas: 3 * 7 * 13, // 273
  repos: {
    sistema: 'https://github.com/overkillkulture/sovereignty-hub',
    ui: 'https://github.com/tairea/sovereignty-hub-ui',
    uiDemo: 'https://tairea.github.io/sovereignty-hub-ui',
  },
  observacion:
    'Simplicidad y elemento aspiracional. Herramienta de diagnóstico para constructores de comunidad: snapshot de fortalezas y áreas de trabajo.',
};

/* =====================================================================
   3. CRÍTICA AL DPP + ALTERNATIVA OAE
   ===================================================================== */

export interface CriticaDPP {
  aspecto: string;
  problema: string;
  implicacion: string;
}

export const CRITICA_DPP: CriticaDPP[] = [
  {
    aspecto: 'Infraestructura de transparencia',
    problema:
      'El DPP crea infraestructura para transparencia sin entregarla. El registro está cerrado (gated). El acceso va a "users and authorities", no al bien común público.',
    implicacion: 'Crea un mercado de intermediarios de transparencia que cobran por acceso. Modelo de negocio, no bien público.',
  },
  {
    aspecto: 'Prima del 9.7 %',
    problema: 'Datos de sostenibilidad verificados commanding un precio premium porque el acceso es asimétrico.',
    implicacion: 'Si los datos fueran abiertos y libres, la prima colapsa. El DPP codifica la asimetría como feature y luego cobra a los ciudadanos para deshacerla. Parasitismo a través de la regulación.',
  },
  {
    aspecto: 'Aplicación / Enforcement',
    problema: 'Alemania €100K primera violación; Estonia €300; España no se ha comprometido.',
    implicacion: 'Los estados miembros con capacidad reguladora débil serán vertederos de productos no cumplidores. La regulación solo es tan fuerte como la autoridad más débil que la aplica. Intencional.',
  },
  {
    aspecto: 'KPI de éxito',
    problema: 'No hay KPI estandarizado para medir si el DPP reduce la asimetría informativa.',
    implicacion: 'Regulación sin métricas es teatro. No se puede mejorar lo que no se mide.',
  },
  {
    aspecto: 'Detección de anomalías',
    problema: '"Data integrity emphasized, no technical protocols for real-time anomaly detection".',
    implicacion: 'El monitoreo de fraude es opcional, no mandatado.',
  },
];

export interface AlternativaOAE {
  punto: string;
  oae: string;
  dpp: string;
}

export const ALTERNATIVA_OAE: AlternativaOAE[] = [
  {
    punto: 'Acceso a datos',
    oae: 'Datos como bien común, costo marginal → 0',
    dpp: 'Registro cerrado, acceso monetizado, costo marginal alto',
  },
  {
    punto: 'Prima de precio',
    oae: 'Transparencia elimina primas de precio',
    dpp: 'Primas existen porque la transparencia está cerrada — el DPP preserva la prima',
  },
  {
    punto: 'Anomalías',
    oae: 'Anomalías detectadas por sistemas abiertos y sin permiso',
    dpp: 'Fraude monitoreo opcional',
  },
];

export interface ResolucionDPP {
  accion: string;
  descripcion: string;
}

export const RESOLUCION_DPP: ResolucionDPP[] = [
  {
    accion: 'Navegar la complejidad del DPP',
    descripcion:
      'Exponer sus huecos, construir capas de índice abierto sobre los datos del DPP. Vender el mapa mientras el territorio se disputa. Financiar el mapa con consultoría DPP mientras se construye el protocolo que haga al DPP obsoleto.',
  },
  {
    accion: 'Deprecar y construir alternativa',
    descripcion:
      'Sustituir el DPP por: (1) datos de cadena de suministro abiertos como primitivas LPVN (Iroh, Radicle, manifiestos de streaming no retenibles selectivamente); (2) frameworks de pruebas de conocimiento cero para detección de fraude; (3) KPI estandarizado de asimetría (brecha datos productor vs consumidor, éxito = brecha → 0); (4) enforcement de piso de precio.',
  },
];

/* =====================================================================
   4. COMERCIO DESDE PRIMEROS PRINCIPIOS + OAD/ITC/COS/FRS
   ===================================================================== */

export interface DefinicionComercio {
  frase: string;
  significado: string;
}

export const DEFINICION_COMERCIO: DefinicionComercio = {
  frase:
    'Trade is the transfer of value between parties who each believe they\'re better off after the exchange than before.',
  significado:
    'El comercio es un evento de relación, no un evento financiero. El instrumento financiero es solo la capa de medición. Existe porque ningún individuo puede producir todo lo que necesita, y la especialización es más eficiente que la autosuficiencia.',
};

export interface CorrupcionSistema {
  nombre: string;
  mecanismo: string;
  resultado: string;
}

export const CORRUPCION_SISTEMA: CorrupcionSistema[] = [
  {
    nombre: 'Dólar',
    mecanismo:
      'Nixon termina Bretton Woods 1971. Sin anclaje al oro. Desde entonces, dólar es fe puro + coerción. El ejército de EEUU protege el petrodólar. Quien lo desafía sufre cambio de régimen.',
    resultado: 'El dólar no es "bueno" — es dominante por la fuerza.',
  },
  {
    nombre: 'Bitcoin',
    mecanismo:
      'Creado como "cash electrónico peer-to-peer sin tercera parte de confianza". Pero la minería se centralizó (China, luego pools corporativos de EEUU). La capa de intercambio está centralizada (Coinbase, Binance).',
    resultado: 'Dinero descentralizado para personas que no importan al sistema.',
  },
];

export interface SubsistemaIntegral {
  nombre: string;
  sigla: string;
  descripcion: string;
  clave: string;
}

export const SUBSISTEMAS_INTEGRAL: SubsistemaIntegral[] = [
  {
    nombre: 'Operational Architecture Design',
    sigla: 'OAD',
    descripcion:
      'Antes de cualquier comercio, el colectivo define qué significa "justo" en su contexto. No reglas universales. Principios específicos al contexto que todos los participantes atestiguan de antemano. Aquí se codifican los valores en gobernanza ejecutable.',
    clave: 'OAD valida principios: ¿el colectivo está de acuerdo en qué es intercambio justo?',
  },
  {
    nombre: 'Integral Time Credits',
    sigla: 'ITC',
    descripcion:
      'La unidad no es una moneda. Es tiempo. Una hora de contribución verificada = un ITC. El ITC no mide precio de mercado. Mide contribución a los objetivos declarados del colectivo.',
    clave: 'Usa decay (decaída): el ITC sin usar se devalúa con el tiempo (2-5 % por trimestre). Impide el acaparamiento y fuerza la circulación.',
  },
  {
    nombre: 'Cooperative Organization System',
    sigla: 'COS',
    descripcion:
      'Infraestructura para gobernanza federada. No es empresa, ni organización sin fines de lucro, ni gobierno. Red de nodos que comparten costos de infraestructura y coordinan mediante protocolos definidos. Cada nodo mantiene su soberanía mientras participa del todo.',
    clave: 'COS valida infraestructura: ¿los nodos pueden mantener operación soberana mientras participan en la federación?',
  },
  {
    nombre: 'Feedback and Review System',
    sigla: 'FRS',
    descripcion:
      'Capa de detección de anomalías. Cada transacción genera datos. FRS analiza patrones: ¿quién está consistentemente sobre-valuado? ¿Sub-valuado? ¿Dónde se atascan los flujos? FRS superficie patrones para revisión humana. Las anomalías escalan al colectivo para respuesta de gobernanza.',
    clave: 'FRS valida salud: ¿se detectan y resuelven anomalías?',
  },
];

export interface DefensaCaptura {
  tipo: string;
  argumento: string;
}

export const DEFENSA_CAPTURA: DefensaCaptura[] = [
  {
    tipo: 'Estructural',
    argumento:
      'OAD crea los principios, FRS monitorea violaciones de principios, COS provee la infraestructura, ITC mueve el valor. Ningún actor controla los cuatro. Incluso si un subsistema se compromete, los otros proveen resistencia.',
  },
  {
    tipo: 'Económico',
    argumento:
      'Crédito mutuo crea dinero contra trabajo real, no contra deuda o reservas. No hay necesidad de acaparar reservas porque el crédito no es escaso — se crea mediante atestación. Elimina el mecanismo de "crédito como apalancamiento" que usan todos los sistemas financieros corruptos.',
  },
  {
    tipo: 'Gobernanza',
    argumento:
      'Principios específicos al contexto significan que el sistema no exporta los valores de una cultura. Un colectivo de granja regenerativa y un colectivo de desarrollo Rust pueden tener tasas de intercambio ITC completamente distintas para el mismo trabajo, y está bien. No compiten por una moneda común. Mapean compatibilidad para beneficio mutuo.',
  },
];

export interface PasoValidacion {
  numero: number;
  subsistema: string;
  accion: string;
  resultadoPositivo: string;
  resultadoNegativo: string;
}

export const PASOS_VALIDACION: PasoValidacion[] = [
  {
    numero: 1,
    subsistema: 'OAD',
    accion: 'Validar principios: ¿el colectivo acuerda qué es intercambio justo?',
    resultadoPositivo: 'Proceder',
    resultadoNegativo: 'Rediseñar',
  },
  {
    numero: 2,
    subsistema: 'COS',
    accion: 'Validar infraestructura: ¿los nodos mantienen operación soberana en federación?',
    resultadoPositivo: 'Proceder',
    resultadoNegativo: 'Reestructurar',
  },
  {
    numero: 3,
    subsistema: 'ITC',
    accion: 'Validar intercambio: ¿los participantes intercambian valor a escala?',
    resultadoPositivo: 'La circulación crece',
    resultadoNegativo: 'Reexaminar principios OAD',
  },
  {
    numero: 4,
    subsistema: 'FRS',
    accion: 'Validar salud: ¿se detectan y resuelven anomalías?',
    resultadoPositivo: 'El sistema aprende',
    resultadoNegativo: 'Falla de gobernanza COS',
  },
  {
    numero: 5,
    subsistema: 'Bucle',
    accion: 'Cada ciclo mejora principios OAD basado en retroalimentación FRS',
    resultadoPositivo: 'Implementado en código (dark factory, componentes Rust)',
    resultadoNegativo: 'Iterar',
  },
];

export interface FaseDominio {
  fase: string;
  periodo: string;
  accion: string;
}

export const FASES_DOMINIO: FaseDominio[] = [
  {
    fase: 'Fase 1 — Islas de coherencia',
    periodo: 'Ahora',
    accion:
      'Dark factory construye implementaciones funcionales de ITC/COS/FRS. Nodos semilla validan en contextos diversos (granjas regenerativas, colectivos de dev, maker spaces, redes de ayuda mutua). Cada isla es pequeña pero internamente consistente.',
  },
  {
    fase: 'Fase 2 — Puentes entre islas',
    periodo: '2026-2027',
    accion:
      'Protocolos OAD para atestación entre colectivos. Una colectiva de granja regenerativa y un colectivo de dev pueden comerciar sin que ninguno adopte la moneda del otro. FRS monitorea el puente en busca de anomalías.',
  },
  {
    fase: 'Fase 3 — Capa de interoperabilidad',
    periodo: '2027-2028',
    accion:
      'Los marcos legales se ponen al día. Los principios OAD se codifican en estatutos cooperativos. El ITC se reconoce como unidad válida para contratos bilaterales. Los gobiernos nacionales empiezan a notar — algunos intentarán suprimir (tipos D.T.), otros cooptar (tipos UE), la mayoría ignorará.',
  },
  {
    fase: 'Fase 4 — Presión sistémica',
    periodo: '2028+',
    accion:
      'A medida que las islas crecen, aumenta la presión sobre los sistemas financieros legacy. No revolución — erosión. Cuando el 10 % del comercio agrícola de una región usa ITC y el 30 % del trabajo freelance de dev se liquida en ITC, el dólar sigue siendo unidad de cuenta pero el ITC es unidad de liquidación. Así es como el euro reemplazó monedas nacionales en la UE — no por decreto, por erosión práctica.',
  },
];

export interface ProblemaDT {
  mecanismo: string;
  defensaIntegral: string;
}

export const PROBLEMA_DT: ProblemaDT[] = [
  {
    mecanismo:
      'Supresión del dólar funciona mediante: cortar acceso bancario, restringir liquidación transfronteriza, amenazar contrapartes. Todo requiere que el objetivo esté dentro del sistema del dólar.',
    defensaIntegral:
      'El ITC no requiere banca en dólares. Dos nodos intercambian ITC directamente. El dólar solo entra cuando alguien quiere salir del ITC a moneda local — una transacción, no el modo principal. No se puede sancionar una relación que nunca toca tu sistema. Bitcoin intentó resolver esto pero falló porque aún requiere intercambio a rails legacy para la mayoría de casos de uso. El ITC no.',
  },
];

export interface ReferenciaUNTP {
  tipo: string;
  evaluacion: string;
}

export const REFERENCIA_UNTP: ReferenciaUNTP[] = [
  {
    tipo: 'UNTP (United Nations Transparent Protocol)',
    evaluacion:
      'Enfoque top-down — intentar hacer transparentes instrumentos financieros existentes. Loable, pero estructuralmente limitado. No se puede arreglar un sistema comprometido desde dentro del sistema. Integral es bottom-up: construir la alternativa, dejar que el sistema legacy se vuelva irrelevante.',
  },
];

/* =====================================================================
   5. CONFERENCIA BCCA 2026
   ===================================================================== */

export interface ConferenciaBCCA {
  nombre: string;
  indice: string;
  fechas: string;
  fechaEnvioPapeles: string;
  fechaAceptacion: string;
  fechaCamaraLista: string;
  fechaConferencia: string;
  formatos: string[];
  nivel: string;
  simpson: string[];
}

export const BCCA_2026: ConferenciaBCCA = {
  nombre: 'International Conference on Blockchain Computing and Applications (BCCA 2026)',
  indice: 'IEEE-indexed (IEEE Xplore + dblp + Scopus)',
  fechas: '16-20 de noviembre de 2026',
  fechaEnvioPapeles: '31 de mayo de 2026 (EXTENDIDO — ya pasado)',
  fechaAceptacion: '30 de junio de 2026',
  fechaCamaraLista: '30 de julio de 2026',
  fechaConferencia: '16-20 de noviembre de 2026',
  formatos: ['long (7-8pp)', 'short (5-6pp)', 'SoK (10-15pp)', 'poster (1-2pp)'],
  nivel:
    'No top-tier como IEEE S&P o CCS. Publicación IEEE indexada con revisión por pares real. Más aplicada que teórica — buena para papers de sistemas. Indexado en IEEE Xplore = moneda de citación para académicos.',
  simpson: [
    'Post-quantum blockchain dominará la pista de cripto/seguridad — la mayoría implementaciones de juguete, no análisis de producción.',
    'Agentic AI + blockchain = simposio más sobresuscrito. Calidad variará de brillante a basura.',
    'Token engineering / gobernanza DAO atraerá trabajo económico serio. La multitud DeFi ha madurado. Diseño de mecanismos riguroso mezclado con hype especulativo.',
    'Green computing / blockchain sostenible — mayormente greenwashing. Análisis de energía PoS vs PoW está resuelto. Nuevos envios pivotean a "entrenamiento de IA sostenible en blockchain".',
    'Interoperabilidad Web3 — pista más interesante para nuestro trabajo. Puentes entre cadenas, L2 rollups, abstracción de wallet. La ratio ingeniería real/especulación mejora.',
  ],
};

export interface JugadaBCCA {
  id: string;
  nombre: string;
  descripcion: string;
  desafio: string;
}

export const JUGADAS_BCCA: JugadaBCCA[] = [
  {
    id: 'J1',
    nombre: 'Token Engineering / DAO Governance',
    descripcion:
      'La arquitectura OAD/ITC/COS/FRS mapea directamente a este simposio. Paper titulado "Federated Mutual Credit as Post-Monetary Infrastructure: An Operational Architecture" — diseño de mecanismos técnico, no defensa. La conferencia quiere token engineering riguroso.',
    desafio:
      'El plazo de envío de papeles acaba de pasar (31 de mayo). Verificar si aceptan envíos tardíos o mirar el próximo ciclo.',
  },
  {
    id: 'J2',
    nombre: 'Post-Quantum Blockchain / Zero-Trust Web3',
    descripcion:
      'La resistencia estructural a captura de Integral (separación OAD/FRS/COS/ITC) mapea a afirmaciones de arquitectura zero-trust. Análisis formal de por qué el crédito mutuo federado es estructuralmente insuprimible comparado con sistemas denominados en dólares — enmarcado como análisis de seguridad.',
    desafio: 'Ninguno específico.',
  },
  {
    id: 'J3',
    nombre: 'Mapear el paisaje, no publicar',
    descripcion:
      'BCCA 2026 es útil como sensor. Asistir virtual o presencialmente, mapear lo que el mundo académico blockchain considera novedoso, comparar con lo que el dark factory ya envía. La brecha entre novedad académica e implementación en producción es donde operamos.',
    desafio: 'Ninguno específico.',
  },
];

/* =====================================================================
   6. COMPANY OS DE IAN TAIREA — IA AGENTE PARA PEQUEÑAS EMPRESAS
   ===================================================================== */

export interface OfertaCompanyOS {
  autor: string;
  producto: string;
  funcionalidades: string[];
  clientePrimer: string;
  precio: string;
  modeloSocio: string;
  divisionIngresos: string;
  hosting: string;
  ejemplosUso: string[];
}

export const OFERTA_COMPANY_OS: OfertaCompanyOS = {
  autor: 'Ian Tairea',
  producto: 'Company OS (sistema operativo de empresa)',
  funcionalidades: [
    'Gestión de anuncios en redes sociales',
    'Contenido',
    'Sitio web',
    'Captación de clientes (lead gen)',
    'CRM',
    'Facturación (invoicing)',
    'Integraciones con plataformas existentes del cliente',
  ],
  clientePrimer: 'Un electricista, pagando $1000/mes',
  precio: '$1000/mes (ejemplo: un lead que el sistema trae cubre la tarifa)',
  modeloSocio:
    'Socios venden el sistema a negocios locales/oficios en su región. El socio gestiona la relación, Ian gestiona la tecnología.',
  divisionIngresos: '50/50 — $500 cada uno por mes en el ejemplo del electricista',
  hosting:
    'Corre en Claude Code sobre un VPS siempre encendido (no localmente hospedado por el cliente)',
  ejemplosUso: [
    'Electricista: 1-5 leads al mes valen $1000/mes',
    'Lavandería en seco: negocios con mucha ropa de empleados a lavar cada semana/mes',
  ],
};

/* =====================================================================
   7. ORIGEN DEL PROFIT + USER OWNERSHIP / VESTING DE TIERRA
   ===================================================================== */

export interface TeoriaProfit {
  autor: string;
  tesis: string;
  ejemplo: string;
  implicacion: string;
  fuente: string;
}

export const TEORIA_PROFIT: TeoriaProfit = {
  autor: 'Lord AGNUcius',
  tesis:
    'El Profit desaparece cuando el Usuario de un producto posee las Fuentes materiales de ese producto (árboles, tierra, derechos de agua) y acepta el producto mismo como "retorno natural de la inversión".',
  ejemplo:
    'El dueño solitario de un solo árbol posee la fruta antes de que sea una flor. No puede comprar esa fruta de sí mismo, por lo que el precio que paga como Usuario son simplemente los costos que ya pagó como Dueño, y el Profit es indefinido.',
  implicacion:
    'Parte del origen del Profit es la falta de propiedad del Usuario sobre los Medios Materiales de Producción.',
  fuente: 'https://wiki.p2pfoundation.net/User_Ownership',
};

export interface ModeloVestingTierra {
  problema: string;
  solucion: string;
  mecanismo: string;
  objetivo: string;
}

export const MODELO_VESTING_TIERRA: ModeloVestingTierra = {
  problema:
    'Comunidades regenerativas luchan por atraer trabajadores. Como WWOOF.net, los trabajadores normalmente no reciben salarios y no pagan alquiler — el valor del Trabajo "cancela" el valor del Alquiler. Pero esos trabajadores nunca ganan propiedad de la tierra y quedan para siempre trabajando para los dueños actuales.',
  solucion:
    'Atraer trabajadores dedicados distribuyendo lentamente la propiedad de la tierra mientras trabajan para construir y mantener las cadenas de suministro localizadas que necesitan para sobrevivir.',
  mecanismo:
    'Usted será dueño de su hogar para nunca pagar Alquiler. Co-posdrá cadenas de suministro para nunca pagar Profit. Durante la ventana de vesting (5-10 años), se sugiere que cada trabajador Producirá un excedente que se vende con Profit para pagar a inversores financieros.',
  objetivo:
    'Hacer que el Profit interno se acerque a cero para bienes y servicios predecibles, mientras el Profit recaudado de "Turistas" (compradores del excedente) se use para pagar inversores financieros, escalar operaciones e incrementar la integración vertical.',
};

export interface ComunidadRegenerativaAplicacion {
  area: string;
  aplicacion: string;
}

export const APLICACION_COMUNIDAD_REGENERATIVA: ComunidadRegenerativaAplicacion[] = [
  {
    area: 'Atracción de trabajadores',
    aplicacion:
      'Distribuir propiedad de tierra a trabajadores a cambio de construir cadenas de suministro locales. Vesting de 5-10 años.',
  },
  {
    area: 'Cero Profit interno',
    aplicacion:
      'Profit de bienes predecibles → cero; Profit de turistas/excedente → inversores, escalamiento, integración vertical.',
  },
  {
    area: 'Soberanía',
    combinacion: 'User Ownership + ITC (no transferible, decae) + OAD (gobernanza ejecutable) + FRS (detección anomalías)',
  },
];

/* =====================================================================
   8. RESUMEN EJECUTIVO DE LA ASIMILACIÓN
   ===================================================================== */

export interface ResumenAsimilacion {
  modulos: number;
  zonasJardin: number;
  cronogramaSucesion: number;
  guiasPawpaw: number;
  horariosPoda: number;
  celdasSoberania: number;
  criticaDPP: number;
  alternativasOAE: number;
  resolucionesDPP: number;
  definicionComercio: boolean;
  corrupciones: number;
  subsistemasIntegral: number;
  defensasCaptura: number;
  pasosValidacion: number;
  fasesDominio: number;
  problemaDT: number;
  referenciaUNTP: number;
  bccaSimpson: number;
  jugadasBCCA: number;
  ofertaCompanyOS: boolean;
  teoriaProfit: boolean;
  modeloVestingTierra: boolean;
}

export function resumenAsimilacion(): ResumenAsimilacion {
  return {
    modulos: 1,
    zonasJardin: ZONAS_JARDIN_FORESTAL.length,
    cronogramaSucesion: CRONOGRAMA_SUCESION.length,
    guiasPawpaw: GUILD_PAWPAW.length,
    horariosPoda: HORARIO_PODA.length,
    celdasSoberania: SOVEREIGNTY_HUB.totalCeldas,
    criticaDPP: CRITICA_DPP.length,
    alternativasOAE: ALTERNATIVA_OAE.length,
    resolucionesDPP: RESOLUCION_DPP.length,
    definicionComercio: true,
    corrupciones: CORRUPCION_SISTEMA.length,
    subsistemasIntegral: SUBSISTEMAS_INTEGRAL.length,
    defensasCaptura: DEFENSA_CAPTURA.length,
    pasosValidacion: PASOS_VALIDACION.length,
    fasesDominio: FASES_DOMINIO.length,
    problemaDT: PROBLEMA_DT.length,
    referenciaUNTP: REFERENCIA_UNTP.length,
    bccaSimpson: BCCA_2026.simpson.length,
    jugadasBCCA: JUGADAS_BCCA.length,
    ofertaCompanyOS: true,
    teoriaProfit: true,
    modeloVestingTierra: true,
  };
}
