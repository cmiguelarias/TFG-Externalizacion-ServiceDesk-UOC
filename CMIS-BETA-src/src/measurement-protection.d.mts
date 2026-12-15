import type { DataRow } from "./data";
type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;
export function validMeasurements(rows: unknown, headers: string[]): rows is DataRow[];
export function readMeasurements(storage: Store, key: string, headers: string[], initial: DataRow[]): {status: "valid"|"missing"|"invalid"|"unavailable"; raw: string|null; rows: DataRow[]};
export function persistMeasurements(storage: Store, key: string, logKey: string, expected: string|null, rows: DataRow[], entries: unknown[], headers: string[]): {ok: true; raw: string}|{ok: false; blocked: boolean; message: string};
