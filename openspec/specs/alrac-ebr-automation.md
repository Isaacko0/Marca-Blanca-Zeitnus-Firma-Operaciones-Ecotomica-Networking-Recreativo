---
spec: alrac-ebr-automation
version: 1.0.0
layer: 0
credoSet: C_EBR_Automation
harmony: 0.78
kappa: 0.60
transducesFrom:
  - source: "EBR Teoría Completa — Automatización de Tareas Repetitivas (Cap 4.4) + Ciudades Circulares (4.5)"
    functor: "F_EBR_Automation"
  - source: "HSCSG v15 OS — agentMeshLoop + skill spawning + loopEngine (6 loops + γ-CARMIS)"
    functor: "F_HSCSG_Automation"
  - source: "Solarpunk/ValueFlows — Planning/Intent casting automation"
    functor: "F_Solarpunk_Automation"
transducesTo:
  - target: "capa-0-epistemica/amid/automation-engine.ts"
    functor: "F_Automation_Mesh"
  - target: "capa-0-epistemica/amid/skill-spawner.ts"
    functor: "F_Automation_Skills"
  - target: "src/core/lib/loopEngine.ts (agentMeshLoop + automation loop)"
    functor: "F_Automation_LoopEngine"
  - target: "capa-2-interoperabilidad/isaac/task-queue.ts"
    functor: "F_Automation_Tasks"
  - target: "openspec/specs/alrac-ebr-allocation.md (enables)"
    functor: "F_Automation_Allocation"
  - target: "openspec/specs/alrac-ebr-access.md (enables)"
    functor: "F_Automation_Access"
verification:
  mental: "typescript types compile + agentMeshLoop + skill spawning + automation loop + incapacidadDeclarada[]"
  simulation: "fast-check: repetitive task → automation → human freed → creative/care work (1000+ scenarios)"
  laboratory: "deploy Feria: irrigation automation (soil moisture sensor → valve) → human freed for cultivation design"
antiRules:
  - "FCP: no 'full automation' — humanos en el loop para decisiones vitales (urgency=1, vitality=1)"
  - "TAD: no delayed automation — agentMeshLoop tick 1000ms detecta idle agents → spawn skills"
  - "HD: no copiar 'automation' sin agentMesh — funtor F_AUTOMATION_MESH obligatorio"
  - "L5: no PI violation — automation engine DECLARA incapacidadDeclarada[] (edge cases, ethics)"
  - "L9: no ΣPᵢ > κ — skill spawning gateado por γ-CARMIS (max 3 concurrent skills)"
---

# ALRAC-EBR-Automation: Motor de Automatización + Agent Mesh + Skill Spawning

## Propósito
Implementar la **Automatización de Tareas Repetitivas** de la EBR como **agentMeshLoop nativo del kernel Alráico**: detecta agentes idle (reputation=0) → spawnea skills especializadas → libera humanos para trabajo creativo/cuidado/decisión — con **γ-CARMIS gate** en skill spawning, verificación triaxial, y **human-in-the-loop** para decisiones vitales.

