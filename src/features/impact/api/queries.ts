import { impactSchema } from '../schemas';
import { demoImpact } from '@/lib/portal/fixtures';
import { usePortalQuery } from '@/lib/portal/query';
export const impactKeys = { summary: '/v1/impacto' };
export function useImpact() { return usePortalQuery(impactKeys.summary, impactSchema, demoImpact); }

