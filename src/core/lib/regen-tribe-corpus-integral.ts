// src/core/lib/regen-tribe-corpus-integral.ts
// Corpus asimilado: REGEN Tribe + Integral Cooperative Economy + Civilizational Rebuild
// Síntesis arquitectónica de documentos propios (Telegram Regen Tribe, análisis Genesis,
// 10-tier taxonomy, Farmers IoT Toolkit, FATE/SCOPs, POMDP, network parity, economic
// displacement, supply chain reconstruction). No copia código fuente de terceros.
// TypeScript puro, cero dependencias npm nuevas (fetch built-in Node 18+).

/* =====================================================================
   1. TIPOS Y DOMINIOS DEL CORPUS
   ===================================================================== */

/** Escala de producción (Regen Tribe Manufacturing Domain Map). */
export type EscalaProduccion = 1 | 2 | 3 | 4 | 5;

export interface CapacidadFabricacion {
  dominio: string;
  escala: EscalaProduccion;
  disponible: string[];
  requiereEscalaSuperior: string[];
  imposibleSinCivilizacion: string[];
}

/** Nivel del 10-tier taxonomy de valor real. */
export type NivelValor = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

interface Actividad {
  nombre: string;
  nivel: NivelValor;
  descripcion: string;
}

/** Resultado de puntuación Pareto (actividades de ingreso regenerativo). */
export interface ActividadPuntuada {
  id: string;
  nombre: string;
  alineacionRegenerativa: number; // -10 a +10
  ingresoPotencial: number; // 0 a 10
  accesibilidad: number; // 0 a 10
  intensidadTiempo: number; // 0 a 10 (menor = mejor)
  costoInicio: number; // 0 a 10 (menor = mejor)
  escalabilidad: number; // 0 a 10
  puntuacionPareto: number; // 0 a 10
  cuadrante: 'GOLD' | 'SILVER' | 'BRONZE' | 'CUT';
}

/** Nodo de red federada (Network Parity Hypothesis). */
export interface NodoRed {
  id: string;
  nombre: string;
  especializacion: string[];
  diseñosOAD: number;
  habitantes: number;
  federado: boolean;
}

/* =====================================================================
   2. CAPACIDAD DE FABRICACIÓN POR DOMINIO Y ESCALA
   ===================================================================== */

