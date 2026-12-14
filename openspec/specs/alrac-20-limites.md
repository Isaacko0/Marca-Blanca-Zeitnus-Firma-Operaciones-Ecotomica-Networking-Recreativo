---
spec: alrac-20-limites
version: 1.0.0
layer: 0
credoSet: C_20_Limites
harmony: 0.85
kappa: 0.6
transducesFrom:
  - source: "Sistema Alráico (Amid Dabir) — 20 Límites Cognitivos + Anti-reglas FCP/TAD/HD/BCFH"
    functor: "F_Alraico_20Limites"
  - source: "HSCSG v15 OS — eslint-plugin-alraico implementation"
    functor: "F_HSCSG_20Limites"
transducesTo:
  - target: "eslint-plugin-alraico (rules L1,L5,L6,L7,L9,L14,L20)"
    functor: "F_20Limites_Linter"
  - target: "loop-engineering-canvas (LOOP_ENGINEERING_CATALOGO_LIMITES.csv)"
    functor: "F_20Limites_Canvas"
  - target: "src/core/lib/bias-interruption.ts (Capa 0.5)"
    functor: "F_20Limites_BiasInterruption"
  - target: "gamma-carmis overload triggers"
    functor: "F_20Limites_CarmisTriggers"
verification:
  mental: "eslint --plugin alraico src/ --ext .ts,.tsx → 0 violations L1,L5,L6,L7,L9,L14,L20"
  simulation: "property tests: cada límite detecta patrón correspondiente en código simulado"
  laboratory: "deploy nodos piloto: bias interruption shocks ejecutados + métricas post-shock"
antiRules:
  - "FCP: no 'soft limits' — L1,L5,L6,L7,L9,L14,L20 son HARD (error, no warning)"
  - "TAD: no delayed enforcement — linter corre EN CI, no post-merge"
  - "HD: no copiar nombres Alráico (L1='Punto Ciego'...) — nombres técnicos HSCSG"
  - "BCFH: no cinismo — límites son herramientas, no excusas para no actuar"
---

# ALRAC-20-Límites: Linter Epistémico + Bias Interruption

## Propósito
Operacionalizar los **20 Límites Cognitivos** del Sistema Alráico como **linter epistémico** (`eslint-plugin-alraico`) y **protocolo de interrupción de sesgos** (`bias-interruption.ts`), integrados en γ-CARMIS como triggers de overload.

## 𝕮 20 Límites (CredoSet)
```typescript
interface LimitesCredoSet {
  id: "C_20_Limites";
  observer: "HSCSG Core Team / Amid Dabir (origen)";
  domain: "Ecología cognitiva de fallo — diagnóstico posicional + intervención";
  elements: [
    "L1: Punto Ciego Estructural (Blind Spot)",
    "L2: Fragmentación Epistémica (Epistemic Fragmentation)",
    "L3: Anclaje Prematuro (Premature Anchoring)",
    "L4: Generalización Indebida (Undue Generalization)",
    "L5: Violación Principio de Incapacidad (PI Violation)",
    "L6: Conceptos Huecos / Estibación (Hollow Concepts / Stibation ν)",
    "L7: Herencia Degenerativa (Degenerative Heritage HD)",
    "L8: Falacia de Control (Control Fallacy)",
    "L9: Sobrecarga Cognitiva (Cognitive Overload XP_i > κ)",
    "L10: Desconexión Realidad (Reality Disconnection γ low)",
    "L11: Polarización Identitaria (Identity Polarization)",
    "L12: Narrativa Autosuficiente (Self-Sealing Narrative)",
    "L13: Evidencia Selectiva (Selective Evidence)",
    "L14: Identidad Sintomática (Symptomatic Identity)",
    "L15: Ceguera Sistémica (Systemic Blindness)",
    "L16: Optimización Prematura (Premature Optimization)",
    "L17: Delegación Epistémica (Epistemic Delegation)",
    "L18: Falacia de Sunk Cost (Sunk Cost Fallacy)",
    "L19: Evitación de Fricción (Friction Avoidance)",
    "L20: Cinismo Operativo (Operational Cynicism)"
  ];
  harmony: 0.85;
  kappa: 0.6;
  relations: [
    { to: "C_Alraico_Kernel", type: "monitors", strength: 0.9 },
    { to: "C_Gamma_Carmis", type: "triggers", strength: 0.95 },
    { to: "C_Bias_Interruption", type: "implements", strength: 1.0 },
    { to: "C_Loop_Engineering_Canvas", type: "maps", strength: 0.85 }
  ];
}
```

