import { homeSchema } from '../schemas';
import { demoHome } from '@/lib/portal/fixtures';
import { usePortalQuery } from '@/lib/portal/query';
export const homeKeys = { summary: '/v1/estadisticas/resumen' };
export function useHomeSummary() { return usePortalQuery(homeKeys.summary, homeSchema, demoHome); }

