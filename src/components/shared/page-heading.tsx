import { UpdateDate } from '@/components/shared/update-date';
export function PageHeading({ title, description, date, eyebrow, warm = false }: { title: string; description: string; date?: string | null; eyebrow?: string; warm?: boolean }) {
 return <header className="space-y-3">{date !== undefined && <UpdateDate date={date} />}{eyebrow && <p className="text-note font-medium text-mineral">{eyebrow}</p>}<h1 className={warm ? 'text-page font-semibold' : 'text-page font-semibold text-petrol'}>{title}</h1><p className="max-w-3xl text-body text-muted-foreground">{description}</p></header>;
}