export const CAPACIDAD_FABRICACION: CapacidadFabricacion[] = [
  {
    dominio: 'metales',
    escala: 1,
    disponible: [
      'Recolección y uso de chatarra metálica',
      'Forja de hierro forjado (forja de carbón + yunque)',
      'Fundición de plomo, estaño, zinc, aluminio (crisol + horno de carbón)',
      'Herramientas simples: cuchillos, cinceles, cabezas de hacha, arados',
      'Tratamiento térmico de herramientas de acero al carbono',
      'Moldes simples para fundición en arena'
    ],
    requiereEscalaSuperior: [
      'Bloomery para fundir mineral de hierro (escala 3)',
      'Horno de crisol para acero (escala 3)'
    ],
    imposibleSinCivilizacion: [
      'Insertos de corte de tungsteno',
      'Imanes de tierras raras',
      'Chips de silicio',
      'Cable de fibra óptica',
      'Superaleaciones'
    ]
  },
  {
    dominio: 'metales',
    escala: 3,
    disponible: [
      'Bloomery para fundir mineral de hierro',
      'Horno de crisol para producción de acero',
      'Torno, fresadora, taladradora, amoladora',
      'Tratamiento térmico con perfiles de dureza específicos',
      'Hierro fundido',
      'Acero básico (carbonización de hierro en crisol sellado)',
      'Forja de artículos grandes (martillo mecánico o prensa hidráulica)'
    ],
    requiereEscalaSuperior: [
      'Acero inoxidable (adición controlada de cromo y níquel)',
      'Acero para herramientas (aleación precisa + tratamiento térmico + control de calidad)',
      'Aluminio (proceso Bayer + electrólisis Hall-Héroult a 900°C+)',
      'Precisión en fundiciones, laminación, estirado de alambre, hornos de inducción',
      'Recubrimientos duros (cromado, nitruro de titanio, DLC)',
      'Rodamientos de precisión'
    ],
    imposibleSinCivilizacion: []
  },
  {
    dominio: 'ceramica_y_vidrio',
    escala: 1,
    disponible: [
      'Cerámica de barro (arcilla + horno de leña a 900°C)',
      'Ladrillos y tejas',
      'Filtros cerámicos simples',
      'Mortero de cal básico',
      'Cocción de cerámica a baja temperatura'
    ],
    requiereEscalaSuperior: [
      'Gres y porcelana (horno a 1300°C)',
      'Vidrio (horno de vidrio a 1100°C+)',
      'Refractarios de arcilla refractaria',
      'Ruedas de rectificado',
      'Aisladores eléctricos'
    ],
    imposibleSinCivilizacion: []
  },
  {
    dominio: 'ceramica_y_vidrio',
    escala: 4,
    disponible: [],
    requiereEscalaSuperior: [],
    imposibleSinCivilizacion: [
      'Vidrio óptico (lentes, prismas)',
      'Fibras de vidrio para aislamiento o fibra óptica',
      'Vidrio borosilicato',
      'Herramientas de corte cerámicas',
      'Cerámicas piezoeléctricas',
      'Rodamientos cerámicos'
    ]
  },
  {
    dominio: 'polimeros',
    escala: 1,
    disponible: [
      'Polímeros naturales: madera, papel, cartón, algodón, cuero, cuerno, hueso, caucho (látex natural)',
      'Compuestos simples: contrachapado, glulam, tablero de fibra',
      'Compuestos de fibra natural: cáñamo + resina',
      'Pez de abedul (adhesivo arqueológico)',
      'Pez de resina de pino (impermeabilización, adhesivo)',
      'Herramientas de hueso'
    ],
    requiereEscalaSuperior: [
      'Extrusión de plásticos reciclados',
      'Moldeo por inyección de piezas simples',
      'Bioplasticos: PLA de almidón de maíz fermentado',
      'Vulcanización de caucho natural',
      'Epoxi de derivados de aceite vegetal',
      'Adhesivos simples de fuentes naturales',
      'Resina de poliéster',
      'Película de plástico de LDPE reciclado'
    ],
    imposibleSinCivilizacion: []
  },
  {
    dominio: 'polimeros',
    escala: 4,
    disponible: [],
    requiereEscalaSuperior: [],
    imposibleSinCivilizacion: [
      'Termoplásticos vírgenes (PE, PP, PS, PVC, PET)',
      'Plásticos de ingeniería (Nylon, POM, PEEK)',
      'Polímeros de alto rendimiento (PTFE/Teflón, PVDF)',
      'Caucho de silicona',
      'Poliuretano',
      'Compuestos de fibra de carbono',
      'Microprocesadores',
      'Pantallas LCD',
      'Materiales OLED',
      'Adhesivos avanzados (cianoacrilato, epoxis estructurales)',
      'Fotorresisto para litografía'
    ]
  },
  {
    dominio: 'textiles',
    escala: 1,
    disponible: [
      'Cultivo de algodón, lino, cáñamo (con semillas)',
      'Procesamiento de fibra: retado, rotura, desganado, peinado',
      'Hilar fibra en hilo (huso o rueca)',
      'Tejer tela (telar manual)',
      'Tejido de punto',
      'Tinte con tintes naturales (cáscara de cebolla, añil, nogal)',
      'Fieltro (lana + humedad + agitación)',
      'Curtido de cuero (cerebro o corteza)',
      'Cuerda y cordaje'
    ],
    requiereEscalaSuperior: [
      'Tejer con telar eléctrico',
      'Rueca o bastidor pequeño para producción de hilo',
      'Teñido industrial',
      'Apaleado, repasado y acabado textil',
      'Tintes sintéticos (algunos)',
      'Textiles no tejidos',
      'Lavado y procesamiento de lana',
      'Alfombras y tapetes'
    ],
    imposibleSinCivilizacion: []
  },
  {
    dominio: 'textiles',
    escala: 4,
    disponible: [],
    requiereEscalaSuperior: [],
    imposibleSinCivilizacion: [
      'Fibras sintéticas: nailon, poliéster, acrílico, spandex',
      'Fibras aramida (Kevlar)',
      'Fibra de carbono',
      'Membranas impermeables transpirables (tipo Gore-Tex)',
      'Tratamientos antimicrobianos textiles'
    ]
  },
  {
    dominio: 'electronica',
    escala: 1,
    disponible: [
      'Uso de dispositivos eléctricos simples',
      'Mantenimiento y reparación de equipos básicos',
      'Soldadura y desoldadura de componentes',
      'Cableado de edificios',
      'Circuitos simples a partir de componentes discretos',
      'Uso de baterías (primarias y secundarias)',
      'Dispositivos solares pequeños',
      'Antenas simples'
    ],
    requiereEscalaSuperior: [
      'Fabricación de PCB simples (fresado CNC o transferencia + grabado)',
      'Ensamblaje de componentes de orificio pasante y montaje superficial',
      'Bobinado de transformadores e inductores',
      'Fuentes de poder: lineales y conmutadoras básicas',
      'Fabricación de cajas (chapa metálica)',
      'Pruebas y certificación de ensamblajes',
      'Producción de alambre y cable',
      'Motores y generadores (con capacidad de rebobinado)',
      'Baterías de plomo-ácido',
      'Receptores y transmisores de radio simples'
    ],
    imposibleSinCivilizacion: []
  },
  {
    dominio: 'electronica',
    escala: 4,
    disponible: [],
    requiereEscalaSuperior: [],
    imposibleSinCivilizacion: [
      'Dispositivos semiconductores: transistores, diodos, ICs',
      'LEDs',
      'Pantallas LCD',
      'Sensores: acelerómetros, giroscopios, magnetómetros, sensores de presión (MEMS)',
      'Microprocesadores y chips de memoria',
      'Conectores de precisión, componentes de RF de alta frecuencia',
      'Baterías de ion-litio, polímero de litio',
      'Células solares'
    ]
  },
  {
    dominio: 'productos_quimicos',
    escala: 1,
    disponible: [
      'Jabón (liza de ceniza de madera + grasa animal)',
      'Carbón (pirólisis de madera)',
      'Pez y alquitrán (de resina de pino o madera)',
      'Liza de ceniza',
      'Cal (piedra caliza quemada en horno simple)',
      'Sal (evaporación de agua de mar)',
      'Pigmentos básicos (de tierra, plantas)',
      'Vinagre (fermentación de jugo de fruta)',
      'Alcohol (fermentación + destilación simple)',
      'Compuestos de limpieza básicos (soda de lavado, bicarbonato de fuentes naturales)'
    ],
    requiereEscalaSuperior: [
      'Biodiésel (transesterificación con NaOH + metanol + aceite vegetal)',
      'Alcohol destilado (alambique de columna de reflujo)',
      'Jabón con ratios adecuados de liza + grasa, aceites esenciales',
      'Nitratos para fertilizante (descomposición controlada)',
      'Ácido clorhídrico (de sal + ácido sulfúrico)',
      'Ácido sulfúrico (de sulfato de hierro + destilación por calor — concentración limitada)',
      'Acetona (de acetato de calcio por destilación en seco)',
      'Carbón activado',
      'Tinturas y pinturas básicas',
      'Productos de limpieza (con saponificación + pruebas)'
    ],
    imposibleSinCivilizacion: []
  },
  {
    dominio: 'productos_quimicos',
    escala: 4,
    disponible: [],
    requiereEscalaSuperior: [],
    imposibleSinCivilizacion: [
      'Ácidos concentrados',
      'Amoníaco (proceso Haber-Bosch: 200 atm, 500°C, catalizador de hierro)',
      'Fertilizantes sintéticos: urea, nitrato de amonio, DAP, MAP',
      'Derivados del petróleo: gasolina, diésel, queroseno',
      'Solventes industriales: MEK, tolueno, xileno',
      'Todos los plásticos sintéticos',
      'Tintes y pigmentos sintéticos, compuestos farmacéuticos',
      'Explosivos: TNT, RDX, PETN',
      'Fluoroquímicos: PTFE, refrigerantes'
    ]
  },
  {
    dominio: 'energia_y_combustibles',
    escala: 1,
    disponible: [
      'Leña (hacha + sierra)',
      'Carbón (TLUD o horno)',
      'Combustible de alcohol (alambique simple)',
      'Energía humana (generador de bicicleta)',
      'Energía animal (animales de tiro)',
      'Solar térmico (colección pasiva + almacenamiento)',
      'Ventilación mecánica (bomba de agua eólica mecánica)'
    ],
    requiereEscalaSuperior: [
      'Biodiésel (de aceite vegetal usado)',
      'Gas de productor (gasificación de biomasa)',
      'Biogás (digestión anaeróbica)',
      'Combustible de alcohol (de fermentación de azúcar/almidón + destilación)',
      'Solar PV (ensamblado a partir de células compradas + encapsulado)',
      'Turbina eólica (con generador comprado + palas fabricadas)',
      'Pequeña hidroeléctrica (con turbina comprada + obras civiles)',
      'Baterías de plomo-ácido (de placas rescatadas o compradas)',
      'Almacenamiento mecánico: hidroeléctrica de bombeo, volante de inercia, aire comprimido'
    ],
    imposibleSinCivilizacion: []
  },
  {
    dominio: 'energia_y_combustibles',
    escala: 4,
    disponible: [],
    requiereEscalaSuperior: [],
    imposibleSinCivilizacion: [
      'Gasolina y diésel (requiere refinación de petróleo)',
      'Combustible de avión y propelentes de cohetes',
      'Combustible nuclear (extracción de uranio + enriquecimiento + fabricación de combustible)',
      'Hidrógeno (para uso en pila de combustible — electrólisis o reformado + purificación)',
      'Litio refinado para baterías (procesamiento de mineral + electrólisis)',
      'Uranio y plutonio para energía nuclear'
    ]
  },
  {
    dominio: 'procesamiento_de_alimentos',
    escala: 1,
    disponible: [
      'Molienda (molino manual)',
      'Horneado (horno de leña)',
      'Fermentación: pan, yogur, queso, vinagre, encurtidos, chucrut, kimchi, miso, tempeh, salsa de soja, vino, cerveza',
      'Secado (secado al sol, ahumado, curado con sal)',
      'Salado y ahumado',
      'Enlatado a presión (olla a presión)',
      'Almacenamiento en cámara fresca (root cellaring)',
      'Derretir grasa: manteca de cerdo, sebo, mantequilla',
      'Producción de azúcar: jarabe de arce, jugo de caña, procesamiento de miel'
    ],
    requiereEscalaSuperior: [
      'Molienda de granos (molino comercial)',
      'Prensado de aceite (prensa expeller)',
      'Fermentación a gran escala (con recipientes de fermentación controlados)',
      'Deshidratación (secadoras mecánicas)',
      'Refrigeración (sistemas de compresor)',
      'Liofilización (cámara de vacío + calor)',
      'Procesamiento térmico (pasteurización, esterilización)'
    ],
    imposibleSinCivilizacion: []
  }
];