## 𝕮 Automation Engine (CredoSet)
```typescript
interface AutomationCredoSet {
  id: "C_EBR_Automation";
  observer: "Nodo Feria + HSCSG Core (Amid/agentMesh)";
  domain: "Automatización cibernética con humano en el loop (Capa 0 - Epistémica/Amid)";
  elements: [
    "AgentMeshLoop: detecta agentes idle (rep=0) → spawnea skills / reasigna / retira",
    "SkillSpawner: invoca skills HSCSG (hscsg-*) para tareas especializadas (γ-CARMIS gated)",
    "AutomationLoop: tareas repetitivas → sensores + actuadores + reglas (libera humanos)",
    "HumanInTheLoop: decisiones urgency=1 ∨ vitality=1 → SIEMPRE humano (no delegable)",
    "TaskQueue: cola de tareas priorizada (urgency × vitality × equity) — no precio",
    "FeedbackSensors: sensores verifican resultado automatización → γ-CARMIS monitor",
    "EthicalBoundaries: no automatizar cuidado, decisión vital, gobernanza, creatividad"
  ];
  harmony: 0.78;
  kappa: 0.60;
  incapacidadDeclarada: [
    "Edge cases imposibles de predecir — requieren humano en el loop",
    "Ética de automatización: ¿qué tareas SÍ automatizar? → liquid-holocracy decide",
    "Skill spawning reliability: skills pueden fallar → γ-CARMIS rollback",
    "Sensor-actuator latency: loops físicos tienen lag → safety margins",
    "Human deskilling risk: automatización excesiva → pérdida capacidades → CDS decay"
  ];
  relations: [
    { to: "C_Alraico_Kernel", type: "implements", strength: 1.0 },  // agentMeshLoop
    { to: "C_EBR_Allocation", type: "enables", strength: 0.85 },
    { to: "C_EBR_Access", type: "enables", strength: 0.85 },
    { to: "C_Gamma_Carmis", type: "gated_by", strength: 0.95 },
    { to: "C_Liquid_Holocracy", type: "governed_by", strength: 0.8 }
  ];
}
```

## Tipos Principales (automation-engine.ts)

```typescript
// Tarea automatizable
interface AutomatableTask {
  taskId: string;
  type: TaskType;
  description: string;
  frequency: string;            // cron expression
  sensors: SensorRef[];         // sensores input
  actuators: ActuatorRef[];     // actuadores output
  rules: AutomationRule[];      // lógica if-then (simple, no IA caja negra)
  humanInLoop: boolean;         // TRUE si urgency=1 ∨ vitality=1
  priority: number;             // urgency × vitality × equity (de allocation)
  assignedAgentId: string | null;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'human_required';
  createdAt: string;
  lastRun: string | null;
  verified: boolean;            // Triaxial verified
}

type TaskType = 
  | 'irrigation'            // riego automático
  | 'energy_management'     // gestión energía (carga/descarga baterías)
  | 'climate_control'       // control clima invernaderos
  | 'waste_processing'      // procesamiento residuos
  | 'water_purification'    // purificación agua
  | 'food_processing'       // procesamiento comida
  | 'monitoring'            // monitoreo sensores
  | 'data_collection'       // recolección datos
  | 'maintenance_check'     // chequeos mantenimiento
  | 'resource_transfer';    // transferencia recursos (valves, pumps)

// Regla de automatización (simple, auditable, no IA caja negra)
interface AutomationRule {
  ruleId: string;
  condition: SensorCondition;   // ej: "soil_moisture < 30%"
  action: ActuatorAction;       // ej: "open_valve(valve_1, duration=30min)"
  safetyConstraints: SafetyConstraint[]; // límites duros
  fallback: 'human' | 'retry' | 'abort'; // qué hacer si falla
}

// Skill Spawning (γ-CARMIS gated)
interface SkillSpawnRequest {
  requestId: string;
  skillName: string;            // ej: "hscsg-irrigation-optimizer"
  parameters: Record<string, unknown>;
  trigger: 'agent_idle' | 'task_queue' | 'gamma_carmis' | 'human_request';
  priority: number;
  requestedBy: string;          // nodeId o agentId
  gammaCarmisApproved: boolean; // Gate result
  spawnedAt: string | null;
  agentId: string | null;       // agente asignado tras spawn
}

// Agente en mesh (extendido de loopEngine)
interface MeshAgent {
  agentId: string;
  nodeId: string;
  type: AgentType;
  reputation: number;           // 0-1 (0 = idle, >0 = active)
  skills: string[];             // skills asignadas
  currentTask: string | null;
  lastActive: string;
  autospawnEnabled: boolean;    // si puede spawnear skills automáticamente
}

type AgentType = 
  | 'sensor_monitor'      // monitorea sensores
  | 'actuator_controller' // controla actuadores
  | 'task_executor'       // ejecuta tareas cola
  | 'skill_runner'        // corre skills HSCSG
  | 'human_proxy';        // representa humano en mesh
```

## AgentMeshLoop (Integrado en loopEngine.ts)

