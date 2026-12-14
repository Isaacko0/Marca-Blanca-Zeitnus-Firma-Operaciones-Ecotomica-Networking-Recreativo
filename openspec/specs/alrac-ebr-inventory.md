---
spec: alrac-ebr-inventory
version: 1.0.0
layer: 1
credoSet: C_EBR_Inventory
harmony: 0.85
kappa: 0.55
transducesFrom:
  - source: "EBR Teoría Completa — Inventario Global de Recursos (Cap 4.1)"
    functor: "F_EBR_Inventory"
  - source: "HSCSG v15 OS — TQ Ledger + Cergio (Capa 1)"
    functor: "F_HSCSG_Inventory"
  - source: "ARM — valueDual.ts + resource patterns"
    functor: "F_ARM_Inventory"
transducesTo:
  - target: "capa-1-contable-fisica/cergio/resource-inventory.ts"
    functor: "F_Inventory_TQ"
  - target: "capa-1-contable-fisica/cergio/ice-catalog.ts"
    functor: "F_Inventory_ICE"
  - target: "capa-0-epistemica/amid/sensor-network.ts"
    functor: "F_Inventory_Sensors"
  - target: "src/core/lib/credoSet.ts (registro C_EBR_Inventory)"
    functor: "F_Inventory_Credo"
  - target: "openspec/specs/alrac-9-fronteras.md (κ per recurso)"
    functor: "F_Inventory_Planetary"
verification:
  mental: "typescript types compile + no circular deps + openspec validate + incapacidadDeclarada[] en spec"
  simulation: "fast-check property tests: sensor data → inventory update → TQ balance consistency (1000+ iter)"
  laboratory: "deploy Feria (ESP32): water flow sensors + soil moisture + solar irradiance → TQ Ledger ±500 HARD verificado"
antiRules:
  - "FCP: no 'mock inventory forever' — sensores reales OBLIGATORIOS en lab (mock solo en sim)"
  - "TAD: no delayed sensor integration — γ-CARMIS detecta sensor offline > 5min → overload"
  - "HD: no copiar terminología EBR ('inventario global') sin funtor — usar 'resource-inventory' + F_INVENTORY_TQ"
  - "L1: no punto ciego en recursos críticos — cada 𝕮 recurso DECLARA incapacidadDeclarada[]"
  - "L9: no ΣPᵢ > κ sin reconfig — γ-CARMIS gate en PR-1 (inventory+circular+9-fronteras)"
---

# ALRAC-EBR-Inventory: Inventario de Recursos + Sensores → TQ Ledger

## Propósito
Implementar el **Inventario Global de Recursos** de la EBR como módulo ejecutable: sensores IoT → datos → catálogo ICE/Ecoinvent → TQ Ledger (±500 HARD, 1 TQ = 1 kWh) → γ-CARMIS monitoring, con verificación triaxial.

## 𝕮 Resource Inventory (CredoSet)
```typescript
interface InventoryCredoSet {
  id: "C_EBR_Inventory";
  observer: "Nodo Feria/Samay/Colonya + HSCSG Core";
  domain: "Inventario biofísico contable (Capa 1 - Cergio/TQ)";
  elements: [
    "SensorNetwork: sensores IoT (water, energy, soil, air, waste)",
    "ResourceCatalog: ICE/Ecoinvent subset + conversión a TQ (1 TQ = 1 kWh)",
    "TQLedger: ±500 HARD, NFC offline, balance per recurso",
    "PlanetaryBoundaries: κ per recurso (9 fronteras mapeadas)",
    "RegenerationTracking: renovables ≤ regeneración (Daly Rule 1)",
    "SubstitutionTracking: no renovables ≤ sustitución renovables (Daly Rule 2)",
    "AbsorptionTracking: residuos ≤ absorción ecosistema (Daly Rule 3)"
  ];
  harmony: 0.85;
  kappa: 0.55;
  incapacidadDeclarada: [
    "Precision sensores < 5% error (hardware dependent)",
    "Cobertura espacial incompleta (sensores discretos, no continuos)",
    "Conversión ICE→TQ tiene incertidumbre ±15% (LCA variability)",
    "Regeneración biofísica no lineal (umbrales, histeresis)",
    "Datos históricos limitados para predicción regeneración"
  ];
  relations: [
    { to: "C_EBR_Circular", type: "feeds", strength: 0.9 },
    { to: "C_EBR_Allocation", type: "provides", strength: 0.85 },
    { to: "C_TQ_Ledger", type: "implements", strength: 1.0 },
    { to: "C_Planetary_Boundaries", type: "constrains", strength: 0.95 }
  ];
}
```

