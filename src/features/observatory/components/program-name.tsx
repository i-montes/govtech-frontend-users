import { programName, type ProgramIdentity } from '@/lib/program-names';

export function ProgramName({ program }: { program: ProgramIdentity }) {
 return <span className="font-medium">{programName(program)}</span>;
}

export function ProgramDetails({ program }: { program: ProgramIdentity }) {
 return <dl className="grid min-w-0 gap-2 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] sm:gap-4">
  <dt className="font-semibold text-foreground">Nombre oficial</dt>
  <dd className="min-w-0 wrap-anywhere text-foreground">{program.nombre}</dd>
 </dl>;
}