```typescript
// src/core/lib/loopEngine.ts — agentMeshLoop (existente, extendido para EBR)
export function agentMeshLoop(st: AppState): AppState {
  const agents = st.agentMesh.agents;
  const idleAgents = agents.filter(a => a.reputation === 0 && a.autospawnEnabled);
  const taskQueue = st.automation.taskQueue || [];
  
  // 1. Detectar agentes idle (ya existe en loopEngine base)
  if (idleAgents.length > 3) {
    st.gammaCarmis.overloads.push({
      module: 'agentMesh',
      kappa: 3,
      alphaH: idleAgents.length,
      trigger: 'agent-idle-excess'
    });
  }
  
  // 2. NUEVO: Procesar task queue → asignar a agents o spawnear skills
  for (const task of taskQueue.filter(t => t.status === 'pending' && !t.humanInLoop)) {
    // Buscar agent disponible con skill matching
    const availableAgent = agents.find(a => 
      a.reputation > 0 && 
      a.currentTask === null && 
      a.skills.some(s => skillMatchesTask(s, task))
    );
    
    if (availableAgent) {
      // Asignar tarea a agente existente
      assignTaskToAgent(task, availableAgent);
    } else {
      // 3. NUEVO: Spawn skill via SkillSpawner (γ-CARMIS gated)
      const spawnRequest = createSkillSpawnRequest(task);
      const gateResult = gammaCarmisSkillGate(spawnRequest);
      
      if (gateResult.approved) {
        spawnSkill(spawnRequest); // Crea agente skill_runner temporal
      } else {
        // Re-queue con prioridad ajustada
        task.priority *= 0.9;
        task.status = 'queued';
      }
    }
  }
  
  // 4. Verificar tareas completadas → liberar agents
  for (const agent of agents) {
    if (agent.currentTask) {
      const task = taskQueue.find(t => t.taskId === agent.currentTask);
      if (task && (task.status === 'completed' || task.status === 'failed')) {
        agent.currentTask = null;
        agent.lastActive = new Date().toISOString();
        agent.reputation = Math.min(1, agent.reputation + 0.01); // reward
      }
    }
  }
  
  return st;
}
```

## Skill Spawner (γ-CARMIS Gated)

```typescript
// capa-0-epistemica/amid/skill-spawner.ts
export async function spawnSkill(request: SkillSpawnRequest): Promise<SkillSpawnResult> {
  // 1. Verificar skill existe en registry
  const skill = await getSkill(request.skillName);
  if (!skill) return { success: false, reason: 'skill_not_found' };
  
  // 2. Verificar γ-CARMIS gate (max 3 concurrent skills per nodo)
  const activeSkills = getActiveSkills(request.requestedBy);
  if (activeSkills.length >= 3) {
    return { success: false, reason: 'max_concurrent_skills_reached' };
  }
  
  // 3. Verificar skill compatibility (no conflicts con running skills)
  const conflicts = checkSkillConflicts(request.skillName, activeSkills);
  if (conflicts.length > 0) {
    return { success: false, reason: 'skill_conflict', conflicts };
  }
  
  // 4. Crear agente skill_runner temporal
  const agentId = `skill-${request.skillName}-${Date.now()}`;
  const agent: MeshAgent = {
    agentId,
    nodeId: request.requestedBy,
    type: 'skill_runner',
    reputation: 0.1, // starter reputation
    skills: [request.skillName],
    currentTask: request.parameters.taskId || null,
    lastActive: new Date().toISOString(),
    autospawnEnabled: false // skill runners no spawnean otros skills
  };
  
  // 5. Registrar agente en mesh
  await registerMeshAgent(agent);
  
  // 6. Ejecutar skill (async, con timeout)
  const execution = executeSkill(agentId, request.skillName, request.parameters);
  
  // 7. γ-CARMIS monitor: track skill execution
  gammaCarmis.trackSkillExecution(agentId, request.skillName);
  
  return { success: true, agentId, execution };
}

// γ-CARMIS gate para skill spawning
function gammaCarmisSkillGate(request: SkillSpawnRequest): { approved: boolean; overloads: Overload[] } {
  const overloads: Overload[] = [];
  
  // Check 1: Max concurrent skills
  const activeCount = getActiveSkills(request.requestedBy).length;
  if (activeCount >= 3) {
    overloads.push({ module: 'skill-spawn-limit', kappa: 3, alphaH: activeCount, trigger: 'concurrent-limit' });
  }
  
  // Check 2: ΣPᵢ skill spawning ≤ 0.15
  const spawnLoad = calculateSkillSpawnLoad();
  if (spawnLoad > 0.15) {
    overloads.push({ module: 'skill-spawn-load', kappa: 0.15, alphaH: spawnLoad, trigger: 'cognitive-overload' });
  }
  
  // Check 3: Skill safety (no automatizar human-in-loop tasks)
  const task = getTask(request.parameters.taskId);
  if (task?.humanInLoop) {
    overloads.push({ module: 'skill-safety', kappa: 0, alphaH: 1, trigger: 'human-in-loop-violation' });
  }
  
  return { approved: overloads.length === 0, overloads };
}
```

