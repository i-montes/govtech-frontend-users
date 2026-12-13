import { publicPath, usePortalQuery } from '@/lib/portal/query';
import { publicPanoramaSchema, publicTerritorySchema, publicImpactSchema } from '@/lib/portal/public-schemas';
export const homeKeys = { summary: publicPath('/public/panorama'), territory: publicPath('/public/territorio'), impact: publicPath('/public/impacto') };
export function useHomeSummary() {
 const panorama = usePortalQuery(homeKeys.summary, publicPanoramaSchema);
 const territory = usePortalQuery(homeKeys.territory, publicTerritorySchema);
 const impact = usePortalQuery(homeKeys.impact, publicImpactSchema);
 return {
 data: panorama.data && territory.data && impact.data ? { resumen: { ...panorama.data.resumen, blocks_below_privacy_threshold: impact.data.resumen.blocks_below_privacy_threshold, total_bloqueos_validados: impact.data.resumen.total_bloqueos_validados }, distribucion: territory.data } : undefined,
 error: panorama.error ?? territory.error ?? impact.error, isLoading: panorama.isLoading || territory.isLoading || impact.isLoading,
 mutate: () => Promise.all([panorama.mutate(), territory.mutate(), impact.mutate()]),
 };
}