/* =====================================================================
   3. GRÁFO DE DEPENDENCIA DE CADENA DE SUMINISTRO (resumen honesto)
   ===================================================================== */

export interface DependenciaTecnologia {
  tecnologia: string;
  sePuedeFabricarComunidad: string[];
  debeComprarse: string[];
  evaluacionHonesta: string;
}

export const DEPENDENCIAS_CADENA_SUMINISTRO: DependenciaTecnologia[] = [
  {
    tecnologia: 'Sistema fotovoltaico solar',
    sePuedeFabricarComunidad: [
      'Estructuras de montaje (acero o madera)',
      'Cableado (cable de cobre, si se puede obtener o reciclar)',
      'Cajas básicas y cajas de derivación',
      'Cimientos de concreto'
    ],
    debeComprarse: [
      'Paneles solares (requieren silicio de grado semiconductor + fabricación)',
      'Controladores de carga (requieren fabricación de electrónica)',
      'Baterías: litio o plomo-ácido (requieren fabricación industrial)',
      'Inversores (requieren fabricación de electrónica)',
      'Cables y conectores'
    ],
    evaluacionHonesta: 'Los sistemas solares requieren compra continua de componentes clave. Se pueden mantener e instalar, pero no fabricar.'
  },
  {
    tecnologia: 'Turbina eólica',
    sePuedeFabricarComunidad: [
      'Álabes (madera, fibra de vidrio o fibra de carbono, si se puede obtener fibra)',
      'Estructura de torre (acero o madera)',
      'Cimientos (concreto)',
      'Mecanismo de guiñada (con piezas mecanizadas)',
      'Acoplamientos y conexiones mecánicas'
    ],
    debeComprarse: [
      'Generador (requiere fabricación electromagnética)',
      'Rodamientos (requieren fabricación de precisión)',
      'Electrónica de control (requiere fabricación)',
      'Caja de cambios (requiere mecanizado de precisión + tratamiento térmico)'
    ],
    evaluacionHonesta: 'Componentes críticos (generador, rodamientos, electrónica, caja de cambios) deben comprarse.'
  },
  {
    tecnologia: 'Tractor y equipos mecánicos',
    sePuedeFabricarComunidad: [
      'Implementos simples: arados, rastras, cultivadores',
      'Estructuras y mangos de madera',
      'Reparaciones básicas de equipos existentes',
      'Pasadores de corte y piezas simples de repuesto',
      'Enganches y acoplamientos'
    ],
    debeComprarse: [
      'Bloque de motor y componentes internos (fundición de precisión + mecanizado)',
      'Componentes de transmisión (mecanizado de precisión + tratamiento térmico)',
      'Hidráulica: cilindros, bombas, válvulas',
      'Rodamientos de todo tipo',
      'Sellos y empaques',
      'Componentes eléctricos: arranque, alternador, arnés de cableado',
      'Llantas (fabricación de caucho + vulcanización)'
    ],
    evaluacionHonesta: 'El motor, transmisión, hidráulica, rodamientos y llantas requieren cadena de suministro industrial.'
  },
  {
    tecnologia: 'Computadora y electrónica',
    sePuedeFabricarComunidad: [
      'Cajas y gabinetes (madera, metal, plástico)',
      'Arneses de cableado y cables',
      'PCB simples (con grabado)',
      'Transformadores e inductores (con bobinado)',
      'Sensores básicos (construcción simple)',
      'Antenas (de alambre, tubo, elementos)'
    ],
    debeComprarse: [
      'Dispositivos semiconductores: todo IC, transistor, diodo',
      'Pantallas (LCD, LED)',
      'Memoria (requiere fabricación de semiconductores)',
      'Conectores y interruptores',
      'Motores (imán + bobinado)',
      'Baterías',
      'La mayoría de sensores (tecnología MEMS o de semiconductores)'
    ],
    evaluacionHonesta: 'Todo dispositivo semiconductor debe comprarse; no es fabricable localmente sin civilización industrial.'
  }
];

