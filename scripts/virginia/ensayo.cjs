// Desde la raíz: node scripts/virginia/ensayo.cjs [--comprobar] [--pose ruta-al-TS-local]
const { load, observar } = require('./contraste.cjs')
const fs = require('node:fs'), assert = require('node:assert/strict')
const archivo='src/core/lib/virginiaPose.ts', m=load(archivo)
const mision='HUERTO', dia=30
const lineas=[[100,150],[20,500],[10,1000],[500,10]]
const servicios=lineas.map(([n,p],i)=>({id:'S'+i,mision,dia:20,origen:'servicio-externo',pagador:'X'+i,
  cobrado:n*p*100,devuelto:0,costo:0,conciliado:true,entregado:true}))
// Cada cifra de entrada es una décima, no una medición de un hogar.
const rubrica=[['C1','A',[8,8,6,7,3,10,5]],['C1','B',[3,5,2,4,6,8,9]],['C2','B',[5,9,3,8,4,7,4]],
 ['C3','A',[7,9,8,6,8,4,3]],['C3','C',[5,6,5,7,10,4,5]],['C4','D',[4,8,4,9,5,7,7]],['C4','C',[8,6,5,7,9,6,6]]]
const aportes=rubrica.map(([circulo,actor,p],i)=>({hecho:'H'+i,evidencia:'E'+i,mision,dia:25,actor,circulo,
 revisor:'J'+i,estado:'revisado',puntos:p.map(x=>1000*x)}))
const c={mision,dia,fijo:2000000,provision:0,veto:false,servicios,aportes}
const origen={mision,corte:dia,asignacion:10000}
const pose={ingresos:4000000,costos:2000000,pendiente:0,imputable:2000000,retorno:800000,beneficio:40000,pose:'compatible parcial'}
const opt=process.argv.indexOf('--pose')
if(opt!==-1){
  // Integración opcional verificada con la rama hermana. Usar únicamente código local revisado.
  const {cuenta}=load(process.argv[opt+1])
  const entrada={...origen,autor:'A',panel:['X0'],veto:false,meta:{materiales:50000000,servicios:5000000,trabajo:15000000,reserva:5000000},
    fijo:c.fijo,fijoRetorno:0,ventas:servicios.map(({origen,...v},i)=>({...v,ordinario:i?0:700000,retornoDe:i?null:'AHORRO',revisor:i?null:'REV2'})),
    efectos:[{id:'AHORRO',mision,dia:10,tercero:'X0',tipo:'externo',referencia:100000,observado:50000,adaptar:10000,dano:0,atribucion:10000,revisor:'REV1',estado:'revisado'}]}
  for(const caso of ['base','veto','incompleto','ordinario','reserva']){
    const e=structuredClone(entrada), k=structuredClone(c)
    if(caso==='veto')e.efectos[0].dano=50000
    if(caso==='incompleto')e.efectos[0].observado=null
    if(caso==='ordinario')e.ventas[0].ordinario=1500000
    if(caso==='reserva')k.provision=1600000
    const r=cuenta(e), salida=m.acotarRetorno(k,'A',e,r)
    if(caso==='base')for(const [a,b] of Object.entries(pose))assert.equal(r[a],b)
    if(caso==='veto'||caso==='incompleto')assert.equal(salida.intervalo,null)
    if(caso==='ordinario')assert.deepEqual(salida.intervalo,[0,0])
    console.log('PoSE/1',caso,JSON.stringify(salida))
  }
}
const totales={ALIMENTO:320,VIVIENDA:250,AUTOMATIZACION:180,ENERGIA:150,HERRAMIENTAS:100}
const demanda=m.mapearNecesidades(Object.entries(totales).flatMap(([tema,n])=>Array.from({length:n},(_,i)=>({tema,persona:tema+i,permiso:true}))))
const caja=[]
for(const escala of [80,90,100,110,120])for(const fijo of [18000,20000,22000,26000])for(const provision of [0,2000,5000])for(const demora of [-1,0,1,2,3]){
 const x={...c,provision:provision*100,fijo:fijo*100,servicios:servicios.map((s,i)=>({...s,cobrado:s.cobrado*escala/100,conciliado:i!==demora}))}
 const r=m.simularVirginia(x)
 caja.push([escala,fijo,provision,demora,r.ingresos,r.pendiente,r.deficit,r.fondo,...r.actores.map(a=>a.monto)])
}
const red=[]
for(const n of [3,9,27])for(const tasa of [0,25,50,75,100])for(const adaptar of [0,60,180,300,600])for(const coordinar of [0,540,16200]){
 const exitos=Math.floor(n*(n-1)*tasa/100), r=m.ensayarRed(n,exitos,600,adaptar,coordinar)
 red.push([n,tasa,exitos,adaptar,coordinar,r.separados,r.compartidos,r.ahorro,r.minimo])
}
const vivienda=[[750000,0],[750000,150000],[600000,150000],[450000,250000],[350000,350000],[300000,450000]].map(([costo,neto])=>[costo,neto,neto/costo,costo-neto])
const sensibilidad=[]
for(let j=0;j<7;j++)for(const valor of [0,2500,5000,7500,10000]){
 const x=structuredClone(c);x.aportes[3].puntos[j]=valor
 const r=m.simularVirginia(x);sensibilidad.push([j,valor,...r.actores.map(a=>a.monto)])
}
const informe={version:'VPR-01',naturaleza:'sintética, sin liquidación',anterior:observar(),entrada:c,demanda,origen,pose,
 base:m.simularVirginia(c),igual:m.simularVirginia(c,'igual'),hogar:m.cobertura(c,'A',75000000),
 cota:m.acotarRetorno(c,'A',origen,pose),vivienda,caja,red,sensibilidad}
const destino='docs/virginia_pose_resultados.json', texto=JSON.stringify(informe)+'\n'
if(process.argv.includes('--comprobar'))assert.equal(fs.readFileSync(destino,'utf8').replaceAll('\r\n','\n'),texto)
else fs.writeFileSync(destino,texto)
console.log(JSON.stringify({base:informe.base.actores,igual:informe.igual.actores,hogar:informe.hogar,cota:informe.cota,
 caja:caja.length,sinFondo:caja.filter(a=>!a[7]).length,red:red.length,ahorran:red.filter(a=>a[7]>0).length,
 sensibilidad:sensibilidad.length,ejemplo:m.ensayarRed(27,351,600,180,16200)}))
