import { programName,type ProgramIdentity } from '@/lib/program-names';
export function ProgramName({program}:{program:ProgramIdentity}){
 const short=programName(program);
 return <div className="min-w-0 space-y-1"><span className="font-medium">{short}</span><details className="text-note"><summary className="min-h-11 cursor-pointer py-3 text-primary underline underline-offset-4">Ver información del programa</summary><dl className="space-y-2 rounded-lg bg-muted p-3 text-left"><div><dt className="font-semibold">Nombre oficial</dt><dd className="wrap-anywhere">{program.nombre}</dd></div><div><dt className="font-semibold">Identificador</dt><dd className="wrap-anywhere">{program.programa_id}</dd></div></dl></details></div>;
}