/* =====================================================================
   4. MARCO INTEGRAL APLICADO A RESTRICCIONES DE FABRICACIÓN
   ===================================================================== */

export interface DecisionFabricacion {
  sePuedeHacer: boolean;
  deberiaHacerseOCcomprarse: 'hacer' | 'comprar_stock' | 'disenar_alrededor';
  stockpileJustificado: boolean;
  nivelesSubstitucion: string[];
}

export const DECISION_FABRICACION: DecisionFabricacion[] = [
  {
    sePuedeHacer: true,
    deberiaHacerseOCcomprarse: 'hacer',
    stockpileJustificado: false,
    nivelesSubstitucion: ['Mismo material, diferente forma', 'Diferente material, misma función']
  },
  {
    sePuedeHacer: false,
    deberiaHacerseOCcomprarse: 'comprar_stock',
    stockpileJustificado: true,
    nivelesSubstitucion: ['Diferente enfoque, misma función', 'Aceptar función reducida', 'Hacer sin ello']
  },
  {
    sePuedeHacer: false,
    deberiaHacerseOCcomprarse: 'disenar_alrededor',
    stockpileJustificado: false,
    nivelesSubstitucion: ['Diferente función, llena el vacío', 'Hacer sin ello']
  }
];

/* =====================================================================
   5. RESUMEN HONESTO: CATEGORÍAS A / B / C
   ===================================================================== */

