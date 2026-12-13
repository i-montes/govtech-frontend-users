import { LayoutGrid, Layers, ChartNoAxesColumn, MapPin, Users, FileText, GitBranch, ShieldCheck } from 'lucide-react';
export const observatoryNavigation = [
 {id:'panorama',label:'Panorama',slug:'',icon:LayoutGrid},
 {id:'programas',label:'Programas',slug:'/programas',icon:Layers},
 {id:'recursos',label:'Recursos',slug:'/recursos',icon:ChartNoAxesColumn},
 {id:'territorio',label:'Territorio',slug:'/territorio',icon:MapPin},
 {id:'beneficiarios',label:'Beneficiarios',slug:'/beneficiarios',icon:Users},
 {id:'contratos',label:'Contratos',slug:'/contratos',icon:FileText},
 {id:'ruta-del-dinero',label:'Ruta del dinero',slug:'/ruta-del-dinero',icon:GitBranch},
 {id:'control',label:'Control',slug:'/control',icon:ShieldCheck},
] as const;
export type ObservatorySection = typeof observatoryNavigation[number]['id'];
// Ciudades con información revisada para Transparencia; el backend lista además municipios con contratos sueltos.
export const observatoryCities = ['Cali','Manizales','Pereira'] as const;
export const defaultObservatoryCity = observatoryCities[0];
export function isObservatoryCity(value:string|null):value is typeof observatoryCities[number]{return observatoryCities.some(city=>city===value);}
export function observatoryHref(slug:string,city:string){return '/observatorio'+slug+'?'+new URLSearchParams({ciudad:city}).toString();}
