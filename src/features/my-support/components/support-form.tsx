import { MessageCircle, ShieldCheck } from 'lucide-react';
import { PortalButton } from '@/components/shared/portal-button';
import { env } from '@/lib/env';
export function SupportForm() {
 return <section className="min-w-0 space-y-5 rounded-lg bg-card px-4 py-6 md:p-6 xl:p-7" aria-labelledby="support-form-title">
 <h3 id="support-form-title" className="text-2xl font-semibold">Consulta en WhatsApp</h3>
 <p className="text-sm leading-relaxed text-muted-foreground">Consulta tus ayudas directamente en el canal oficial. No necesitas ingresar documentos ni fechas de expedición en este portal.</p>
 {env.PUBLIC_WHATSAPP_NUMBER ? <PortalButton asChild className="w-full gap-2"><a href={'https://wa.me/' + env.PUBLIC_WHATSAPP_NUMBER} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" className="size-5" />Continuar en WhatsApp</a></PortalButton> : <><PortalButton disabled className="w-full gap-2"><MessageCircle aria-hidden="true" className="size-5" />Continuar en WhatsApp</PortalButton><p role="status" className="text-sm text-muted-foreground">El número oficial de WhatsApp está pendiente de confirmación. Consulta los canales oficiales de la entidad responsable.</p></>}
 <p className="flex gap-3 text-xs leading-relaxed text-muted-foreground"><ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-primary" />Tu información personal se gestiona únicamente en el canal oficial.</p>
 </section>;
}
