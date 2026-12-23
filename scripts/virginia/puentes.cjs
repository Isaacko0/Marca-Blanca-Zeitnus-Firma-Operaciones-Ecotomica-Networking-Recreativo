// Prueba opcional con módulos LOCALES revisados. Ni API ni transacción de terceros.
const assert=require('node:assert/strict')
const {load}=require('./contraste.cjs')
const [archivoCuidado,archivoClc]=process.argv.slice(2)
if(!archivoCuidado||!archivoClc)throw Error('Pasar las rutas de acuerdosDeCuidado.ts y clcPools.ts revisadas')
const r=load(archivoCuidado), c=load(archivoClc), s=load('src/core/lib/aprovisionamientoSimbiotico.ts')
const base=require('../../docs/spp_resultados.json').ejemplo
const diario={esquema:'cuidados/1',regla:'par',eventos:[]}
const eventos=[{id:1,tipo:'tiempo',actor:'asistente',titular:'A',sustituye:0,flujo:'CareFlow',inicio:120,fin:180,cubiertos:60},
 {id:2,tipo:'aceptar',actor:'A',sobre:1},{id:3,tipo:'atestiguar',actor:'B',sobre:1},{id:4,tipo:'objetar',actor:'C',sobre:1}]
const revisiones=[]
for(const e of eventos){
 diario.eventos.push(e);const b=r.balance(diario),x=structuredClone(base)
 x.acuerdo.cuidados=b.minutos===60 && !b.sinCobertura && !b.objetados
 revisiones.push([b.minutos,s.corteSPP(x).bloqueos.length]);assert(!s.corteSPP(x).pagoAutorizado)
}
assert.deepEqual(revisiones,[[0,1],[0,1],[60,0],[0,1]])
const now=1800000000000, pasos=[]
let pool=c.makeClcDemo(now)
for(const [j,y] of [{kind:'present',actor:'participante',voucherId:'huerta'},
 {kind:'fulfill',actor:'huerta',presentationId:'caso1',evidenceRef:'acta-de-ensayo'},
 {kind:'discharge',actor:'participante',presentationId:'caso1'}].entries()){
 const at=now+j+1,cmd={id:`caso${j+1}`,expectedRevision:j,at,amount:100,...y}
 pool=c.applyClcCommand(pool,cmd,at); assert.deepEqual(c.applyClcCommand(pool,cmd,at),pool)
 const p=pool.presentations[0], x=structuredClone(base), leg=x.compromisos[0]
 // La cantidad nunca se multiplica por un precio: la sustitución de la partida se fijó antes.
 leg.fase=p.discharged===p.amount?'extinguida':p.fulfilled===p.amount?'entregada':'presentada'
 leg.aceptadaPor=leg.fase==='extinguida'?x.actor:''
 pasos.push([leg.fase,s.corteSPP(x).especie]);assert.deepEqual(c.clcInvariants(pool),[])
}
assert.deepEqual(pasos,[['presentada',0],['entregada',0],['extinguida',13000000]])
console.log(JSON.stringify({revisiones,pasos,alcance:'proyecciones de pruebas locales; no se verificó el mundo físico'}))
