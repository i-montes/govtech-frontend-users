import { z } from 'zod';
const positionSchema = z.tuple([z.number().min(-180).max(180), z.number().min(-90).max(90)]);
const ringSchema = z.array(positionSchema).min(4);
const geometrySchema = z.discriminatedUnion('type', [
 z.object({ type: z.literal('Polygon'), coordinates: z.array(ringSchema).min(1) }),
 z.object({ type: z.literal('MultiPolygon'), coordinates: z.array(z.array(ringSchema).min(1)).min(1) }),
]);
export const geographicFeatureSchema = z.object({
 type: z.literal('Feature'),
 properties: z.object({ divipola: z.string().regex(/^\d{5}$/), code: z.string(), name: z.string(), department: z.string(), point: positionSchema }),
 geometry: geometrySchema,
});
export const geographicCollectionSchema = z.object({ type: z.literal('FeatureCollection'), features: z.array(geographicFeatureSchema) });
export type GeographicFeature = z.infer<typeof geographicFeatureSchema>;
export type GeographicCollection = z.infer<typeof geographicCollectionSchema>;
