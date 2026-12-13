import { useState } from 'react';
import { X } from 'lucide-react';
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription, SheetClose } from '@/components/ui/sheet';
import { PortalButton } from '@/components/shared/portal-button';
import { navigation } from '@/lib/portal/navigation';
import { cn } from '@/lib/utils';
import logo from '@/assets/veridia/logo.svg?url';
export function MobileMenu({ path }: { path: string }) {
 const [open, setOpen] = useState(false);
 return <Sheet open={open} onOpenChange={setOpen}><SheetTrigger asChild><PortalButton variant="outline" className="min-h-11 border-roast px-5 text-secondary-copy">Menú</PortalButton></SheetTrigger>
 <SheetContent side="top" showCloseButton={false} className="max-h-dvh gap-6 overflow-y-auto overscroll-contain border-border bg-warm-white p-6 pb-[calc(2rem+env(safe-area-inset-bottom))] shadow-none motion-reduce:animate-none">
 <div className="flex items-center justify-between gap-4"><img src={logo} width="120" height="41" alt="Veridia Ciudadanía" /><SheetClose asChild><PortalButton variant="outline" aria-label="Cerrar menú" className="gap-2 text-secondary-copy"><X className="size-4" aria-hidden="true" />Cerrar</PortalButton></SheetClose></div>
 <SheetTitle className="sr-only">Navegación principal</SheetTitle><SheetDescription className="sr-only">Explora el portal ciudadano de VERIDIA.</SheetDescription>
 <nav aria-label="Navegación móvil" className="grid gap-2">{navigation.map(link => <a key={link.href} href={link.href} aria-current={link.active(path) ? 'page' : undefined} onClick={() => setOpen(false)} className={cn('rounded-md px-4 py-4 font-semibold text-petrol hover:bg-sand', link.active(path) && 'bg-sand')}>{link.label}</a>)}</nav>
 </SheetContent></Sheet>;
}