## 4 Capas Diagnósticas (Posicionales)

| Capa | Límites | Enfoque | Intervención |
|------|---------|---------|--------------|
| **Estructural** | L1, L2, L3, L4 | Cómo se estructura el pensamiento | Re-encuadre ontológico + transducción |
| **Reconfiguración** | L5, L6, L7, L8, L9 | Cómo falla la reconfiguración | γ-CARMIS + PI + anti-reglas |
| **Identidad** | L10, L11, L12, L13, L14 | Cómo la identidad sabotea | Bias interruption shocks (FCP/TAD/HD) |
| **Social** | L15, L16, L17, L18, L19, L20 | Cómo el contexto social distorsiona | Decision ladder + triaxial verification |

## Reglas ESLint (eslint-plugin-alraico) — HARD Constraints

```javascript
// eslint-plugin-alraico/rules/index.js
module.exports = {
  rules: {
    // L1: Punto Ciego Estructural
    'alraico/structural-blind-spot': {
      meta: { type: 'problem', docs: { description: 'Detecta imports sin verificación triaxial' }, schema: [] },
      create(context) { /* ... */ }
    },
    
    // L5: Violación Principio de Incapacidad
    'alraico/pi-violation': {
      meta: { type: 'error', docs: { description: 'Módulo sin incapacidadDeclarada[] en spec' }, schema: [] },
      create(context) { /* Verifica spec OpenSpec tiene incapacidadDeclarada */ }
    },
    
    // L6: Conceptos Huecos / Estibación
    'alraico/hollow-concepts': {
      meta: { type: 'error', docs: { description: 'Tipos/interfaces sin implementación real (ν puro)' }, schema: [] },
      create(context) { /* Detecta interfaces sin makeXState() ni tests */ }
    },
    
    // L7: Herencia Degenerativa (HD)
    'alraico/degenerative-heritage': {
      meta: { type: 'error', docs: { description: 'Patrones copiados sin re-contraste (HD)' }, schema: [] },
      create(context) { /* Detecta copias de código sin funtor de transducción */ }
    },
    
    // L9: Sobrecarga Cognitiva
    'alraico/cognitive-overload': {
      meta: { type: 'error', docs: { description: 'ΣPᵢ > κ detectado en PR (nuevos tipos+specs+skills+deps)' }, schema: [] },
      create(context) { /* Calcula carga epistémica entrante */ }
    },
    
    // L14: Identidad Sintomática
    'alraico/symptomatic-identity': {
      meta: { type: 'error', docs: { description: 'Código que "es" el problema en vez de resolverlo' }, schema: [] },
      create(context) { /* Detecta命名 como "FixX", "HandleY" sin arquitectura */ }
    },
    
    // L20: Cinismo Operativo
    'alraico/operational-cynicism': {
      meta: { type: 'error', docs: { description: 'Comentarios/code que asumen fracaso sin verificación' }, schema: [] },
      create(context) { /* Detecta "// esto no va a funcionar", "TODO: nunca se hará" */ }
    }
  }
};
```

**Configuración CI (Obligatoria):**
```yaml
# .github/workflows/lint.yml
- name: 20-Límites Scan
  run: npx eslint --plugin alraico src/ --ext .ts,.tsx --max-warnings 0
  # L1,L5,L6,L7,L9,L14,L20 = 0 violations (ERROR level)
  # L2,L3,L4,L8,L10-L13,L15-L19 = WARNING level (diagnóstico, no bloqueo)
```

## Bias Interruption Protocol (Capa 0.5 — Javier)

