import { useId } from 'react';
import { Field, FieldLabel } from '@/components/ui/field';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
type Props = { label: string; value: string; onChange: (value: string) => void; options: { id: string; nombre: string }[]; allowEmpty?: boolean; placeholder?: string; disabled?: boolean; invalid?: boolean; errorId?: string; id?: string; className?: string };
export function PortalSelect({ label, value, onChange, options, allowEmpty = true, placeholder = 'Selecciona una opción', disabled, invalid, errorId, id, className }: Props) {
 const generatedId = useId();
 const controlId = id ?? generatedId;
 return <Field className={cn('min-w-0 gap-1.5', className)}>
 <FieldLabel htmlFor={controlId} className="text-secondary-copy font-semibold">{label}</FieldLabel>
 <Select value={value || '__all__'} onValueChange={v => onChange(v === '__all__' ? '' : v)} disabled={disabled}>
 <SelectTrigger id={controlId} aria-invalid={invalid} aria-describedby={errorId} className="w-full min-w-0 bg-control px-3 text-body text-petrol data-[size=default]:h-auto data-[size=default]:min-h-12 [&_[data-slot=select-value]]:whitespace-normal [&_[data-slot=select-value]]:line-clamp-none [&_[data-slot=select-value]]:min-w-0"><SelectValue placeholder={placeholder} /></SelectTrigger>
 <SelectContent position="popper" className="max-w-[calc(100vw-42px)]">
 {allowEmpty && <SelectItem className="min-h-11 whitespace-normal px-3 text-body" value="__all__">{placeholder}</SelectItem>}
 {options.map(option => <SelectItem key={option.id} className="min-h-11 whitespace-normal px-3 text-body" value={option.id}>{option.nombre}</SelectItem>)}
 </SelectContent>
 </Select></Field>;
}


