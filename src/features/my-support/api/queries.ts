import { useApiMutation } from '@/lib/api/swr';
import { supportResponseSchema, type SupportFormValues } from '../schemas';
export const supportKeys = { consultation: '/v1/mi-apoyo/consulta' };
export function useSupportConsultation() { return useApiMutation<import('zod').infer<typeof supportResponseSchema>, SupportFormValues>(supportKeys.consultation, 'POST', { schema: supportResponseSchema }); }

