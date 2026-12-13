import { publicPath, usePortalQuery } from '@/lib/portal/query';
import { publicImpactSchema } from '@/lib/portal/public-schemas';
export const impactKeys = { summary: (city = '') => publicPath('/public/impacto', { ciudad: city }) };
export function useImpact(city = '') { return usePortalQuery(impactKeys.summary(city), publicImpactSchema); }
