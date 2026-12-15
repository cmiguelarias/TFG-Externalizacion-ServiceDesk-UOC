import type { DataRow } from "./data";
type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;
export function validMeasurements(rows: unknown, headers: string[]): rows is DataRow[];
export function readMeasurements(storage: Store, key: string, headers: string[], initial: DataRow[]): {status: "valid"|"missing"|"invalid"|"unavailable"; raw: string|null; rows: DataRow[]};
export function persistMeasurements(storage: Store, key: string, logKey: string, expected: string|null, rows: DataRow[], entries: unknown[], headers: string[]): {ok: true; raw: string}|{ok: false; blocked: boolean; message: string};

export function backupMeasurements(storage: Store,key:string,logKey:string,raw:string|null,logRaw:string|null,headers:string[]):string;
export function readRecoveryFile(text:string,key:string,logKey:string,headers:string[]):{rows:DataRow[];log:unknown[]};
export function restoreMeasurements(storage:Store,key:string,logKey:string,expected:string|null,expectedLog:string|null,rows:DataRow[],log:unknown[],headers:string[]):{ok:true}|{ok:false;message:string};

export const recoveryLimit:number;
export function readRecoveryState(storage:Store,key:string,logKey:string):string;
