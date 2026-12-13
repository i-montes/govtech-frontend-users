import { create } from 'zustand';
export const useObservatoryStore = create<{city:string;ready:boolean;initialize:()=>void;setCity:(city:string)=>void}>((set,get)=>({
 city:'',ready:false,
 initialize:()=>{if(!get().ready)set({city:new URLSearchParams(window.location.search).get('ciudad')??'Cali',ready:true});},
 setCity:city=>{const url=new URL(window.location.href);url.searchParams.set('ciudad',city);window.history.replaceState(null,'',url);set({city,ready:true});},
}));
