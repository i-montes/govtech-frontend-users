import { safePublicUrl } from '@/lib/safe-url';
const privateFields=new Set(['numero_documento','tipo_documento','fecha_expedicion','cedula','documento_identidad','telefono','celular','email','correo','direccion','nombre_beneficiario','nombre_completo','contratista','beneficiario','latitud','longitud']);
const identifiable=/(?:persona\s+natural|c[eé]dula\s+(?:de\s+ciudadan[ií]a|n[uú]mero)|identificad[oa]\s+con)/iu;
export function sanitizePublicData(value:unknown):unknown{
 if(Array.isArray(value))return value.filter(item=>!isIndividualRecord(item)).map(sanitizePublicData);
 if(value!==null&&typeof value==='object'){
 const result:Record<string,unknown>={};const suppressed="suprimido" in value&&value.suprimido===true;
 for(const [key,entry]of Object.entries(value))if(!privateFields.has(key.toLowerCase()))result[key]=suppressed&&typeof entry==='number'?{suprimido:true}:(key==='url'||key.endsWith('_url')||key==='url_proceso')&&typeof entry==='string'?safePublicUrl(entry):sanitizePublicData(entry);
 return result;
 }
 return typeof value==='string'&&identifiable.test(value)?'Información reservada por privacidad':value;
}
function isIndividualRecord(value:unknown){return value!==null&&typeof value==='object'&&Object.entries(value).some(([key,entry])=>['nombre','objeto','descripcion','descripcion_publica'].includes(key)&&typeof entry==='string'&&identifiable.test(entry));}
