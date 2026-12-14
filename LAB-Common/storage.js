import {config} from './config.js';
const key=app=>{if(!config.apps.includes(app))throw Error("Aplicación desconocida");return "ETP-LAB:v1:"+app};
export function read(app){const raw=localStorage.getItem(key(app));if(raw===null)return {schema:1,environment:"lab",app,records:[]};const d=JSON.parse(raw);if(d.schema!==1||d.environment!=="lab"||d.app!==app||!Array.isArray(d.records))throw Error("Registro LAB incompatible; no se sobrescribe.");return d}
export function append(app,record){const d=read(app);const next={...d,records:[...d.records,{id:crypto.randomUUID(),at:new Date().toISOString(),text:String(record).slice(0,200)}]};localStorage.setItem(key(app),JSON.stringify(next));return next}
export function download(app){const d=read(app);const u=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=u;a.download=app+"-LAB.json";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