export interface CategoriaFabricacion {
  letra: 'A' | 'B' | 'C';
  nombre: string;
  hacer: string[];
  comprar: string[];
  disenarAlrededor: string[];
}

export const CATEGORIAS_FABRICACION: CategoriaFabricacion[] = [
  {
    letra: 'A',
    nombre: 'Hacer localmente',
    hacer: [
      'Todo lo de escala artesanal',
      'Procesamiento de alimentos',
      'Metales básicos',
      'Cerámicas',
      'Textiles',
      'Carpintería',
      'Biodiésel',
      'Biogás',
      'Combustible de alcohol',
      'Herramientas manuales',
      'Máquinas simples'
    ],
    comprar: [],
    disenarAlrededor: []
  },
  {
    letra: 'B',
    nombre: 'Stockpilear intensivamente',
    hacer: [],
    comprar: [
      'Componentes electrónicos',
      'Piezas de precisión',
      'Materias primas químicas',
      'Lubricantes especializados',
      'Suministros médicos'
    ],
    disenarAlrededor: []
  },
  {
    letra: 'C',
    nombre: 'Diseñar alrededor',
    hacer: [],
    comprar: [],
    disenarAlrededor: [
      'Cualquier cosa que requiera semiconductores',
      'Elementos de tierras raras',
      'Óptica de precisión',
      'Polímeros sintéticos',
      'Derivados del petróleo'
    ]
  }
];

/* =====================================================================
   6. TAXONOMÍA DE VALOR (10 NIVELES)
   ===================================================================== */

