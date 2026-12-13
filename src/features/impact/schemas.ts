import { z } from 'zod';
import { summarySchema, evolutionSchema } from '@/lib/portal/schemas';
export const impactSchema = z.object({ resumen: summarySchema, evolucion: evolutionSchema });

