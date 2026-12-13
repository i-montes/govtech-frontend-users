import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MessageCircle, ShieldCheck } from 'lucide-react';
import { Field, FieldLabel, FieldError } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { PortalSelect } from '@/components/shared/portal-select';
import { PortalButton } from '@/components/shared/portal-button';
import { todayInColombia } from '@/lib/format';
import { documentOptions, supportFormSchema, type SupportFormValues } from '../schemas';
export function SupportForm() {
 const [validated, setValidated] = useState(false);
 const { register, control, watch, handleSubmit, formState: { errors } } = useForm<SupportFormValues>({
 resolver: zodResolver(supportFormSchema), defaultValues: { numero_documento: '', fecha_expedicion: '' },
 });
 const documentType = watch('tipo_documento');
 return <form noValidate autoComplete="off" onSubmit={handleSubmit(() => setValidated(true))} onChange={() => setValidated(false)} className="min-w-0 space-y-5 rounded-xl bg-card p-5 md:p-6" aria-labelledby="support-form-title">
 <h3 id="support-form-title" className="font-semibold text-subtitle">Datos de identificación</h3>
 <p className="text-secondary-copy text-muted-foreground">Completa los tres campos. La consulta todavía no está habilitada.</p>
 <Controller name="tipo_documento" control={control} render={({ field }) => <div><PortalSelect id="document-type" label="Tipo de identificación" value={field.value ?? ''} onChange={value => { field.onChange(value); setValidated(false); }} options={documentOptions} placeholder="Selecciona el tipo" invalid={!!errors.tipo_documento} errorId={errors.tipo_documento ? 'document-type-error' : undefined} /><FieldError id="document-type-error">{errors.tipo_documento?.message}</FieldError></div>} />
 <Field data-invalid={!!errors.numero_documento}><FieldLabel htmlFor="document-number">No. de identificación</FieldLabel><Input {...register('numero_documento')} id="document-number" inputMode={documentType === 'CC' ? 'numeric' : 'text'} maxLength={documentType === 'CC' ? 12 : 20} aria-invalid={!!errors.numero_documento} aria-describedby="document-number-help document-number-error" className="min-h-12 bg-warm-white px-3 text-body" /><p id="document-number-help" className="text-note text-muted-foreground">{documentType === 'CC' ? 'Solo dígitos; conserva los ceros iniciales.' : 'Puedes escribir letras y números, sin espacios.'}</p><FieldError id="document-number-error">{errors.numero_documento?.message}</FieldError></Field>
 <Field data-invalid={!!errors.fecha_expedicion}><FieldLabel htmlFor="document-date">Fecha de expedición</FieldLabel><Input {...register('fecha_expedicion')} id="document-date" type="date" lang="es-CO" min="1900-01-01" max={todayInColombia()} aria-invalid={!!errors.fecha_expedicion} aria-describedby="document-date-help document-date-error" className="min-h-12 min-w-0 bg-warm-white px-3 text-body" /><p id="document-date-help" className="text-note text-muted-foreground">Selecciona día, mes y año de expedición.</p><FieldError id="document-date-error">{errors.fecha_expedicion?.message}</FieldError></Field>
 <PortalButton type="submit" className="w-full gap-2"><MessageCircle aria-hidden="true" className="size-5" />Continuar en WhatsApp</PortalButton>
 <p className="flex gap-3 text-note text-muted-foreground"><ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-primary" />Tus datos permanecen únicamente en memoria durante esta interacción. No se envían ni se incluyen en enlaces.</p>
 {validated && <p role="status" className="rounded-lg border bg-cream p-4 text-secondary-copy">Los campos tienen un formato válido. La consulta todavía no está habilitada; no se ha enviado información.</p>}
 </form>;
}