export const TAXONOMIA_VALOR: Actividad[] = [
  { nombre: 'Cultivo de alimentos', nivel: 1, descripcion: 'Ingesta calórica. Irreducible.' },
  { nombre: 'Cocción de alimentos', nivel: 1, descripcion: 'Disponibilidad biológica, seguridad.' },
  { nombre: 'Agua: obtención y tratamiento', nivel: 1, descripcion: 'Hidratación, evitación de patógenos.' },
  { nombre: 'Construcción y mantenimiento de refugio', nivel: 1, descripcion: 'Regulación térmica, protección contra depredadores.' },
  { nombre: 'Vestimenta / adaptación térmica', nivel: 1, descripcion: 'Termorregulación.' },
  { nombre: 'Medicina de emergencia / cuidado de trauma', nivel: 1, descripcion: 'Supervivencia ante lesiones.' },
  { nombre: 'Defensa física', nivel: 1, descripcion: 'Seguridad inmediata.' },
  { nombre: 'Parto y cuidado del recién nacido', nivel: 1, descripcion: 'Reproducción, continuidad de la especie.' },
  { nombre: 'Gobernanza / toma de decisiones', nivel: 2, descripcion: 'Previene colapso de coordinación.' },
  { nombre: 'Ley y resolución de conflictos', nivel: 2, descripcion: 'Reduce violencia, habilita confianza.' },
  { nombre: 'Lenguaje y escritura', nivel: 2, descripcion: 'Memoria más allá de la vida individual.' },
  { nombre: 'Transmisión de conocimientos (educación)', nivel: 2, descripcion: 'Continuidad cultural.' },
  { nombre: 'Construcción y mantenimiento de infraestructura', nivel: 2, descripcion: 'Caminos, energía, agua, redes.' },
  { nombre: 'Comercio e intercambio', nivel: 2, descripcion: 'Especialización + abundancia.' },
  { nombre: 'Moneda / intercambio de valor', nivel: 2, descripcion: 'Habilita división del trabajo.' },
  { nombre: 'Crianza de hijos (más allá de la infancia)', nivel: 3, descripcion: 'Habilidades, valores, transmisión de lenguaje.' },
  { nombre: 'Cuidado de ancianos', nivel: 3, descripcion: 'Preservación de sabiduría, práctica de gratitud.' },
  { nombre: 'Trabajo emocional / mantenimiento de relaciones', nivel: 3, descripcion: 'Salud mental, cohesión comunitaria.' },
  { nombre: 'Descanso y sueño', nivel: 3, descripcion: 'Restauración cognitiva.' },
  { nombre: 'Trabajo terapéutico y de sanación (salud mental)', nivel: 3, descripcion: 'Procesamiento de trauma, adaptación.' },
  { nombre: 'Integración del duelo y la muerte', nivel: 3, descripcion: 'Reconocimiento de la mortalidad, significado.' },
  { nombre: 'Compartir comida y comensalidad', nivel: 3, descripcion: 'Construcción de confianza, normas de reciprocidad.' },
  { nombre: 'Mantenimiento cultural y ritual', nivel: 3, descripcion: 'Identidad, pertenencia, continuidad.' },
  { nombre: 'Ciencia e ingeniería aplicadas', nivel: 4, descripcion: 'Mejora de herramientas, resolución de problemas.' },
  { nombre: 'Medicina preventiva', nivel: 4, descripcion: 'Reducción de enfermedades antes de la crisis.' },
  { nombre: 'Ciencia ambiental y ecología', nivel: 4, descripcion: 'Comprensión de sistemas de los que dependemos.' },
  { nombre: 'Fabricación de herramientas e instrumentos', nivel: 4, descripcion: 'Multiplicación de capacidad física.' },
  { nombre: 'Sistemas matemáticos y lógicos', nivel: 4, descripcion: 'Pensamiento de precisión, modelado.' },
  { nombre: 'Reconocimiento de patrones y aprendizaje', nivel: 4, descripcion: 'Adaptación al cambio.' },
  { nombre: 'Cría de plantas y animales', nivel: 4, descripcion: 'Optimización genética para resiliencia.' },
  { nombre: 'Observación del clima y tiempo', nivel: 4, descripcion: 'Predicción, planificación.' },
  { nombre: 'Ciencia de materiales', nivel: 4, descripcion: 'Nuevas capacidades (vidrio, acero, concreto).' },
  { nombre: 'Arte que nombra lo innombrable', nivel: 5, descripcion: 'Articula experiencia antes de poder analizarla.' },
  { nombre: 'Práctica religiosa / espiritual genuina', nivel: 5, descripcion: 'Integración de la mortalidad, fundamento ético.' },
  { nombre: 'Filosofía y ética', nivel: 5, descripcion: '"¿Qué deberíamos hacer?" vs. "¿Qué funciona?"' },
  { nombre: 'Música y canto', nivel: 5, descripcion: 'Integración emocional, alegría colectiva.' },
  { nombre: 'Baile y movimiento', nivel: 5, descripcion: 'Integración cuerpo-mente, celebración.' },
  { nombre: 'Juego (no instrumental)', nivel: 5, descripcion: 'Exploración sin consecuencia, creatividad.' },
  { nombre: 'Poesía y literatura', nivel: 5, descripcion: 'Sabiduría comprimida, máquina de empatía.' },
  { nombre: 'Práctica de asombro y maravilla', nivel: 5, descripcion: 'Humildad, conexión a sistemas más grandes.' },
  { nombre: 'Integración de la muerte y el envejecimiento', nivel: 5, descripcion: 'Mortalidad como motivadora, no solo miedo.' },
  { nombre: 'Dirección y coordinación funcional', nivel: 6, descripcion: 'Hace coherente el trabajo distribuido.' },
  { nombre: 'Experiencia y especialización', nivel: 6, descripcion: 'Hace lo que los individuos no pueden solos.' },
  { nombre: 'Liderazgo', nivel: 6, descripcion: 'Apunta hacia bienes compartidos.' },
  { nombre: 'Estrategia', nivel: 6, descripcion: 'Asigna recursos hacia resultados.' },
  { nombre: 'Aseguramiento de calidad', nivel: 6, descripcion: 'Asegura que el trabajo cumpla necesidades reales.' },
  { nombre: 'Logística y cadena de suministro', nivel: 6, descripcion: 'Lleva las cosas correctas a los lugares correctos.' },
  { nombre: 'Moda y artículos de lujo', nivel: 7, descripcion: 'Más para ti significa menos visible para mí.' },
  { nombre: 'Celebridad y entretenimiento', nivel: 7, descripcion: 'La atención es finita.' },
  { nombre: 'Deportes competitivos (espectadores)', nivel: 7, descripcion: 'Solo un ganador.' },
  { nombre: 'Influencia en redes sociales', nivel: 7, descripcion: 'Estado relativo a otros.' },
  { nombre: 'Teatro político', nivel: 7, descripcion: 'Conflicto performático para entretenimiento.' },
  { nombre: 'Prestigio de credenciales académicas', nivel: 7, descripcion: 'Clasificación relativa en estándares arbitrarios.' },
  { nombre: 'Gastronomía y restaurantes', nivel: 7, descripcion: 'Desempeño social.' },
  { nombre: 'Especulación financiera', nivel: 8, descripcion: 'Apuesta a suma cero sobre el trabajo de otros.' },
  { nombre: 'Renta (tierra, IP, capital)', nivel: 8, descripcion: 'Cobrar por acceso a cosas no creadas por uno.' },
  { nombre: 'Marketing sin mejora del producto', nivel: 8, descripcion: 'Convencer a la gente de querer cosas que les dañan.' },
  { nombre: 'Lobby regulatorio', nivel: 8, descripcion: 'Bloquear reglas que reducirían la extracción.' },
  { nombre: 'Teatro de cumplimiento', nivel: 8, descripcion: 'Producir documentos que satisfacen formularios, no necesidades.' },
  { nombre: 'Comunicación corporativa interna', nivel: 8, descripcion: 'Trabajo creado para justificar existencia de gestión.' },
  { nombre: 'Spam y manipulación', nivel: 8, descripcion: 'Forzar atención sin consentimiento.' },
  { nombre: 'Telemarketing', nivel: 9, descripcion: 'Nadie quiere este contacto.' },
  { nombre: 'Producción de contenido spam', nivel: 9, descripcion: 'Escritura que nadie lee para indexación.' },
  { nombre: 'Boletines internos que nadie lee', nivel: 9, descripcion: 'Realizar comunicación organizacional.' },
  { nombre: 'Reuniones que no producen decisiones', nivel: 9, descripcion: 'Realizar coordinación.' },
  { nombre: 'Informes que nadie lee', nivel: 9, descripcion: 'Cumplir requisitos burocráticos.' },
  { nombre: 'Capas de gestión intermedia que no coordinan nada', nivel: 9, descripcion: 'Jerarquía que impide en lugar de habilitar.' },
  { nombre: 'Extracción de combustibles fósiles más allá de la capacidad de transición', nivel: 10, descripcion: 'Acumulación de CO2 atmosférico, bloqueo.' },
  { nombre: 'Agricultura industrial (agotadora de suelo)', nivel: 10, descripcion: 'Erosión, colapso de biodiversidad, agotamiento de aguas subterráneas.' },
  { nombre: 'Infraestructura de vigilancia para control', nivel: 10, descripcion: 'Efectos inhibidores, concentración de poder, colapso de la sociedad civil.' },
  { nombre: 'Producción de armas más allá de la disuasión', nivel: 10, descripcion: 'Fomenta carreras armamentistas, reduce el umbral de violencia.' },
  { nombre: 'Guerra contra las drogas y prohibición', nivel: 10, descripcion: 'Encarcelamiento masivo, empoderamiento del mercado negro.' },
  { nombre: 'Préstamos depredadores', nivel: 10, descripcion: 'Transferencia de riqueza de pobres a ricos.' },
  { nombre: 'Cercamiento de los bienes comunes', nivel: 10, descripcion: 'Elimina acceso a recursos compartidos.' },
  { nombre: 'Obsolescencia programada fabricada', nivel: 10, descripcion: 'Desperdicio de recursos, vertederos, minería para reemplazos.' },
  { nombre: 'Infraestructura de desinformación', nivel: 10, descripcion: 'Degrada el fundamento epistémico compartido.' },
  { nombre: 'Ecoblanqueo / teatro de sostenibilidad', nivel: 10, descripcion: 'Retrasa la transición real, captura a los críticos.' }
];