## Automation Loop (Tareas Repetitivas → Sensores + Actuadores)

```typescript
// capa-0-epistemica/amid/automation-engine.ts
export function automationLoop(st: AppState): AppState {
  const tasks = st.automation.taskQueue || [];
  const sensors = st.inventory || [];
  const actuators = st.actuators || [];
  
  for (const task of tasks.filter(t => t.status === 'running' && !t.humanInLoop)) {
    // 1. Leer sensores
    const sensorData = readSensors(task.sensors);
    
    // 2. Evaluar reglas
    for (const rule of task.rules) {
      if (evaluateCondition(rule.condition, sensorData)) {
        // 3. Verificar safety constraints
        if (checkSafetyConstraints(rule.safetyConstraints, sensorData, st)) {
          // 4. Ejecutar acción en actuador
          const result = executeActuatorAction(rule.action, actuators);
          
          // 5. Verificar resultado (feedback sensor)
          const feedback = verifyActionResult(rule.action, sensorData, st);
          
          if (feedback.success) {
            task.lastRun = new Date().toISOString();
            // Log para γ-CARMIS
            gammaCarmis.logAutomationSuccess(task.taskId, rule.ruleId);
          } else {
            // Fallback
            handleAutomationFallback(task, rule, feedback, st);
          }
        } else {
          // Safety violation → abort + human alert
          handleSafetyViolation(task, rule, st);
        }
      }
    }
  }
  
  return st;
}
```

## Human-in-the-Loop (Decisiones Vitales)

```typescript
// Regla dura: NO automatizar si urgency=1 OR vitality=1
export function requiresHumanInLoop(task: AutomatableTask): boolean {
  return task.humanInLoop === true; // Set by allocation engine based on urgency/vitality
}

// En task creation (desde allocation engine)
export function createAutomationTask(
  allocation: AllocationResult,
  resource: ResourceEntry
): AutomatableTask {
  const urgency = allocation.priorityScore; // urgency × vitality × equity
  const vitality = getResourceVitality(resource.resourceType);
  
  return {
    taskId: `task-${allocation.allocationId}`,
    type: mapResourceToTaskType(resource.resourceType),
    description: `Automatizar ${resource.resourceType} para nodo ${allocation.targetNodeId}`,
    frequency: determineFrequency(resource),
    sensors: getSensorsForResource(resource),
    actuators: getActuatorsForResource(resource),
    rules: generateRules(resource),
    humanInLoop: urgency >= 0.8 || vitality >= 0.8, // HARD RULE
    priority: urgency * vitality,
    assignedAgentId: null,
    status: 'pending',
    createdAt: new Date().toISOString(),
    lastRun: null,
    verified: false
  };
}
```

## Verificación Triaxial (Específica Automation)

