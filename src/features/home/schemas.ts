import { z } from 'zod';
import { summarySchema, distributionSchema } from '@/lib/portal/schemas';
export const homeSchema = z.object({ resumen: summarySchema, distribucion: distributionSchema });