/* =====================================================================
   6b. VALIDACIÓN DE TIPO PARA ACTIVIDAD (frontera de tipo, sin costo en runtime)
   ===================================================================== */

export function validarNivelValor(nivel: number): nivel is NivelValor {
  return nivel >= 1 && nivel <= 10 && Number.isInteger(nivel);
}

/* =====================================================================
   7. CONSULTAS PURAS SOBRE EL CORPUS
   ===================================================================== */

export function listarDominios(): string[] {
  return [...new Set(CAPACIDAD_FABRICACION.map(c => c.dominio))].sort();
}

export function obtenerCapacidad(dominio: string, escala: EscalaProduccion): CapacidadFabricacion | undefined {
  return CAPACIDAD_FABRICACION.find(c => c.dominio === dominio && c.escala === escala);
}

export function fabricableLocalmente(dominio: string, escala: EscalaProduccion): boolean {
  const capa = obtenerCapacidad(dominio, escala);
  return !!capa && capa.disponible.length > 0;
}

export function listarImposiblesSinCivilizacion(): string[] {
  const set = new Set<string>();
  for (const c of CAPACIDAD_FABRICACION) {
    for (const item of c.imposibleSinCivilizacion) {
      set.add(item);
    }
  }
  return [...set].sort();
}

export function actividadesPorNivel(nivel: NivelValor): Actividad[] {
  return TAXONOMIA_VALOR.filter(a => a.nivel === nivel);
}