| Eje | Implementación | Criterio Pase |
|-----|----------------|---------------|
| **Mental** | `tsc --noEmit` + automation-engine.ts + skill-spawner.ts + agentMeshLoop extendido | 0 errores, human-in-loop hard rule, skill spawning γ-CARMIS gated |
| **Simulación** | `fast-check`: 1000 scenarios `task queue → agent assign / skill spawn → execute → feedback → human loop` | 100%: human-in-loop never automated, skill spawn ≤3 concurrent, safety constraints enforced |
| **Laboratorio** | Deploy Feria: irrigation automation (soil moisture → valve) → human freed for cultivation design | Métricas reales: automation runs, sensor feedback valid, human intervenes on edge cases |

**Comando:** `npm run verify:triaxial -- --module=ebr-automation`

## KPIs Automation (No Negociables)

| Métrica | Target | Verificación |
|---------|--------|--------------|
| `human_in_loop_compliance` | 100% (urgency≥0.8 ∨ vitality≥0.8 never automated) | automation logs |
| `skill_spawn_success_rate` | > 90% (γ-CARMIS gate passes) | γ-CARMIS logs |
| `concurrent_skills_per_node` | ≤ 3 always | agentMesh state |
| `automation_uptime` | > 95% repetitive tasks | sensor/actuator logs |
| `human_freed_hours` | Tracked per nodo (KPI bienestar) | CDS/reputation |
| `safety_violations` | 0 (safety constraints hard) | γ-CARMIS logs |
| `triaxial_pass` | 100% (M+S+L) | verify:triaxial logs |

## Vasos Comunicantes

```markdown
[repo:hscsg-ebr-kernel] → [alraico:loopEngine] (agentMeshLoop + automationLoop)
[repo:hscsg-ebr-kernel] → [repo:hscsg-sistema-alraico] (skill spawning patterns)
[alraico:loopEngine] → agentMeshLoop detecta idle → spawn skills
[credo:registro] → C_EBR_Automation en credoSet.ts
[carmis:trigger|reconfig] → agent-idle-excess, skill-spawn-limit, human-in-loop-violation
[triaxial:mental|sim|lab] → verify:triaxial --module=ebr-automation
[limite:L5] → incapacidadDeclarada[] edge cases, ethics, deskilling risk
[limite:L9] → ΣPᵢ skill spawn ≤ 0.15 en γ-CARMIS gate
[functor:F_AUTOMATION_MESH] → Automation → AgentMeshLoop
[functor:F_AUTOMATION_SKILLS] → Skill Spawner → hscsg-* skills
[functor:F_AUTOMATION_LOOPENGINE] → Automation Loop → loopEngine tick
[functor:F_AUTOMATION_TASKS] → TaskQueue → allocation engine priority
[functor:F_AUTOMATION_ALLOCATION] → Automation → Allocation (enables)
[functor:F_AUTOMATION_ACCESS] → Automation → Access (enables)
[capa:0] → Amid/Yoka (Epistémica)
[boundary:deny] → human-in-loop automation, >3 concurrent skills, safety violation
[mj:LeyI] → No dañar base (safety constraints)
[mj:LeyII] → AUT×CDS: automatización libera humanos para decisión soberana
[mj:LeyIII] → Lucidez: human-in-loop para decisiones vitales
[planetary:9boundaries] → automation respects κ (via allocation)
[mon:TQ] → automation tasks tracked en TQ (energy cost)
```

## Referencias
- `mapa-mecanica-ebr.md` §3 (Automatización Tareas Repetitivas, Cap 4.4)
- `remezcla-ebr.md` §3.2 (agentMeshLoop, skill spawning, human-in-loop)
- `plan-asimilacion-ebr.md` (PR-3 incluye automation + holocracy)
- `openspec/specs/alrac-ebr-allocation.md` (enables allocation priority)
- `openspec/specs/alrac-ebr-access.md` (enables access rights)
- `src/core/lib/loopEngine.ts` (agentMeshLoop base + 6 loops + γ-CARMIS)
- `packages/arm-core/src/lib/` (skill patterns, matchmaker)
- HSCSG v15 OS — `loopEngine.ts` + `gamma-carmis.ts` + `skill spawning`