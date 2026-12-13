import { z } from 'zod';
export const catalogSchema = z.array(z.object({ id: z.string(), nombre: z.string() }));
export const communesSchema = z.array(z.object({ id: z.string(), nombre: z.string(), ciudad_id: z.string() }));
export const catalogsSchema = z.object({ ciudades: catalogSchema, comunas: communesSchema, programas: catalogSchema, periodos: catalogSchema, tipos_alerta: catalogSchema, tipos_documento: catalogSchema });
export type Catalogs = z.infer<typeof catalogsSchema>;