export function actividadesEssenciales(): Actividad[] {
  return TAXONOMIA_VALOR.filter(a => a.nivel <= 4);
}

export function actividadesDestructivas(): Actividad[] {
  return TAXONOMIA_VALOR.filter(a => a.nivel >= 10);
}

export function calcularPuntuacionPareto(
  alineacionRegenerativa: number,
  ingresoPotencial: number,
  accesibilidad: number,
  intensidadTiempo: number,
  costoInicio: number,
  escalabilidad: number
): ActividadPuntuada {
  const id = `pareto-${Date.now()}`;
  const puntuacion = (alineacionRegenerativa + 10) / 20 * 0.4 +
    ingresoPotencial / 10 * 0.2 +
    accesibilidad / 10 * 0.15 +
    (10 - intensidadTiempo) / 10 * 0.1 +
    (10 - costoInicio) / 10 * 0.1 +
    escalabilidad / 10 * 0.05;

  const cuadrante = puntuacion >= 0.75 ? 'GOLD' : puntuacion >= 0.5 ? 'SILVER' : puntuacion >= 0.25 ? 'BRONZE' : 'CUT';

  return {
    id,
    nombre: '',
    alineacionRegenerativa,
    ingresoPotencial,
    accesibilidad,
    intensidadTiempo,
    costoInicio,
    escalabilidad,
    puntuacionPareto: Math.round(puntuacion * 1000) / 1000,
    cuadrante
  };
}

/* =====================================================================
   8. NODOS DE RED FEDERADA (Network Parity)
   ===================================================================== */

export const NODOS_EJEMPLO: NodoRed[] = [
  { id: 'nodo-1', nombre: 'Nodo Aguascalientes', especializacion: ['agroforestería', 'captura de agua'], diseñosOAD: 1200, habitantes: 800, federado: true },
  { id: 'nodo-2', nombre: 'Nodo Oaxaca', especializacion: ['cerámica', 'textiles naturales'], diseñosOAD: 950, habitantes: 600, federado: true },
  { id: 'nodo-3', nombre: 'Nodo Yucatán', especializacion: ['meliponicultura', 'huerto maya'], diseñosOAD: 700, habitantes: 400, federado: false }
];

export function nodosFederados(): NodoRed[] {
  return NODOS_EJEMPLO.filter(n => n.federado);
}

export function totalDisenosOAD(): number {
  return NODOS_EJEMPLO.reduce((acc, n) => acc + n.diseñosOAD, 0);
}

/* =====================================================================
   9. PROTOCOLO DE DESPLAZAMIENTO ECONÓMICO (10 puntos — resumen)
   ===================================================================== */

export const PUNTOS_DESPLAZAMIENTO = [
  'Entrar en mercados no explotados primero (altos precios + baja calidad del sistema extractivo)',
  'Construir efectos de red antes que ingresos (priorizar conteo de nodos)',
  'Crear costos de cambio mediante integración comunitaria (el nodo es la comunidad, no solo el proveedor)',
  'Publicar brechas de resultados rigurosamente (FRS como marketing)',
  'Hacer visible el costo de la extracción (cuánto roba el sistema extractivo de por vida)',
  'Crear tuberías de conversión de propiedad (negocio → cooperativa de trabajadores)',
  'Establecer anclas geográficas (comunidades bandera como prueba de concepto)',
  'Construir infraestructura financiera antes que el producto (ledger ITC desde el día 1)',
  'Armar el bucle de retroalimentación (FRS mejora diseños OAD, creando ventaja compuesta)',
  'Hacer que la extracción sea improductiva (cuando <30% participa, los costos fijos del sistema extractivo superan el valor extraído)'
];

/* =====================================================================
   10. EXPORTACIÓN DE RESUMEN EJECUTIVO
   ===================================================================== */

export interface ResumenCorpus {
  dominiosFabricacion: number;
  tecnologiasCadenaSuministro: number;
  actividadesValor: number;
  actividadesEsenciales: number;
  actividadesDestructivas: number;
  puntosDesplazamiento: number;
  nodosFederados: number;
  totalDisenosOAD: number;
}

export function resumenCorpus(): ResumenCorpus {
  return {
    dominiosFabricacion: listarDominios().length,
    tecnologiasCadenaSuministro: DEPENDENCIAS_CADENA_SUMINISTRO.length,
    actividadesValor: TAXONOMIA_VALOR.length,
    actividadesEsenciales: actividadesEssenciales().length,
    actividadesDestructivas: actividadesDestructivas().length,
    puntosDesplazamiento: PUNTOS_DESPLAZAMIENTO.length,
    nodosFederados: nodosFederados().length,
    totalDisenosOAD: totalDisenosOAD()
  };
}
