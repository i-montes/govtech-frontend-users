import { create } from 'zustand';
import { defaultObservatoryCity, isObservatoryCity } from './navigation';
export const useObservatoryStore = create<{city:string;ready:boolean;initialize:()=>void;setCity:(city:string)=>void}>((set,get)=>({
 city:'',ready:false,
 initialize:()=>{if(!get().ready){const requested=new URLSearchParams(window.location.search).get('ciudad');set({city:isObservatoryCity(requested)?requested:defaultObservatoryCity,ready:true});}},
 setCity:city=>{const url=new URL(window.location.href);url.searchParams.set('ciudad',city);window.history.replaceState(null,'',url);set({city,ready:true});},
}));