## Tipos Principales (resource-inventory.ts)

```typescript
// Tipos base
interface SensorReading {
  sensorId: string;
  resourceType: ResourceType;
  value: number;
  unit: string;
  timestamp: string;
  location: GeoPoint;
  quality: 'high' | 'medium' | 'low';  // basado en calibración
}

type ResourceType = 
  | 'water_blue' | 'water_green' | 'water_grey'
  | 'energy_solar' | 'energy_wind' | 'energy_biomass'
  | 'soil_organic' | 'soil_nutrients' | 'soil_moisture'
  | 'air_co2' | 'air_nox' | 'air_particulates'
  | 'waste_organic' | 'waste_recyclable' | 'waste_hazardous'
  | 'biodiversity_index' | 'land_use';

interface ResourceEntry {
  resourceId: string;
  type: ResourceType;
  tqBalance: number;           // TQ = kWh equivalente
  tqCapacity: number;          // Capacidad máxima (κ)
  tqRegenerationRate: number;  // TQ/tick (renovables)
  tqExtractionRate: number;    // TQ/tick (consumo)
  iceCatalogRef: string;       // Referencia ICE/Ecoinvent
  planetaryBoundary: PlanetaryBoundaryRef;
  lastSensorUpdate: string;
  status: 'healthy' | 'stressed' | 'critical' | 'offline';
}

interface PlanetaryBoundaryRef {
  boundaryId: string;          // ej: 'freshwater_use', 'land_system_change'
  currentValue: number;
  boundaryLimit: number;       // κ = límite planetario
  status: 'safe' | 'caution' | 'exceeded';
}

// TQ Ledger (±500 HARD) — Capa 1
interface TQLedgerEntry {
  resourceId: string;
  balance: number;             // -500 a +500 HARD LIMIT
  transactions: TQTransaction[];
  nfcOffline: boolean;         // Funciona sin red
}

interface TQTransaction {
  type: 'regeneration' | 'extraction' | 'transfer' | 'decay';
  amount: number;              // TQ (kWh)
  timestamp: string;
  source: string;              // sensorId / nodeId / 'system'
  verified: boolean;           // Triaxial verified
}
```

## Funtor Principal: F_INVENTORY_TQ

```yaml
functor: "F_INVENTORY_TQ"
source: "C_EBR_Inventory (SensorNetwork + ResourceCatalog)"
target: "C_TQ_Ledger (Capa 1 - Cergio)"
creedoSet: "C_Resource_Flow"
structurePreserved:
  - "resourceType → TQ balance (kWh equivalente)"
  - "regenerationRate → TQ/tick credit"
  - "extractionRate → TQ/tick debit"
  - "planetaryBoundary κ → TQ capacity limit"
  - "sensor quality → transaction verified flag"
transform: |
  // NO copia valores — transduce estructura relacional
  // SensorReading → TQTransaction (regeneration/extraction)
  // ResourceEntry.tqBalance = Σ regeneration - Σ extraction
  // HARD LIMIT: balance ∈ [-500, +500] (boundaries.ts deny)
  // Daly Rule 1: extractionRate ≤ regenerationRate (enforced per tick)
  // NFC offline: transactions queued locally, sync when online
```

## Integración γ-CARMIS (Overload Triggers)