```typescript
// src/core/lib/bias-interruption.ts (Capa 0.5-normativa/javier/)
export type BiasType = 'FCP' | 'TAD' | 'HD' | 'BCFH';

export interface BiasDetection {
  type: BiasType;
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: { file: string; line: number; context: string };
  pattern: string;           // Patrón detectado (ej. "import sin triaxial", "copia sin funtor")
  evidence: string[];        // Evidencia concreta
  timestamp: string;
}

export interface ProgrammedShock {
  bias: BiasType;
  action: 'question' | 'reframe' | 'redesign' | 'escalate' | 'halt';
  description: string;       // Acción concreta no-racional (max 15 min)
  executor: 'author' | 'reviewer' | 'gamma-carmis' | 'triaxial-arbiter';
  deadline: string;          // ISO timestamp
  verification: string;      // Cómo verificar post-shock
}

// Shock programados por sesgo (Tabla operativa)
export const BIAS_SHOCKS: Record<BiasType, ProgrammedShock[]> = {
  FCP: [  // Facilidad Cognitiva Patológica — "Tu mente busca calma, no verdad"
    { bias: 'FCP', action: 'question', description: 'Preguntar: "¿Qué evidencia contradice mi conclusión?"', executor: 'author', deadline: '+15min', verification: 'Evidencia contraria documentada' },
    { bias: 'FCP', action: 'reframe', description: 'Re-escribir conclusión desde perspectiva opuesta', executor: 'author', deadline: '+30min', verification: 'Versión opuesta commitada' },
    { bias: 'FCP', action: 'halt', description: 'Detener merge hasta triaxial verification completa', executor: 'gamma-carmis', deadline: 'immediate', verification: 'npm run verify:triaxial passed' }
  ],
  TAD: [  // Tolerancia Ambiental Disfuncional — "El costo viene después"
    { bias: 'TAD', action: 'question', description: 'Preguntar: "¿Cuál es el costo diferido de esta decisión?"', executor: 'author', deadline: '+15min', verification: 'Costo diferido cuantificado' },
    { bias: 'TAD', action: 'redesign', description: 'Añadir enforcement inmediato (no delayed) en boundaries.ts', executor: 'author', deadline: '+1h', verification: 'boundaries.ts deny rule añadida' },
    { bias: 'TAD', action: 'escalate', description: 'Escalar a triaxial-arbiter para decision-ladder', executor: 'triaxial-arbiter', deadline: '+24h', verification: 'Decision ladder registrado' }
  ],
  HD: [  // Herencia Degenerativa — "Mapa viejo para territorio nuevo"
    { bias: 'HD', action: 'question', description: 'Preguntar: "¿Este patrón viene de re-contraste o de copia?"', executor: 'author', deadline: '+15min', verification: 'Funtor de transducción documentado' },
    { bias: 'HD', action: 'reframe', description: 'Extraer lógica pura via funtor F: Fuente → € → HSCSG', executor: 'author', deadline: '+2h', verification: 'Spec OpenSpec con functor creado' },
    { bias: 'HD', action: 'halt', description: 'Bloquear merge si no hay funtor + spec + triaxial', executor: 'gamma-carmis', deadline: 'immediate', verification: 'Spec + funtor + triaxial passed' }
  ],
  BCFH: [  // Cinismo / Falacia de Control / Sunk Cost / etc. — "Lo barato sale caro"
    { bias: 'BCFH', action: 'question', description: 'Preguntar: "¿Estoy evitando el trabajo riguroso por cinismo?"', executor: 'author', deadline: '+15min', verification: 'Plan riguroso commitado' },
    { bias: 'BCFH', action: 'escalate', description: 'Escalar a PI (Principio de Incapacidad) — declarar incapacidad explícita', executor: 'author', deadline: '+1h', verification: 'incapacidadDeclarada[] actualizada en spec' }
  ]
};

// Función principal: detectar + ejecutar shock
export function interruptBias(detection: BiasDetection): ProgrammedShock {
  const shocks = BIAS_SHOCKS[detection.type];
  const selected = shocks.find(s => s.severity >= detection.severity) || shocks[shocks.length - 1];
  return { ...selected, bias: detection.type };
}
```

## Integración γ-CARMIS (Overload Triggers)

```typescript
// En detectOverloads (loopEngine.ts) — añadir triggers desde 20 límites
export function detectOverloads(st: AppState): Overload[] {
  const overloads: Overload[] = [];
  
  // ... triggers existentes (lucidez, agentMesh, symbiosky, proofOfResponse, regen, audit)
  
  // NUEVO: Triggers desde 20 límites (via eslint-plugin-alraico + bias-interruption)
  const limiteViolations = st.limiteViolations || [];  // Populated by CI/linter
  
  // L9: Sobrecarga Cognitiva → ΣPᵢ > κ
  const cognitiveOverload = limiteViolations.filter(v => v.ruleId === 'alraico/cognitive-overload');
  if (cognitiveOverload.length > 0) {
    overloads.push({ module: 'cognitive-overload', kappa: 0.6, alphaH: cognitiveOverload.length, trigger: 'cognitive-overload' });
  }
  
  // L5: PI Violation → módulo sin incapacidadDeclarada
  const piViolations = limiteViolations.filter(v => v.ruleId === 'alraico/pi-violation');
  if (piViolations.length > 0) {
    overloads.push({ module: 'pi-violation', kappa: 0.3, alphaH: piViolations.length, trigger: 'pi-violation' });
  }
  
  // L7: HD → copias sin funtor
  const hdViolations = limiteViolations.filter(v => v.ruleId === 'alraico/degenerative-heritage');
  if (hdViolations.length > 0) {
    overloads.push({ module: 'hd-violation', kappa: 0.4, alphaH: hdViolations.length, trigger: 'hd-violation' });
  }
  
  // L14: Identidad Sintomática → naming "Fix/Handle" sin arquitectura
  const identityViolations = limiteViolations.filter(v => v.ruleId === 'alraico/symptomatic-identity');
  if (identityViolations.length > 0) {
    overloads.push({ module: 'identity-violation', kappa: 0.5, alphaH: identityViolations.length, trigger: 'identity-violation' });
  }
  
  return overloads;
}
```

