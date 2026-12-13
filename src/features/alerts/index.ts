import { publicAlertsSchema,publicAlertDetailSchema } from './schemas';
export const projectPublicAlerts=(value:unknown)=>publicAlertsSchema.in.parse(value);
export const projectPublicAlert=(value:unknown)=>publicAlertDetailSchema.in.parse(value);