```typescript
// En detectOverloads (loopEngine.ts) — añadir triggers inventory
export function detectOverloads(st: AppState): Overload[] {
  const overloads: Overload[] = [];
  
  // ... triggers existentes ...
  
  // NUEVO: Inventory-specific triggers
  const inventory = st.inventory; // ResourceEntry[]
  
  // Sensor offline > 5 min
  const offlineSensors = inventory.filter(r => 
    Date.now() - new Date(r.lastSensorUpdate).getTime() > 5 * 60 * 1000
  );
  if (offlineSensors.length > 0) {
    overloads.push({ 
      module: 'inventory-sensors', 
      kappa: 0.3, 
      alphaH: offlineSensors.length * 0.1, 
      trigger: 'sensor-offline' 
    });
  }
  
  // Planetary boundary exceeded
  const boundaryExceeded = inventory.filter(r => 
    r.planetaryBoundary.status === 'exceeded'
  );
  if (boundaryExceeded.length > 0) {
    overloads.push({ 
      module: 'planetary-boundary', 
      kappa: 0.5, 
      alphaH: boundaryExceeded.length * 0.2, 
      trigger: 'boundary-exceeded' 
    });
  }
  
  // TQ balance critical (> 450 o < -450)
  const tqCritical = inventory.filter(r => 
    Math.abs(r.tqBalance) > 450
  );
  if (tqCritical.length > 0) {
    overloads.push({ 
      module: 'tq-balance-critical', 
      kappa: 0.4, 
      alphaH: tqCritical.length * 0.15, 
      trigger: 'tq-critical' 
    });
  }
  
  // Daly Rule 1 violation: extraction > regeneration
  const dalyViolation = inventory.filter(r => 
    r.tqExtractionRate > r.tqRegenerationRate * 1.1  // 10% buffer
  );
  if (dalyViolation.length > 0) {
    overloads.push({ 
      module: 'daly-rule1', 
      kappa: 0.6, 
      alphaH: dalyViolation.length * 0.25, 
      trigger: 'daly-violation' 
    });
  }
  
  return overloads;
}
```

## Verificación Triaxial (Específica Inventory)

| Eje | Implementación | Criterio Pase |
|-----|----------------|---------------|
| **Mental** | `tsc --noEmit` en `resource-inventory.ts` + `ice-catalog.ts` + `sensor-network.ts` | 0 errores TS, 0 circular deps, spec válida |
| **Simulación** | `fast-check`: property test `sensorReading → tqTransaction → balanceConsistency` (1000 iter) | 100% properties pass, balance ∈ [-500,500] siempre |
| **Laboratorio** | Deploy Feria: 3 sensores (water flow, soil moisture, solar) → TQ Ledger real ±500 | Métricas reales: balance tracks sensor data, NFC offline works, κ respected |

**Comando:** `npm run verify:triaxial -- --module=ebr-inventory`

## KPIs Inventory (No Negociables)

| Métrica | Target | Verificación |
|---------|--------|--------------|
| `sensor_uptime` | > 95% | Sensor logs (Lab) |
| `tq_balance_accuracy` | ±5% vs sensor ground truth | Lab calibration |
| `boundary_compliance` | 0 resources exceeded | γ-CARMIS logs |
| `daly_rule1_compliance` | 100% resources | extraction ≤ regeneration |
| `nfc_offline_recovery` | 100% transactions synced | Offline/online test |
| `triaxial_pass` | 100% (M+S+L) | verify:triaxial logs |

## Vasos Comunicantes

```markdown
[repo:hscsg-ebr-kernel] → [repo:arm-core] (valueDual.ts, TQ Ledger)
[alraico:loopEngine] → detectOverloads inventory triggers
[credo:registro] → C_EBR_Inventory en credoSet.ts
[carmis:trigger|reconfig] → sensor-offline, boundary-exceeded, tq-critical, daly-violation
[triaxial:mental|sim|lab] → verify:triaxial --module=ebr-inventory
[limite:L1] → incapacidadDeclarada[] precision sensores
[limite:L5] → PI violation si módulo sin incapacidadDeclarada
[limite:L9] → ΣPᵢ inventory en γ-CARMIS gate
[functor:F_INVENTORY_TQ] → Inventory → TQ Ledger
[functor:F_INVENTORY_ICE] → Inventory → ICE Catalog
[functor:F_INVENTORY_PLANETARY] → Inventory → 9 Fronteras κ
[capa:1] → Cergio/TQ (Contable-Física)
[boundary:deny] → TQ≠fiat, balance>500, extraction>regeneration
[mj:LeyI] → No dañar base (Daly rules hard-coded)
[daly:rule1] → extraction ≤ regeneration
[planetary:9boundaries] → κ per recurso
[mon:TQ] → 1 TQ = 1 kWh, ±500 HARD
```

## Referencias
- `mapa-mecanica-ebr.md` §3 (Funciones núcleo: Inventario Global)
- `remezcla-ebr.md` §3.2 (Mejoras: TQ Ledger, Daly rules, sensores reales)
- `plan-asimilacion-ebr.md` (Fases 0-8, PR-1 incluye inventory)
- `openspec/specs/alrac-9-fronteras.md` (κ per recurso)
- `packages/arm-core/src/lib/valueDual.ts` (Arquitectura anfibia TQ/ZNU)
- `src/core/lib/loopEngine.ts` (γ-CARMIS triggers)