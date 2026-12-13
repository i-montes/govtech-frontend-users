import { useState } from 'react';
import { supportPortalUrl } from '@/lib/portal/navigation';
import { ArrowUpRight, House, Headset, Menu, X } from 'lucide-react';
import { Sheet,SheetContent,SheetTrigger,SheetTitle,SheetDescription,SheetClose } from '@/components/ui/sheet';
import { PortalButton } from '@/components/shared/portal-button';
import { PortalSelect } from '@/components/shared/portal-select';
import { QueryStatus } from '@/components/shared/query-status';
import { cn } from '@/lib/utils';
import logo from '@/assets/veridia/transparency-logo.svg?url';
import { observatoryNavigation,observatoryHref,observatoryCities,type ObservatorySection } from '../navigation';
import { useTerritory,useTerritories,useOverview } from '../api/queries';
import { formatDate } from '@/lib/format';
import { isDemo } from '@/lib/portal/query';
export function PortalLinks({close}:{close?:()=>void}){return <nav aria-label="Otros portales de Veridia" className="grid gap-1 border-t pt-3"><a href="/" onClick={close} className="flex min-h-11 items-center gap-2 rounded-md px-3 py-2 text-label hover:bg-accent"><House className="size-4 shrink-0" aria-hidden="true"/>Visitar portal de ciudadanía<ArrowUpRight className="ml-auto size-4 shrink-0" aria-hidden="true"/></a><a href={supportPortalUrl} target="_blank" rel="noopener noreferrer" onClick={close} className="flex min-h-11 items-center gap-2 rounded-md px-3 py-2 text-label hover:bg-accent"><Headset className="size-4 shrink-0" aria-hidden="true"/>Soporte<ArrowUpRight className="ml-auto size-4 shrink-0" aria-hidden="true"/></a></nav>;}
function Links({section,close}:{section:ObservatorySection;close?:()=>void}){const {city}=useTerritory();return <nav aria-label="Secciones de Transparencia" className="grid gap-1">{observatoryNavigation.map(item=><a key={item.id} href={observatoryHref(item.slug,city||'Cali')} aria-current={item.id===section?'page':undefined} onClick={close} className={cn('flex min-h-11 items-center gap-3 rounded-md px-3 py-3 text-label font-medium transition-colors motion-reduce:transition-none',item.id===section?'bg-primary text-primary-foreground':'hover:bg-accent')}><item.icon className="size-4 shrink-0" aria-hidden="true"/>{item.label}</a>)}</nav>;}
export function ObservatoryNavigation({section,mobile=false}:{section:ObservatorySection;mobile?:boolean}){
 const [open,setOpen]=useState(false);
 if(!mobile)return <div className="space-y-6"><Links section={section}/><PortalLinks/><DataSourceNotice/><p className="text-note text-muted-foreground">Información agregada.<br/>Sin datos personales.</p></div>;
 return <Sheet open={open} onOpenChange={setOpen}><SheetTrigger asChild><PortalButton variant="outline" className="gap-2 text-label"><Menu className="size-4" aria-hidden="true"/>Menú</PortalButton></SheetTrigger><SheetContent side="top" showCloseButton={false} className="observatory-theme max-h-dvh gap-5 overflow-y-auto overscroll-contain bg-card p-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-none motion-reduce:animate-none"><div className="flex items-center justify-between gap-3"><img src={logo} width="210" height="55" alt="Veridia Transparencia" className="h-auto w-40"/><SheetClose asChild><PortalButton variant="outline" aria-label="Cerrar menú"><X className="size-4" aria-hidden="true"/>Cerrar</PortalButton></SheetClose></div><SheetTitle className="sr-only">Navegación de Transparencia</SheetTitle><SheetDescription className="sr-only">Selecciona una vista del observatorio o visita otro portal.</SheetDescription><Links section={section} close={()=>setOpen(false)}/><PortalLinks close={()=>setOpen(false)}/></SheetContent></Sheet>;
}
export function TerritorySelector(){
 const {city,setCity}=useTerritory();const query=useTerritories();
 return <QueryStatus {...query} onRetry={()=>void query.mutate()} loading={<p className="text-label text-muted-foreground">Cargando territorios…</p>}>{data=><PortalSelect allowEmpty={false} id="observatory-city" label="Territorio" value={city} onChange={setCity} options={observatoryCities.map(name=>{const department=data.departamentos.find(d=>d.municipios.some(m=>m.municipio===name))?.departamento;return {id:name,nombre:department?name+' · '+department:name};})} />}</QueryStatus>;
}
export function DataSourceNotice(){return <p className="text-note text-muted-foreground">{isDemo?'Datos de demostración. El detalle omite registros identificables; los totales pertenecen al inventario.':'Datos agregados. El detalle omite registros identificables; los totales pertenecen al inventario.'}</p>;}
export function CutDate(){const query=useOverview();return <p className="rounded-md bg-muted px-3 py-3 text-note">Corte · {query.data?formatDate(query.data.fecha_corte):'Consultando…'}</p>;}

export function ObservatoryLogo(){const {city}=useTerritory();return <a href={observatoryHref('',city||'Cali')} aria-label="Veridia Transparencia, panorama" className="shrink-0"><img src={logo} width="285" height="75" alt="Veridia Transparencia" className="h-auto w-[152px] min-[375px]:w-[180px] md:w-[220px] xl:w-[285px]"/></a>;}