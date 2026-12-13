import { useApiMutation } from '@/lib/api/swr';
import { whatsappConsultationSchema, type SupportFormValues, type WhatsappConsultation } from '../schemas';

export const supportKeys = { whatsappConsultation: '/public/whatsapp/consulta' };

export function useWhatsappConsultation() {
 return useApiMutation<WhatsappConsultation, SupportFormValues>(supportKeys.whatsappConsultation, 'POST', {
  schema: whatsappConsultationSchema,
  populateCache: false,
 });
}
