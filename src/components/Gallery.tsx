import {useState, useEffect, useRef} from 'react'
import {Pause, Play} from 'lucide-react'
const images: Record<string,string[]> = {
instalacion:['nova-real/t3.jpg','Equipos instalados en fachada con escalera de servicio'],
exterior:['nova-real/f17.jpg','Unidad exterior en fachada'],
maps1:['nova-real/maps1.jpg','Servicio de refrigeración'],
maps2:['nova-real/maps2.jpg','Medición con manómetros'],
maps3:['nova-real/maps3.jpg','Electrónica de control'],
maps4:['nova-real/maps4.jpg','Minisplit instalado'],
maps5:['nova-real/maps5.jpg','Ventilador y evaporador'],
maps7:['nova-real/maps7.jpg','Unidad exterior en azotea'],
p3:['nova-real/p3.jpg','Refrigerador comercial'],
p5:['nova-real/p5.jpg','Tarjeta electrónica'],
p6:['nova-real/p6.jpg','Compresor en servicio'],
p7:['nova-real/p7.jpg','Técnico trabajando'],
p9:['nova-real/p9.jpg','Diagnóstico en sitio'],
p16:['nova-real/p16.jpg','Componentes de control'],
 cajas:['nova-real/cajas-mirage.webp','Minisplits Mirage en caja'],
 equipos:['nova-real/equipos-mirage.webp','Equipos Mirage con herramientas'],
 }
export const sets:Record<string,string[]> = {
 'instalacion-ac':['maps4','maps7'],
 'mantenimiento-preventivo':['p7','maps1'],
 'reparacion-refrigeracion':['p3','p6'],
 'fabricacion-ductos':['maps2','p16'],
 'sistemas-extraccion':['maps5','maps3'],
 'servicio-emergencia':['p9','p5']
}
export function Gallery({photos,label,className}:{photos:string[], label:string, className:string}){
 const [i,set]=useState(0)
 const [paused,pause]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches)
 const frame=useRef<HTMLDivElement>(null)
 const [visible,show]=useState(false)
 useEffect(()=>{
   const el=frame.current
   if(!el || !('IntersectionObserver' in window)){show(true);return}
   const observer=new IntersectionObserver(([entry])=>show(entry.isIntersecting))
   observer.observe(el)
   return ()=>observer.disconnect()
 },[])
 const start=useRef<number|null>(null)
 useEffect(()=>{
   if(paused || !visible)return
   const id=window.setTimeout(()=>set((i+1)%photos.length),6000)
   return ()=>clearTimeout(id)
 },[paused,visible,i,photos.length])
 return <div ref={frame} role="group" aria-label={'Fotos de '+label} className={'relative overflow-hidden touch-pan-y select-none bg-slate-100 '+className}
 onPointerDown={e=>{if((e.target as HTMLElement).closest('button'))return;start.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}}
 onPointerCancel={()=>start.current=null}
 onPointerUp={e=>{if(start.current===null)return;const delta=e.clientX-start.current;start.current=null;if(Math.abs(delta)>30)set((i+photos.length+(delta<0?1:-1))%photos.length)}}>
 <div className="absolute inset-0 flex motion-safe:transition-transform duration-1000 ease-out" style={{transform:'translateX(-'+i*100+'%)'}}>
 {photos.map((key,n)=><img key={key} draggable={false} aria-hidden={i!==n} loading="lazy" decoding="async" fetchPriority="low" src={'./src/assets/images/'+images[key][0]} alt={images[key][1]} className="h-full w-full shrink-0 object-cover"/>)}
 </div>
 <div className="absolute inset-x-0 bottom-0 flex items-center justify-center pb-1 pt-4 bg-gradient-to-t from-black/40 to-transparent text-white">
 {photos.map((key,n)=><button key={key} type="button" aria-label={'Foto '+(n+1)+' de '+label} aria-pressed={n===i} onClick={()=>set(n)} className="grid size-6 place-items-center"><span className={'rounded-full h-[3px] transition-colors '+(i===n?'w-5 bg-white':'w-5 bg-white/45')}/></button>)}
 <button type="button" className="absolute right-2 grid size-6 place-items-center drop-shadow-md" aria-label={(paused?'Reproducir ':'Pausar ')+label} onClick={()=>pause(!paused)}>{paused?<Play size={12}/>:<Pause size={12}/>}</button>
 </div></div>
}
