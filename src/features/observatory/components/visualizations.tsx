import type { ReactNode } from 'react';


import { cn } from '@/lib/utils';


export const surface='rounded-2xl border bg-muted/60 p-4 md:p-6';
export function PageIntroduction({title,description,children,aside}:{title:string;description:string;children:ReactNode;aside?:ReactNode}){return <section className="space-y-4 rounded-xl bg-accent p-5 md:p-8"><div className="space-y-2"><h1 className="text-page font-semibold tracking-tight text-balance">{title}</h1><p className="max-w-prose text-body text-muted-foreground">{description}</p></div><div className={cn('border-t pt-4',aside&&'grid items-start gap-6 lg:grid-cols-2')}><div className="space-y-2"><h2 className="text-label font-semibold text-primary">Qué información estás viendo</h2><div className="max-w-prose text-secondary-copy">{children}</div></div>{aside}</div></section>;}
export function MetricSummary({items}:{items:{label:string;value:ReactNode;note?:string}[]}){return <dl className="grid gap-5 rounded-xl border p-5 sm:grid-cols-3 md:p-6">{items.map((item,i)=><div key={item.label} className="flex min-w-0 flex-col gap-2"><dt className="order-2 text-label font-semibold">{item.label}</dt><dd className={cn('order-1 font-semibold leading-tight tabular-nums wrap-anywhere',typeof item.value==='string'&&item.value.startsWith('Dato ')?'text-subtitle':'text-[clamp(1.5rem,2.6vw,2.3rem)]',i===0?'text-primary':i===1?'text-roast':'text-mineral')}>{item.value}</dd>{item.note&&<dd className="order-3 text-note text-muted-foreground">{item.note}</dd>}</div>)}</dl>;}
export { ExpandableRoadmap } from './roadmap';
export { BarChart,DonutChart } from './horizontal-bar-chart';
export type { ChartItem } from './horizontal-bar-chart';
