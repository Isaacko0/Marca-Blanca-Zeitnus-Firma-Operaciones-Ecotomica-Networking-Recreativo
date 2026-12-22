"""Desde la raíz: python -X utf8 scripts/virginia/validar.py. Sólo biblioteca estándar."""
from itertools import product
from fractions import Fraction
from pathlib import Path
import json

def verificar(expresion, detalle='descuadre'):
    if not expresion:
        raise ValueError(str(detalle))

def cargar(nombre):
    return json.loads(Path('docs/'+nombre+'.json').read_text(encoding='utf-8'))

def repartir(f, tabla):
    total=sum(tabla.values())
    cuotas={i: Fraction(f*w, total) for i,w in tabla.items()}
    pagos={i:int(q) for i,q in cuotas.items()}
    for i in sorted(cuotas, key=lambda i:(pagos[i]-cuotas[i], i))[:f-sum(pagos.values())]:
        pagos[i]+=1
    return pagos

def calcular(f,j=-1,p=0):
    # Perfil sintético independiente por actor y círculo (escala 0–10).
    matrices=[{'A':(8,8,6,7,3,10,5),'B':(3,5,2,4,6,8,9)}, {'B':(5,9,3,8,4,7,4)},
              {'A':(7,9,8,6,8,4,3),'C':(5,6,5,7,10,4,5)}, {'D':(4,8,4,9,5,7,7),'C':(8,6,5,7,9,6,6)}]
    grupos=repartir(f,dict(enumerate([15,20,35,30])))
    a=dict.fromkeys('ABCD',0)
    for g,matriz in enumerate(matrices):
        w={}
        for actor, perfil in matriz.items():
            vector=[1000*t for t in perfil]
            if g==2 and actor=='A' and j>=0:vector[j]=p
            w[actor]=sum(x*y for x,y in zip(vector,[25,20,15,15,10,10,5]))
        for i,n in repartir(grupos[g],w).items(): a[i]+=n
    return list(a.values())

v=cargar('virginia_pose_resultados'); s=cargar('spp_resultados')
verificar(v['anterior']['estable'] and v['anterior']['nominalUSD']==33000 and v['anterior']['asignadas']==0)
verificar(len(v['anterior']['pruebas'])==4 and all(p['redondeado']==3300.06 for p in v['anterior']['pruebas']))
verificar([a['monto'] for a in v['base']['actores']]==calcular(2000000))
verificar([a['monto'] for a in v['igual']['actores']]==[500000,550000,650000,300000])
verificar(v['cota']['intervalo']==[0,563466] and v['hogar']['car']==563466/75000000)
verificar({v['tema']:v['senales'] for v in v['demanda']}==dict(ALIMENTO=320,VIVIENDA=250,AUTOMATIZACION=180,ENERGIA=150,HERRAMIENTAS=100))

def matriz(filas,*ejes):
    verificar([tuple(f[:len(ejes)]) for f in filas]==list(product(*ejes)), 'malla incompleta o repetida')

matriz(v['caja'],range(80,121,10),[18000,20000,22000,26000],[0,2000,5000],range(-1,4))
for esc,cost,res,t,ing,pen,deficit,f,*actores in v['caja']:
    atraso=[15000,10000,10000,5000,0][t]*esc
    net=40000*esc-atraso-100*(cost+res)
    verificar([ing,pen,deficit,f]==[40000*esc-atraso,atraso,max(0,-net),max(0,net)])
    verificar(actores==calcular(f) and sum(actores)==f)
matriz(v['sensibilidad'],range(7),range(0,10001,2500))
for j,p,*actores in v['sensibilidad']:verificar(actores==calcular(2000000,j,p))
verificar([(q[0],q[1],q[3],q[4]) for q in v['red']]==list(product([3,9,27],range(0,101,25),[0,60,180,300,600],[0,540,16200])))
for n,tasa,buenos,c,k,sep,coop,ahorro,minimo in v['red']:
    intentos=n*n-n
    comprobar=next((i for i in range(intentos+1) if i*600>intentos*c+k),None)
    verificar(buenos==intentos*tasa//100 and minimo==comprobar and sep==n*n*600)
    verificar(ahorro==buenos*600-intentos*c-k==sep-coop)
verificar(v['vivienda']==[[x,y,y/x,x-y] for x,y in zip([750000,750000,600000,450000,350000,300000],[0,150000,150000,250000,350000,450000])])
matriz(s['malla'],['promesa','presentada','entregada','aceptada','extinguida'],[15,31],[12,45],[False,True],[250000,500000],[0,50,100])
for fase,dia,abono,cond,fondo,ahorro,*valores in s['malla']:
    exito=fase=='extinguida' and dia<=30
    sustituye=130000 if exito else 0
    sub=0 if cond else 100000
    ingreso=sub+fondo//2
    objetivo=750000-2000*ahorro
    faltante=objetivo+10000-sustituye-ingreso
    # Recalcular la falta de caja cada día sin reutilizar la ordenación del motor.
    pico=max(10000*(d>=dia)+(objetivo-70000-sustituye)*(d>=30)+70000*(d>=60)-sub*(d>=10)-(fondo//2)*(d>=abono) for d in range(61))
    verificar(valores==[100*ingreso,100*(sustituye-10000),100*objetivo,100*faltante,100*pico,int(not exito)])
z=s['resumen'];verificar(z['brecha']==8000000 and z['pico']==8000000 and not z['compatible'] and z['pagoAutorizado'] is False)
verificar(z['carComercial']==25/55 and z['carCaja']==35/55 and z['carMixto']==47/55)
verificar(len(set(tuple(i.values()) for i in s['red']))==len(s['red'])==27)
verificar([r['capf'] for r in s['retiros']]==[1,.05,.95] and s['retiros'][2]['faltan']==['UNION'])
verificar(dict(s['libro']['saldos'])=={'ZAM':-200,'FAB':100,'GDL':100})
verificar([t[0] for t in s['ieResultados']]==[0,1,101,10**10,10**10+1])
for bruto,tasa,neto,u,w,h,resto in s['ieResultados']:
    verificar(tasa==bruto*(10 if bruto<=10**10 else 7)//100 and bruto==tasa+neto and neto==u+w+h+resto)
    verificar([u,w,h]==[neto//2,neto//3,neto//6])
verificar(s['nivel']==[[1,3,3,3,1100000],[2,9,12,11,300000],[3,27,39,33,100000]])
verificar(s['metas']==[[p,7500*(100-p),750000-5000*p,1875000-12500*p,3750000-25000*p] for p in (0,20,35,50,65,80,90)])
verificar(s['cartera']==[[p,7974*p,7974*p/750000] for p in (100,50,35,15)])
print({'caja':len(v['caja']),'transferencia':len(v['red']),'sensibilidad':len(v['sensibilidad']),'spp':len(s['malla']),
       'sin_fondo':sum(f[7]==0 for f in v['caja']),'ahorran':sum(f[7]>0 for f in v['red']),'pico_superior':sum(f[10]>f[9] for f in s['malla'])})
