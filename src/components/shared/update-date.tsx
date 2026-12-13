import { formatDate } from '@/lib/format';
export function UpdateDate({ date }: { date: string | null | undefined }) {
 return <p className="w-fit rounded-full bg-success-surface px-2 py-1 text-[10px] font-semibold text-primary">Última actualización · <time dateTime={date ?? undefined}>{formatDate(date)}</time></p>;
}

