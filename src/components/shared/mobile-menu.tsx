import { useState } from 'react';
import { X,ArrowUpRight,ChartNoAxesCombined,Headset } from 'lucide-react';
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription, SheetClose } from '@/components/ui/sheet';
import { PortalButton } from '@/components/shared/portal-button';
import { navigation, supportPortalUrl } from '@/lib/portal/navigation';
import { cn } from '@/lib/utils';
import logo from '@/assets/veridia/logo.svg?url';
export function MobileMenu({ path,portalsOnly=false }: { path:string;portalsOnly?:boolean }) {
 const [open,setOpen]=useState(false);
 return <Sheet open={open} onOpenChange={setOpen}><SheetTrigger asChild><PortalButton variant="outline" className="min-h-11 border-roast px-5 text-secondary-copy">{portalsOnly?'Portales':'Menú'}</PortalButton></SheetTrigger>
 <SheetContent side="top" showCloseButton={false} className="max-h-dvh gap-6 overflow-y-auto overscroll-contain border-border bg-warm-white p-6 pb-[calc(2rem+env(safe-area-inset-bottom))] shadow-none motion-reduce:animate-none">
 <div className="flex items-center justify-between gap-4"><img src={logo} width="120" height="41" alt="Veridia Ciudadanía" /><SheetClose asChild><PortalButton variant="outline" aria-label="Cerrar menú" className="gap-2 text-secondary-copy"><X className="size-4" aria-hidden="true" />Cerrar</PortalButton></SheetClose></div>
 <SheetTitle className="sr-only">{portalsOnly?'Portales de Veridia':'Navegación principal'}</SheetTitle><SheetDescription className="sr-only">Explora los portales de VERIDIA.</SheetDescription>
 {!portalsOnly&&<nav aria-label="Navegación móvil" className="grid gap-2">{navigation.map(link=><a key={link.href} href={link.href} aria-current={link.active(path)?'page':undefined} onClick={()=>setOpen(false)} className={cn('rounded-md px-4 py-4 font-semibold text-petrol hover:bg-sand',link.active(path)&&'bg-sand')}>{link.label}</a>)}</nav>}
 <nav aria-label="Otros portales de Veridia" className="grid gap-2 border-t pt-3"><a href="/transparencia" onClick={()=>setOpen(false)} className="flex min-h-11 items-center gap-3 rounded-md px-3 py-3 text-label font-medium hover:bg-sand"><ChartNoAxesCombined className="size-5 shrink-0" aria-hidden="true"/>Visitar portal de transparencia<ArrowUpRight className="ml-auto size-4 shrink-0" aria-hidden="true"/></a><a href={supportPortalUrl} target="_blank" rel="noopener noreferrer" onClick={()=>setOpen(false)} className="flex min-h-11 items-center gap-3 rounded-md px-3 py-3 text-label font-medium hover:bg-sand"><Headset className="size-5 shrink-0" aria-hidden="true"/>Ingresar como funcionario<ArrowUpRight className="ml-auto size-4 shrink-0" aria-hidden="true"/></a></nav>
 </SheetContent></Sheet>;
}