## Canvas Loop Engineering (Integración)

```csv
# LOOP_ENGINEERING_CATALOGO_LIMITES.csv (subset)
Límite,Capa,Descripción Técnica,Traducción Humana,Shock FCP,TAD,HD,BCFH,Check
L1,Estructural,"Import sin verificación triaxial","Las piezas no encajan",question,,,
L5,Reconfiguración,"Módulo sin incapacidadDeclarada[]","Violas tu propia constitución",,halt,,
L6,Reconfiguración,"Interface sin makeXState() ni tests","Construyes cajas sin base",,halt,,
L7,Reconfiguración,"Copia código sin funtor transducción","Mapa viejo para territorio nuevo",,,reframe,
L9,Reconfiguración,"ΣPᵢ > κ en PR (tipos+specs+skills+deps)","Das vueltas sin tocar tierra",,halt,,
L14,Identidad,"Naming FixX/HandleY sin arquitectura","No eres tu problema, tienes un patrón",,,question
L20,Social,"Comentarios // esto no funciona / TODO nunca","Lo barato sale caro",,,,escalate
```

## Verificación Triaxial (20 Límites)

| Eje | Implementación | Criterio Pase |
|-----|----------------|---------------|
| **Mental** | `npx eslint --plugin alraico src/ --ext .ts,.tsx` | 0 violations L1,L5,L6,L7,L9,L14,L20 (ERROR) |
| **Simulación** | Property tests: cada regla detecta patrón inyectado en código sintético | 100% detection rate, 0 false positives |
| **Laboratorio** | Deploy nodos: bias interruption shocks ejecutados + métricas pre/post | Shock reduce violations > 50% en 2 ciclos |

## KPIs 20 Límites (No Negociables)

| Métrica | Target | Verificación |
|---------|--------|--------------|
| `violations_L1_L5_L6_L7_L9_L14_L20` | 0 en CI | GitHub Actions lint |
| `bias_shocks_executed` | 100% detections → shock | CI logs + bias-interruption.ts |
| `post_shock_improvement` | > 50% reduction violations | Lab metrics nodos piloto |
| `canvas_usage_rate` | > 80% diagnostic sessions | Loop engineering canvas logs |

## Vasos Comunicantes

```markdown
[limite:L1-L20] → eslint-plugin-alraico rules + bias-interruption.ts
[carmis:trigger] → detectOverloads incluye L5,L7,L9,L14,L20
[pi:incapacidad] → L5 violation = módulo sin incapacidadDeclarada[]
[triaxial:mental|sim|lab] → verify:triaxial incluye 20-limites scan
[canvas:20limites] → loop-engineering-canvas CATALOGO_LIMITES.csv
[functor:Límite->€->Código] → Transducción límite cognitivo → regla linter → shock
[capa:0.5] → bias-interruption.ts en capa-0.5-normativa/javier/
[mj:LeyIII] → L7 (HD) + L14 (Identidad) + L20 (Cinismo) = Ley III lucidez
```

## Referencias
- `loop-engineering-canvas` skill — `LOOP_ENGINEERING_CATALOGO_LIMITES.csv`, `TRADUCCION_HUMANA.csv`
- `hscsg-sistema-alraico` skill — 20 límites como linter epistémico
- `eslint-plugin-alraico` — Implementación reglas (por desarrollar/completar)
- `src/core/lib/bias-interruption.ts` — Protocolo shocks programados
- `openspec/specs/alrac-loop-engine.md` — Kernel que monitorea límites
- `openspec/specs/alrac-consorcio.md` — Federación que comparte límites