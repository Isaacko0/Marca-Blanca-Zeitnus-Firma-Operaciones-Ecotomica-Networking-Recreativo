// Laboratorio desconectado. Desde la raíz: node scripts/virginia/federacion.cjs --comprobar
const {load}=require('./contraste.cjs')
const fs=require('node:fs'), assert=require('node:assert/strict')
const archivo='src/core/lib/aprovisionamientoSimbiotico.ts'
const s=load(archivo), v=load('src/core/lib/virginiaPose.ts')
const ie=load('src/core/lib/ie-protocol.ts'), fee=load('src/core/lib/ie-protocol-fee.ts'), math=load('src/core/lib/ie-rce-math.ts')
const posiciones=[3n,2n,1n].map((effectiveWeight,i)=>({id:`P${i}`,effectiveWeight}))
const ieResultados=[0n,1n,101n,10000000000n,10000000001n].map(bruto=>{
 const {fee:comision,net}=fee.ieSplit(bruto), cuotas=ie.ieCalculatePayouts(posiciones,net)
 const control=ie.ieVerifyConservation(cuotas,net)
 assert(control.valid && fee.ieVerifyConservation(bruto));assert.equal(control.distributed+control.dust+comision,bruto)
 return [bruto,comision,net,...cuotas.values(),control.dust].map(Number)
})
const nivel=[1,2,3].map(k=>[k,math.iePhysicalPersons(k),math.iePositionsTotal(k),math.ieCoefficient(k),math.ieOneRce(3300000n,k)].map(Number))
// Hipótesis nueva: 500 000 de fondo y dos expedientes disjuntos para A; no se le da todo el fondo.
const mision='ZAM-HAB-001',actor='A'
const produccion={mision,dia:60,fijo:20000000,provision:0,veto:false,
 servicios:[{id:'VENTA',mision,dia:7,origen:'servicio-externo',pagador:'CLIENTE',cobrado:70000000,devuelto:0,costo:0,conciliado:true,entregado:true}],
 aportes:['C1','C2','C3','C4'].map((circulo,i)=>({hecho:'H'+i,evidencia:'E'+i,mision,dia:8,actor:i%2?'B':'A',circulo,revisor:'J',estado:'revisado',puntos:[0,8000,0,0,4000,0,0]}))}
const ejemplo={mision,actor,produccion,
 necesidad:[['PLAN','insumo',100000,80000],['EQUIPO','insumo',100000,70000],['FAB','insumo',300000,50000],['LABOR','trabajo',180000,0],['FONDO','reserva',70000,0]].map(([id,clase,b,e])=>({id,clase,base:b*100,evitado:e*100,vence:id==='FONDO'?60:30})),
 acuerdo:{dia:1,confirmado:true,salidaProtegida:true,cuidados:true,objetado:false},desafio:{hitos:5,revisados:5},
 compromisos:[{obligacion:'O1',hecho:'D1',partida:'FAB',proveedor:'TALLER',dia:15,via:'CLC',fase:'extinguida',aceptadaPor:'A',constancia:'ACTA',sustitucion:13000000,costeCumplir:1000000}],
 evidencia:{revisor:'V',funciona:true,dano:false,retorno:'pendiente'},
 conciliacion:[{id:'R1',dia:12,origen:'cuota',emisor:'TESORERIA',centavos:25000000,conciliado:true,condicionado:false},
 {id:'R2',dia:10,origen:'patrocinio',emisor:'EXTERNO',centavos:10000000,conciliado:true,condicionado:false}]}
