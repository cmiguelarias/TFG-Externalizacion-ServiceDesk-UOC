// CAM-198.2 — no writes on load; retain original storage on invalid input.
export function validMeasurements(rows, headers) {
  if (!Array.isArray(rows)) return false;
  const seen = new Set();
  return rows.every(row => {
    if (!row || typeof row !== "object" || Array.isArray(row) ||
        !headers.every(key => Number.isFinite(row[key])) ||
        ![2027, 2028].includes(row.year) || !Number.isInteger(row.month) ||
        row.month < 1 || row.month > 12) return false;
    const id = row.year + "-" + row.month;
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}
export function readMeasurements(storage, key, headers, initial) {
  let raw;
  try { raw = storage.getItem(key); }
  catch { return { status: "unavailable", raw: null, rows: [] }; }
  if (raw === null) return { status: "missing", raw, rows: initial };
  try {
    const rows = JSON.parse(raw);
    if (validMeasurements(rows, headers)) return { status: "valid", raw, rows };
  } catch {}
  return { status: "invalid", raw, rows: [] };
}
// CAM-198.4.2: an interrupted operation leaves a persistent marker.
export const recoveryLimit = 12 * 1024 * 1024;
function validLog(log) {
  return Array.isArray(log) && log.every(e => e && typeof e.at === "string" && typeof e.period === "string" && typeof e.reason === "string" && Array.isArray(e.changes));
}
export function readRecoveryState(storage,key,logKey) {
  try {
    if(storage.getItem(key+":pending-v1")!==null) return "Operación anterior no confirmada. Revisa las copias y restaura explícitamente.";
    const raw=storage.getItem(logKey);
    if(raw!==null&&!validLog(JSON.parse(raw))) return "Histórico inválido. Se requiere recuperación.";
    return "";
  } catch {return "Histórico o almacenamiento inaccesible. Se requiere comprobación.";}
}
function snapshotText(key,logKey,raw,logRaw) {
  return JSON.stringify({format:"CMIS-measurements-backup",version:1,key,logKey,raw,logRaw,createdAt:new Date().toISOString()});
}
function isRestorable(text,key,logKey,headers) {
  try {readRecoveryFile(text,key,logKey,headers);return true;} catch{return false;}
}
export function backupMeasurements(storage,key,logKey,raw,logRaw,headers) {
  const snapshot=snapshotText(key,logKey,raw,logRaw);
  if(new TextEncoder().encode(snapshot).length>recoveryLimit) throw Error("Copia superior al límite de recuperación.");
  const backupKey=key+":backup-v1";
  // A corrupt current state must not replace the only known valid copy.
  const old=storage.getItem(backupKey);
  const target=old!==null && isRestorable(old,key,logKey,headers) && !isRestorable(snapshot,key,logKey,headers) ? key+":quarantine-v1" : backupKey;
  // Do not destroy an earlier quarantined state. Require local export/management instead.
  if(target!==backupKey && storage.getItem(target)!==null) {
    const prior=JSON.parse(storage.getItem(target));
    if(prior.raw!==raw||prior.logRaw!==logRaw) throw Error("Existe un original en cuarentena; conserva las copias antes de continuar.");
    return storage.getItem(target);
  }
  storage.setItem(target,snapshot);
  if(storage.getItem(target)!==snapshot) throw Error("Copia preventiva no verificada");
  return snapshot;
}
function writePair(storage,key,logKey,before,logRaw,nextRaw,nextLog,headers,allowPending) {
  const markerKey=key+":pending-v1";
  let markerBefore=null,marker=null,wrote=false,logWrote=false,marked=false;
  try {
    markerBefore=storage.getItem(markerKey);
    if(markerBefore!==null&&!allowPending) return {ok:false,blocked:true,message:"Operación anterior no confirmada."};
    if(storage.getItem(key)!==before||storage.getItem(logKey)!==logRaw) return {ok:false,blocked:true,message:"Cambio concurrente detectado."};
    backupMeasurements(storage,key,logKey,before,logRaw,headers);
    if(storage.getItem(key)!==before||storage.getItem(logKey)!==logRaw||storage.getItem(markerKey)!==markerBefore) return {ok:false,blocked:true,message:"Cambio concurrente tras copia preventiva."};
    marker=JSON.stringify({at:new Date().toISOString(),id:Math.random().toString(36).slice(2)});
    storage.setItem(markerKey,marker);marked=true;
    if(storage.getItem(markerKey)!==marker||storage.getItem(key)!==before||storage.getItem(logKey)!==logRaw) throw Error("Cambio concurrente");
    storage.setItem(key,nextRaw);wrote=true;
    storage.setItem(logKey,nextLog);logWrote=true;
    if(storage.getItem(key)!==nextRaw||storage.getItem(logKey)!==nextLog||storage.getItem(markerKey)!==marker) throw Error("Verificación fallida");
    storage.removeItem(markerKey);
    if(storage.getItem(markerKey)!==null) throw Error("Marcador no eliminado");
    return {ok:true,raw:nextRaw};
  } catch {
    let restored=false;
    try {
      if(marked && storage.getItem(markerKey)===marker) {
        if(logWrote && storage.getItem(logKey)===nextLog){if(logRaw===null)storage.removeItem(logKey);else storage.setItem(logKey,logRaw);}
        if(wrote && storage.getItem(key)===nextRaw){if(before===null)storage.removeItem(key);else storage.setItem(key,before);}
        restored=storage.getItem(key)===before&&storage.getItem(logKey)===logRaw;
        if(restored){if(markerBefore===null)storage.removeItem(markerKey);else storage.setItem(markerKey,markerBefore);restored=storage.getItem(markerKey)===markerBefore;}
      } else if(!marked) restored=storage.getItem(key)===before&&storage.getItem(logKey)===logRaw&&storage.getItem(markerKey)===markerBefore;
    } catch {restored=false;}
    return {ok:false,blocked:!restored||markerBefore!==null,message:restored?"Operación cancelada; original conservado.":"Operación no confirmada. Conserva las copias y no edites."};
  }
}
export function persistMeasurements(storage,key,logKey,expected,rows,entries,headers) {
  if(!validMeasurements(rows,headers)||!validLog(entries))return {ok:false,blocked:false,message:"No guardado: mediciones o histórico inválidos."};
  try {
    const before=storage.getItem(key), logRaw=storage.getItem(logKey);
    if(before!==expected)return {ok:false,blocked:true,message:"Otra sesión ha cambiado las mediciones. Recarga antes de continuar."};
    if(before!==null&&!validMeasurements(JSON.parse(before),headers))return {ok:false,blocked:true,message:"Datos originales inválidos."};
    const log=logRaw===null?[]:JSON.parse(logRaw);
    if(!validLog(log))return {ok:false,blocked:true,message:"Histórico inválido; se conserva el original."};
    return writePair(storage,key,logKey,before,logRaw,JSON.stringify(rows),JSON.stringify([...log,...entries]),headers,false);
  } catch{return {ok:false,blocked:true,message:"No se pudo leer o validar el almacenamiento."};}
}
export function readRecoveryFile(text, key, logKey, headers) {
  const value = JSON.parse(text);
  if (!value || value.format !== "CMIS-measurements-backup" || value.version !== 1 ||
      value.key !== key || value.logKey !== logKey || typeof value.raw !== "string" ||
      !(value.logRaw === null || typeof value.logRaw === "string")) throw Error("Copia incompatible con este entorno o servicio.");
  const rows = JSON.parse(value.raw);
  if (!validMeasurements(rows,headers)) throw Error("Mediciones inválidas en la copia.");
  const log = value.logRaw === null ? [] : JSON.parse(value.logRaw);
  if (!Array.isArray(log) || !log.every(e=>e && typeof e.at==="string" && typeof e.period==="string" && typeof e.reason==="string" && Array.isArray(e.changes))) throw Error("Histórico inválido en la copia.");
  return {rows,log};
}
export function restoreMeasurements(storage,key,logKey,expected,expectedLog,rows,log,headers) {
  if(!validMeasurements(rows,headers)||!validLog(log))return {ok:false,message:"Copia inválida."};
  return writePair(storage,key,logKey,expected,expectedLog,JSON.stringify(rows),JSON.stringify(log),headers,true);
}
