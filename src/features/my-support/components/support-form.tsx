import { todayInColombia } from '@/lib/format';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MessageCircle, ShieldCheck } from 'lucide-react';
import { supportFormSchema, type SupportFormValues } from '../schemas';
import { useDocumentTypes } from '@/features/catalogs';
import { Field, FieldLabel, FieldError } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { PortalSelect } from '@/components/shared/portal-select';
import { PortalButton } from '@/components/shared/portal-button';
import { QueryStatus } from '@/components/shared/query-status';
export function SupportForm() {
 const catalog = useDocumentTypes();
 const [submitted, setSubmitted] = useState(false);
 const { register, control, handleSubmit, formState: { errors } } = useForm<SupportFormValues>({ resolver: zodResolver(supportFormSchema), defaultValues: { tipo_documento: '', numero_documento: '', fecha_expedicion: '', consentimiento: false } });
 return <form noValidate autoComplete="off" onSubmit={handleSubmit(() => setSubmitted(true))} className="min-w-0 space-y-5 rounded-lg bg-card px-4 py-6 md:p-6 xl:p-7" aria-labelledby="support-form-title">
 <h3 id="support-form-title" className="text-2xl font-semibold">Datos de identificación</h3><p className="text-sm text-muted-foreground">Todos los campos son obligatorios.</p>
 <QueryStatus {...catalog} onRetry={() => void catalog.mutate()}>{options => <Controller control={control} name="tipo_documento" render={({ field }) => <div><PortalSelect label="Tipo de identificación" id="document-type" placeholder="Selecciona el tipo" value={field.value} onChange={field.onChange} options={options} invalid={!!errors.tipo_documento} errorId={errors.tipo_documento ? 'document-type-error' : undefined} /><FieldError id="document-type-error">{errors.tipo_documento?.message}</FieldError></div>} />}</QueryStatus>
 <Field data-invalid={!!errors.numero_documento}><FieldLabel htmlFor="document-number">Número de identificación</FieldLabel><Input {...register('numero_documento')} id="document-number" inputMode="numeric" maxLength={12} placeholder="Número de documento" aria-invalid={!!errors.numero_documento} aria-describedby={errors.numero_documento ? 'document-number-error' : undefined} className="h-13 min-w-0 bg-warm-white px-3 text-base" /><FieldError id="document-number-error">{errors.numero_documento?.message}</FieldError></Field>
 <Field data-invalid={!!errors.fecha_expedicion}><FieldLabel htmlFor="document-date">Fecha de expedición</FieldLabel><Input {...register('fecha_expedicion')} id="document-date" type="date" min="1900-01-01" max={todayInColombia()} aria-invalid={!!errors.fecha_expedicion} aria-describedby={errors.fecha_expedicion ? 'document-date-error' : undefined} className="h-13 min-w-0 bg-warm-white px-3 text-base" /><FieldError id="document-date-error">{errors.fecha_expedicion?.message}</FieldError></Field>
 <Field><div className="flex items-start gap-3"><Controller control={control} name="consentimiento" render={({ field }) => <Checkbox id="consent" checked={field.value} onCheckedChange={v => field.onChange(v === true)} aria-invalid={!!errors.consentimiento} aria-describedby={errors.consentimiento ? 'consent-error' : undefined} className="mt-0.5 size-5 shrink-0" />} /><FieldLabel htmlFor="consent" className="min-h-11 text-sm font-normal leading-relaxed">He revisado mis datos y autorizo su uso para esta consulta.</FieldLabel></div><FieldError id="consent-error">{errors.consentimiento?.message}</FieldError></Field>
 <PortalButton type="submit" className="w-full gap-2"><MessageCircle aria-hidden="true" className="size-5" />Continuar en WhatsApp</PortalButton>
 <p className="text-xs leading-relaxed text-muted-foreground">Servicio privado aún no disponible. Tus datos no se enviarán.</p>
 {submitted && <div role="status" className="flex gap-3 rounded-md border bg-cream p-4 text-sm leading-relaxed"><ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-primary" /><p>Los datos tienen un formato válido. La consulta por WhatsApp todavía no está habilitada. No se ha enviado tu información. Consulta los canales oficiales de la entidad responsable.</p></div>}
 </form>;
}