const fases=['promesa','presentada','entregada','aceptada','extinguida']
const malla=[]
for(const fase of fases)for(const dia of [15,31])for(const abono of [12,45])for(const condicionado of [false,true])for(const fondo of [250000,500000])for(const rebaja of [0,50,100]){
 const x=structuredClone(ejemplo), p=x.compromisos[0];p.fase=fase;p.dia=dia;p.aceptadaPor=fases.indexOf(fase)>2?'A':''
 x.conciliacion[0].dia=abono;x.conciliacion[0].centavos=fondo*50;x.conciliacion[1].condicionado=condicionado
 x.produccion.servicios[0].cobrado=x.produccion.fijo+fondo*100
 for(const r of x.necesidad)r.evitado=r.evitado*rebaja/100
 const z=s.corteSPP(x)
 malla.push([fase,dia,abono,condicionado,fondo,rebaja,z.efectivo,z.netoEspecie,z.ajustado,z.brecha,z.pico,z.pendientes])
}
const recursos=[{id:'ESTRUCTURA',peso:95,demanda:5,critico:true,ofertas:[{nodo:'ZAM',util:7,reservaLocal:2}]},
 {id:'UNION',peso:5,demanda:1,critico:true,ofertas:[{nodo:'GDL',util:2,reservaLocal:1}]}]
const retiros=[undefined,'ZAM','GDL'].map(n=>s.pruebaFederada(recursos,true,true,1,n))
const intercambios=[['ZAM','FAB',400,true],['FAB','GDL',300,false],['GDL','ZAM',200,false]].map(([de,a,tq,bilateral],i)=>({folio:'T'+i,de,a,tq,bilateral,global:!bilateral}))
const libro=s.ensayoTQ(intercambios)
assert.throws(()=>s.ensayoTQ([{...intercambios[0],tq:2000}]))
const resumen=s.corteSPP(ejemplo)
const red=['HABITAR','SUBSISTIR','REGENERAR'].flatMap((rama,j)=>[['VIVIENDA','ENERGIA','FABRICACION'],['ALIMENTO','AGUA','CUIDADOS'],['SUELO','BIODIVERSIDAD','CONOCIMIENTO']][j].flatMap(capacidad=>['CONSTRUIR','OPTIMIZAR','REPLICAR'].map(paso=>({rama,capacidad,paso}))))
const productos=[30000,15000,12000,10000,12000,15000,15000,10000,5000], margenes=[40,70,60,75,50,35,60,50,80]
const mensual=productos.reduce((s,p,i)=>s+p*margenes[i]/100,0)
const cartera=[100,50,35,15].map(p=>[p,mensual*12*p/100,mensual*12*p/100/750000])
const metas=[0,20,35,50,65,80,90].map(q=>{const nominal=750000*(100-q)/100;const protegido=250000+500000*(100-q)/100;return [q,nominal,protegido,protegido*5/2,protegido*5]})
const simple={version:'SPP/0.2',origen:'ejercicio; no son transacciones',ieResultados,nivel,ejemplo,resumen,malla,recursos,retiros,intercambios,libro,red,cartera,metas}
const ruta='docs/spp_resultados.json', output=JSON.stringify(simple)+'\n'
if(process.argv.includes('--comprobar'))assert.equal(fs.readFileSync(ruta,'utf8').replaceAll('\r\n','\n'),output)
else fs.writeFileSync(ruta,output)
const opt=process.argv.indexOf('--visor')
if(opt>=0){
 const js=require('esbuild').buildSync({stdin:{contents:`export * from './${archivo}';export * from './src/core/lib/virginiaPose.ts'`,resolveDir:process.cwd(),loader:'ts'},bundle:true,write:false,format:'iife',globalName:'LAB',target:'es2020',metafile:true})
 assert.deepEqual(Object.keys(js.metafile.inputs).sort(),['<stdin>',archivo,'src/core/lib/virginiaPose.ts'].sort())
 const vin=JSON.parse(fs.readFileSync('docs/virginia_pose_resultados.json','utf8')).entrada
 const final=fs.readFileSync('scripts/virginia/visor.html','utf8').replace('/*MOTOR*/',()=>js.outputFiles[0].text).replace('/*CASO*/',()=>JSON.stringify({ejemplo,recursos,vin}))
 fs.writeFileSync(process.argv[opt+1],final)
}
console.log(JSON.stringify({ieResultados,nivel,resumen,libro,retiros,cartera,metas:metas.at(-1),malla:malla.length}))
