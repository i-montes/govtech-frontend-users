import { z } from 'zod';
import { isDemo } from '@/lib/portal/query';
import { originSchema, rawMetricSchema } from '@/lib/portal/public-schemas';
const amount = rawMetricSchema;
const territory = z.object({ departamento:z.string().nullable(), ciudad:z.string().nullable() });
const origin = z.enum(['reales','sinteticos','reales_y_sinteticos']).refine(value => isDemo ? value !== 'reales' : value === 'reales', 'El origen no coincide con el modo de datos seleccionado.').optional();
const verification = z.object({ total:z.number(), contratos:z.number(), otros_objetos:z.number() });
const alerts = z.object({ total:z.number(), por_severidad:z.object({ alta:z.number(),media:z.number(),baja:z.number() }) });
export const territoriesSchema = z.object({ departamentos:z.array(z.object({ departamento:z.string(),contratos:z.number(),municipios:z.array(z.object({ municipio:z.string(),contratos:z.number() })) })) });
export const overviewSchema = z.object({ origen_datos:origin,territorio:territory,fecha_corte:z.string(),documentos:z.object({ total:z.number(),agrupado:z.object({precontractual:z.number(),contractual:z.number(),otras:z.number()}) }),programas:z.object({inventario:z.number(),en_territorio:z.number()}),contratos:z.object({total:z.number()}),verificaciones:verification,alertas_abiertas:alerts });
export const programSchema = z.object({ programa_id:z.string(),nombre:z.string(),nombre_corto:z.string().nullable().optional(),categoria:z.string().nullable().optional(),entidad:z.string().nullable(),foco:z.string(),a_usuarios_publicado:amount,contratado:amount,contratos:z.number(),pagado_secop:amount,monto_anunciado:amount.optional(),eslabones_con_evidencia:z.number().optional(),eslabones_aplican:z.number().optional(),a_usuarios_sintetico:amount.optional() });
const chain = z.object({orden:z.number(),eslabon:z.string(),titulo:z.string(),descripcion:z.string(),si:z.number(),parcial:z.number(),no:z.number(),pendiente:z.number(),no_aplica:z.number(),sin_dato:z.number()});
export const programsSchema = z.object({territorio:territory,inventario:z.number(),total:z.number(),por_foco:z.array(z.object({foco:z.string(),programas:z.number(),pct:z.number()})),cadena:z.array(chain),programas:z.array(programSchema)});
export const resourcesSchema = z.object({origen_datos:origin,territorio:territory,totales:z.object({programas:z.number(),a_usuarios_publicado:amount,contratado:amount,contratos:z.number(),programas_con_contratos:z.number(),pagado_secop:amount}),programas:z.array(programSchema)});
export const communeSchema = z.object({municipio:z.string(),comuna:z.string().nullable(),fuera_de_comunas:z.boolean().optional(),suprimido:z.boolean().optional(),personas:amount.optional(),negocios:amount.optional(),ayudas:amount.optional(),monto:amount.optional(),promedio_por_persona:amount.optional()});
export const territorialSchema = z.object({origen_datos:origin,ciudad:z.string().nullable(),agrupaciones:z.number(),celdas_suprimidas:z.number(),mayor_grupo:z.object({municipio:z.string(),comuna:z.string().nullable(),personas:amount,monto:amount}).nullable(),comunas:z.array(communeSchema)});
export const beneficiariesSchema = z.object({origen_datos:origin,ciudad:z.string().nullable(),total_personas:amount,por_numero_de_programas:z.array(z.object({programas:z.string(),etiqueta:z.string(),suprimido:z.boolean().optional(),personas:amount.optional(),pct:amount.optional()})),combinaciones:z.array(z.object({programa_a:z.string(),nombre_a:z.string(),programa_b:z.string(),nombre_b:z.string(),personas:amount.optional(),suprimido:z.boolean().optional()})),subsidios_por_persona:z.array(z.object({programas:z.string(),rango:z.string(),etiqueta:z.string(),personas:amount.optional(),monto:amount.optional(),promedio:amount.optional(),suprimido:z.boolean().optional()}))});
export const contractsSchema = z.object({territorio:territory,inventario:z.object({contratos:z.number(),valor:amount,pagado:amount,con_alertas_abiertas:z.number()}),por_alcance:z.array(z.object({alcance:z.string(),contratos:z.number(),valor:amount})),relaciones_con_programas:z.number(),programas_con_contratos:z.number(),por_programa:z.array(z.object({programa_id:z.string(),nombre:z.string(),nombre_corto:z.string().nullable().optional(),categoria:z.string().nullable().optional(),foco:z.string(),contratos:z.number(),valor_contratado:amount,pagado_secop:amount}))});
const moneyRouteEvidenceSchema = z.object({
 tipo:z.enum(['documento_secop','proceso_secop','acto','proyecto','fuente']), titulo:z.string(),
 url:z.url().nullable(), fecha:z.string().nullable(),
 fecha_tipo:z.enum(['carga','firma','acto','factura','corte','dato']).nullable(),
 contrato_id:z.string().nullable(), nota:z.string().nullable().optional(),
});
const moneyRouteStageSchema = z.object({
 orden:z.number(), etapa:z.string(), titulo:z.string(), descripcion:z.string(),
 evidencia_esperada:z.string(), monto:amount, programas_con_dato:z.number().optional(), nota:z.string().optional(),
 evidencia_publicada:z.boolean().optional(), evidencias_total:z.number().int().nonnegative().optional(),
 evidencias:z.array(moneyRouteEvidenceSchema).optional(),
 eslabones:z.array(z.object({eslabon:z.string(),estado:z.enum(['si','parcial','no','pendiente','no_aplica','sin_dato']),falta:z.string().nullable()})).optional(),
});
export const moneyRouteSchema = z.object({
 territorio:territory,
 programa:z.union([z.string(),z.object({programa_id:z.string(),nombre:z.string()})]).nullable(),
 programas:z.number().optional(), etapas:z.array(moneyRouteStageSchema),
 indicadores:z.object({a_usuarios_publicado:amount,pagado_secop:amount,brecha_sin_soporte:amount}),
 flujos:z.array(z.object({etapa:z.string(),tipos:z.array(z.object({tipo:z.string(),tramos:z.number().int().nonnegative(),monto:amount,sin_soporte:z.object({tramos:z.number().int().nonnegative(),monto:amount})}))})).optional(),
});
export const controlSchema = z.object({origen_datos:origin,territorio:territory,verificaciones:verification,medidas_total:z.number(),medidas_con_resultados:z.number(),alertas_abiertas:alerts,medidas:z.array(z.object({regla:z.string(),grupo:z.string(),objeto:z.string(),nombre:z.string(),simulacion:z.boolean(),resultados:z.object({cumple:z.number(),no_cumple:z.number(),sin_info:z.number(),no_aplica:z.number()}).nullable(),evaluaciones:z.number().nullable()}))});
export type Overview = z.infer<typeof overviewSchema>;
export type Programs = z.infer<typeof programsSchema>;
export type Resources = z.infer<typeof resourcesSchema>;
export type Territorial = z.infer<typeof territorialSchema>;
export type Beneficiaries = z.infer<typeof beneficiariesSchema>;
export type Contracts = z.infer<typeof contractsSchema>;
export type MoneyRoute = z.infer<typeof moneyRouteSchema>;
export type Control = z.infer<typeof controlSchema>;

export const publicObservatoryAlertsSchema=z.object({origen_datos:originSchema,total:z.number(),datos:z.array(z.object({referencia:z.string(),tipo:z.string(),ciudad:z.string().nullable(),fecha:z.string().nullable(),estado_entrega:z.enum(['autorizada','con_alerta','bloqueada']).nullable(),detalle_disponible:z.union([z.literal(0),z.literal(1)])}))});

export const programDetailSchema=z.object({
 programa_id:z.string(),nombre:z.string(),nombre_corto:z.string().nullable().optional(),categoria:z.string().nullable().optional(),
 contratos:z.array(z.object({id_contrato:z.string(),valor:rawMetricSchema,valor_pagado:rawMetricSchema,fecha_firma:z.string().nullable(),estado:z.string().nullable(),url_proceso:z.url({protocol:/^https?$/}).nullable()})),
});
export function alertFilterSchema(examples:boolean){return z.object({
 referencia:z.string().trim().regex(examples?/^(?:EJEMPLO-[0-9]{3})?$/:/^(?:REC-[0-9]{1,10})?$/,'Usa la referencia pública con el formato mostrado.'),
 tipo:z.string().max(60),estado:z.enum(['','autorizada','con_alerta','bloqueada']),
});}
