const KEY='tabi:v1:state';
export const fresh=()=>({version:1,trip:null,status:{},expenses:[],notes:{},rate:''});
export function load(){try{const s=JSON.parse(localStorage.getItem(KEY)||'null');return s&&s.version===1?{...fresh(),...s}:fresh()}catch{return fresh()}}
export function save(s){try{localStorage.setItem(KEY,JSON.stringify(s));return true}catch{return false}}
export function download(data,name){const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
