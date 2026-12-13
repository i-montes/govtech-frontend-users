export type ProgramIdentity={programa_id:string;nombre:string;nombre_corto?:string|null};
const names:Record<string,string>={
 'linea_CO1.PCCNTR.9903198':'Asistencia alimentaria · Pereira','linea_CO1.PCCNTR.9853799':'Complementación nutricional',
 linea_bpin_2024003660048:'Gestión del riesgo · Risaralda',linea_bpin_2024003660028:'Atención a personas mayores · Risaralda',
 'linea_S1.26-4-14847187-13771230':'Atención a unidades empresariales',
 linea_bpin_2024170010037:'Gestión del riesgo · Manizales','linea_CO1.PCCNTR.9809009':'Arriendo temporal · Manizales (9809009)',
 'linea_CO1.PCCNTR.9809806':'Arriendo temporal · Manizales (9809806)','linea_CO1.PCCNTR.9837785':'Reubicación temporal de comercios',
 manizales_emprestito:'Empréstito de reconstrucción',manizales_ccm:'Reactivación empresarial · Manizales',ps_manizales_arriendo:'Arriendo municipal · Manizales',
 ps_ungrd_arriendo:'Arriendo temporal',linea_fila72:'Comedores comunitarios','linea_S1.26-4-14807961-13732847':'Línea Bancóldex',cali_capital_semilla:'Capital semilla',
 ps_cali_pma_alimentos:'Asistencia alimentaria',ps_cali_pae_reactivacion:'Reactivación productiva',linea_bpin_2024760010174:'Atención a personas mayores',
 'linea_CO1.PCCNTR.10254666':'Cali Preparada','linea_CO1.PCCNTR.10202428':'Alojamiento y alimentación','linea_CO1.PCCNTR.9826499':'Kits alimentarios · Calima',
 ps_cali_alivios_tributarios:'Alivios tributarios',ps_milagro_cali_negocios:'Fondo Milagro · Negocios',ps_milagro_cali_vivienda:'Fondo Milagro · Vivienda',
 ps_cali_bonos_vivienda:'Bonos de vivienda',ps_valle_creditos:'Crédito ValleINN / Infivalle',
};
export function programName(program:ProgramIdentity){return program.nombre_corto?.trim()||names[program.programa_id]||program.nombre;}
export function programLabel(id:string,name:string){return programName({programa_id:id,nombre:name});}

const categories:Record<string,string>={ps_ungrd_arriendo:'Vivienda',linea_fila72:'Alimentación','linea_S1.26-4-14807961-13732847':'Crédito y financiación',cali_capital_semilla:'Reactivación productiva',ps_cali_pma_alimentos:'Alimentación',ps_cali_pae_reactivacion:'Reactivación productiva',linea_bpin_2024760010174:'Apoyo social','linea_CO1.PCCNTR.10202428':'Vivienda','linea_CO1.PCCNTR.9826499':'Alimentación',ps_milagro_cali_negocios:'Reactivación productiva',ps_milagro_cali_vivienda:'Vivienda',ps_cali_bonos_vivienda:'Vivienda',ps_valle_creditos:'Crédito y financiación'};
export function programCategory(program:ProgramIdentity&{categoria?:string|null}){return program.categoria?.trim()||categories[program.programa_id]||'Sin categoría disponible';}
