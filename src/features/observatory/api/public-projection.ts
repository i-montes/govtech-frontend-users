import * as schemas from '../schemas';
const projections:Record<string,(value:unknown)=>unknown>={
 territorios:v=>schemas.territoriesSchema.parse(v),resumen:v=>schemas.overviewSchema.parse(v),
 programas:v=>schemas.programsSchema.parse(v),'subsidios-contratacion':v=>schemas.resourcesSchema.parse(v),
 territorio:v=>schemas.territorialSchema.parse(v),beneficiarios:v=>projectBeneficiaries(v),
 contratos:v=>schemas.contractsSchema.parse(v),'ruta-del-dinero':v=>schemas.moneyRouteSchema.parse(v),
 control:v=>schemas.controlSchema.parse(v),
};
export function projectObservatoryResponse(path:string,value:unknown){const key=path.slice('transparencia/'.length);if(key.startsWith('programas/'))return schemas.programDetailSchema.parse(value);const project=projections[key];if(!project)throw new Error('Ruta pública no disponible');return project(value);}

function projectBeneficiaries(value:unknown){
 const data=schemas.beneficiariesSchema.parse(value);
 const protectedCategory=data.por_numero_de_programas.some(group=>group.suprimido===true||typeof group.personas==='object'&&group.personas!==null&&group.personas.suprimido===true);
 return protectedCategory?{...data,total_personas:typeof data.total_personas==="number"?{suprimido:true as const}:data.total_personas,por_numero_de_programas:data.por_numero_de_programas.map(group=>({...group,pct:typeof group.pct==="number"?{suprimido:true as const}:group.pct}))}:data;
}