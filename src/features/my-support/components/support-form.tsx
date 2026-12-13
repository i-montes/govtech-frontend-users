import { useEffect,useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useWhatsappConsultation } from '../api/queries';
import { ApiError } from '@/lib/api/client';
import { MessageCircle, ShieldCheck } from 'lucide-react';
import { Field, FieldLabel, FieldError } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { PortalSelect } from '@/components/shared/portal-select';
import { PortalButton } from '@/components/shared/portal-button';
import { todayInColombia } from '@/lib/format';
import { documentOptions, supportFormSchema, type SupportFormValues, type WhatsappConsultation } from '../schemas';
export function SupportForm() {
 const consultation = useWhatsappConsultation();
 const [result, setResult] = useState<WhatsappConsultation | null>(null);
 const [message, setMessage] = useState('');
 const clearResult = () => { setResult(null); setMessage(''); consultation.reset(); };
 useEffect(() => {
  if (!result) return;
  const timeout = setTimeout(() => { setResult(null); setMessage('El enlace ha vencido. Puedes generar uno nuevo.'); }, result.vence_en_segundos * 1000);
  return () => clearTimeout(timeout);
 }, [result]);
 const submit = async (values: SupportFormValues) => {
  setResult(null); setMessage('');
  try { setResult(await consultation.trigger(values)); resetField('numero_documento'); resetField('fecha_expedicion'); }
  catch (error: unknown) { setMessage(error instanceof ApiError && error.status === 429 ? 'Has realizado varias consultas. Espera un minuto antes de intentarlo de nuevo.' : 'No pudimos preparar la consulta. Revisa los datos o inténtalo de nuevo.'); }
 };
 const [hydrated, setHydrated] = useState(false);
 useEffect(() => setHydrated(true), []);
 const { register, control, watch, handleSubmit, resetField, formState: { errors } } = useForm<SupportFormValues>({
 resolver: zodResolver(supportFormSchema), defaultValues: { numero_documento: '', fecha_expedicion: '' },
 });
 const documentType = watch('tipo_documento');
 return <form noValidate autoComplete="off" onSubmit={handleSubmit(submit)} aria-busy={consultation.isMutating} className="min-w-0 space-y-5 rounded-xl bg-card p-5 md:p-6" aria-labelledby="support-form-title"><fieldset disabled={!hydrated || consultation.isMutating} className="min-w-0 space-y-5"><legend className="sr-only">Datos de la consulta privada</legend>
 <h3 id="support-form-title" className="font-semibold text-subtitle">Datos de identificación</h3>

 <Controller name="tipo_documento" control={control} render={({ field }) => <div><PortalSelect id="document-type" label="Tipo de identificación" value={field.value ?? ''} onChange={value => { field.onChange(value); clearResult(); }} className="[&_[role=combobox]]:text-base" options={documentOptions} placeholder="Selecciona el tipo" invalid={!!errors.tipo_documento} errorId={errors.tipo_documento ? 'document-type-error' : undefined} /><FieldError id="document-type-error">{errors.tipo_documento?.message}</FieldError></div>} />
 <Field data-invalid={!!errors.numero_documento}><FieldLabel htmlFor="document-number">No. de identificación</FieldLabel><Input {...register('numero_documento', { onChange: clearResult })} id="document-number" type="text" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="next" inputMode={documentType === 'CC' ? 'numeric' : 'text'} maxLength={documentType === 'CC' ? 12 : 20} aria-invalid={!!errors.numero_documento} aria-describedby="document-number-help document-number-error" className="min-h-12 bg-warm-white px-3 text-base md:text-base" /><p id="document-number-help" className="text-note text-muted-foreground">{documentType === 'CC' ? 'Solo dígitos; conserva los ceros iniciales.' : 'Puedes escribir letras y números, sin espacios.'}</p><FieldError id="document-number-error">{errors.numero_documento?.message}</FieldError></Field>
 <Field data-invalid={!!errors.fecha_expedicion}><FieldLabel htmlFor="document-date">Fecha de expedición</FieldLabel><Input {...register('fecha_expedicion', { onChange: clearResult })} id="document-date" type="date" lang="es-CO" min="1900-01-01" max={todayInColombia()} aria-invalid={!!errors.fecha_expedicion} aria-describedby="document-date-help document-date-error" className="min-h-12 min-w-0 max-w-full bg-warm-white px-3 text-base md:text-base" /><p id="document-date-help" className="text-note text-muted-foreground">Selecciona día, mes y año de expedición.</p><FieldError id="document-date-error">{errors.fecha_expedicion?.message}</FieldError></Field>
 <PortalButton type="submit" disabled={consultation.isMutating} className="w-full gap-2 touch-manipulation"><MessageCircle aria-hidden="true" className="size-5" />{consultation.isMutating ? 'Preparando consulta…' : 'Consultar mis ayudas'}</PortalButton>
 <p className="flex gap-3 text-note text-muted-foreground"><ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-primary" />Al consultar, enviamos estos tres datos al servicio de Veridia para preparar un enlace temporal. El enlace de WhatsApp contiene un código, sin tus datos de identificación.</p>
  {consultation.isMutating && <p role="status" className="text-secondary-copy text-muted-foreground">Preparando el acceso a la consulta…</p>}
 {message && <p role="alert" className="rounded-lg border bg-cream p-4 text-secondary-copy">{message}</p>}
 {result && <div role="status" className="space-y-3 rounded-lg border bg-cream p-4"><p className="text-secondary-copy">Tu enlace temporal está listo. Continúa en WhatsApp para realizar la consulta.</p><PortalButton asChild className="w-full gap-2"><a href={result.enlace} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" data-astro-prefetch="false"><MessageCircle aria-hidden="true" className="size-5" />Continuar en WhatsApp<span className="sr-only"> (abre otra ventana)</span></a></PortalButton><p className="text-note text-muted-foreground">El enlace es de un solo uso y vence en {Math.ceil(result.vence_en_segundos / 60)} minutos.</p></div>}
 </fieldset><noscript>El formulario requiere JavaScript para evitar el envío de documentos mediante navegación. Activa JavaScript para continuar.</noscript></form>;
}
