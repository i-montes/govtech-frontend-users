import { UpdateDate } from '@/components/shared/update-date';
export function PageHeading({ title, description, date, eyebrow, warm = false }: { title: string; description: string; date?: string | null; eyebrow?: string; warm?: boolean }) {
 return <header className="space-y-3">{date !== undefined && <UpdateDate date={date} />}{eyebrow && <p className="text-xs font-medium text-mineral">{eyebrow}</p>}<h1 className={warm ? 'text-[30px] leading-[1.4] font-semibold md:text-[38px] xl:text-5xl' : 'text-[30px] leading-[1.4] font-semibold text-petrol md:text-[36px] xl:text-[46px]'}>{title}</h1><p className="text-base leading-relaxed text-muted-foreground xl:text-lg">{description}</p></header>;
}


