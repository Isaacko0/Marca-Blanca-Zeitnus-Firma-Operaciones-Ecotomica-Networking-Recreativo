// Ejecuta el código del checkout, no una transcripción del modelo IE v2.
const { buildSync } = require('esbuild')
const load = (path) => {
  const { outputFiles } = buildSync({entryPoints:[path], bundle:true, write:false, platform:'node',format:'cjs',tsconfig:'tsconfig.json'})
  const mod = { exports: {} }
  new Function('module','exports','require',outputFiles[0].text)(mod,mod.exports,require)
  return mod.exports
}
function observar(){
  const v=load('src/core/lib/virginiaNetwork.ts')
  const t=v.buildVirginiaTree({rcePlena:1000,priceParity:10,nodeMode:'postmonetario'})
  const filas=[...t.positions.values()]
  const suma=(xs,f)=>Number(xs.reduce((a,b)=>a+f(b),0).toFixed(6))
  const pruebas=[0.1,0.9].flatMap(a=>[0,1].map(i=>{
    const cac={ALIM:a,ENER:a,SALU:a,HABI:a,PROD:a}
    const miembros=Array.from({length:i*5},(_,j)=>({name:'p'+j,signedSocialDNA:true}))
    const flujos=Array.from({length:i*20},()=>({})) // ics sólo lee longitud
    const vtos=v.virginiaRevenueShare(t,cac,miembros,flujos)
    const mj=v.checkVirginiaMJCompliance(t,cac,miembros,flujos)
    return {a,i,ley2:mj.law2,dictamen:mj.overall,ejemplo:vtos[0].basis,
      porNivel:[1,2,3].map(n=>{const xs=vtos.filter(x=>x.level===n);return [xs.length,xs[0].grossZNU,suma(xs,x=>x.grossZNU)]}),
      redondeado:suma(vtos,x=>x.grossZNU),vector:vtos.map(x=>x.grossZNU)}
  }))
  const estable=pruebas.every(p=>p.vector.every((x,j)=>x===pruebas[0].vector[j]))
  return {nominalUSD:t.totalUSD,znu:Number(t.totalZNU.toFixed(6)),totalRCEs:t.totalRCEs,agregadosSolapados:suma(filas,x=>x.totalReceived),
    caas:v.virginiaAsCaaSStream(t).usdcIn,activas:t.activeMembers,asignadas:filas.filter(p=>p.memberName).length,estable,
    pruebas:pruebas.map(({vector,...rest})=>rest)}
}
module.exports={observar,load}
if(require.main===module)console.log(JSON.stringify(observar()))
