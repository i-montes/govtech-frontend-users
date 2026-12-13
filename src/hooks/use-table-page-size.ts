import { useEffect,useState } from 'react';
export function useTablePageSize(){
 const [size,setSize]=useState(3);
 useEffect(()=>{const media=window.matchMedia('(min-width:1024px)');const update=()=>setSize(media.matches?10:3);update();media.addEventListener('change',update);return()=>media.removeEventListener('change',update);},[]);
 return size;
}
