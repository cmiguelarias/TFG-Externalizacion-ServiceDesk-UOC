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
export function persistMeasurements(storage, key, logKey, expected, rows, entries, headers) {
  if (!validMeasurements(rows, headers)) return { ok: false, blocked: false, message: "No guardado: mediciones inválidas." };
  let before, logRaw, nextRaw, nextLog;
  try {
    before = storage.getItem(key);
    if (before !== expected) return { ok: false, blocked: true, message: "No guardado: otra sesión ha cambiado las mediciones. Recarga antes de continuar." };
    if (before !== null && !validMeasurements(JSON.parse(before), headers)) return { ok: false, blocked: true, message: "No guardado: datos originales inválidos." };
    logRaw = storage.getItem(logKey);
    const log = logRaw === null ? [] : JSON.parse(logRaw);
    if (!Array.isArray(log) || !log.every(e => e && typeof e.at === "string" && typeof e.period === "string" && typeof e.reason === "string" && Array.isArray(e.changes))) return { ok: false, blocked: true, message: "No guardado: histórico inválido; se conserva el original." };
    nextRaw = JSON.stringify(rows);
    nextLog = JSON.stringify([...log, ...entries]);
    if (storage.getItem(key) !== before || storage.getItem(logKey) !== logRaw) return { ok: false, blocked: true, message: "No guardado: cambio concurrente detectado." };
  } catch { return { ok: false, blocked: true, message: "No guardado: no se pudo leer o validar el almacenamiento." }; }
  let wrote = false;
  try {
    backupMeasurements(storage, key, logKey, before, logRaw);
    if (storage.getItem(key) !== before || storage.getItem(logKey) !== logRaw) return { ok:false, blocked:true, message:"No guardado: cambio concurrente tras copia preventiva." };
    storage.setItem(key, nextRaw);
    wrote = true;
    storage.setItem(logKey, nextLog);
    return { ok: true, raw: nextRaw };
  } catch {
    let restored = !wrote;
    if (wrote) try {
      if (storage.getItem(key) === nextRaw) {
        if (before === null) storage.removeItem(key); else storage.setItem(key, before);
        restored = storage.getItem(key) === before;
      }
    } catch {}
    return { ok: false, blocked: !restored, message: restored ? "No guardado: almacenamiento no disponible; mediciones anteriores conservadas." : "No guardado: recuperación no confirmada. No continúes editando." };
  }
}

 // CAM-198.3: one local previous snapshot per service, never upload it.
export function backupMeasurements(storage, key, logKey, raw, logRaw) {
  const snapshot = JSON.stringify({format:"CMIS-measurements-backup",version:1,key,logKey,raw,logRaw,createdAt:new Date().toISOString()});
  const backupKey = key + ":backup-v1";
  storage.setItem(backupKey,snapshot);
  if(storage.getItem(backupKey)!==snapshot) throw Error("Copia preventiva no verificada");
  return snapshot;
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
  if(!validMeasurements(rows,headers)||!Array.isArray(log)||!log.every(e=>e && typeof e.at==="string" && typeof e.period==="string" && typeof e.reason==="string" && Array.isArray(e.changes))) return {ok:false,message:"Copia inválida."};
  let wrote=false,logWrote=false,nextRaw=JSON.stringify(rows),nextLog=JSON.stringify(log);
  try {
    if(storage.getItem(key)!==expected||storage.getItem(logKey)!==expectedLog) return {ok:false,message:"El original ha cambiado. Prepara de nuevo la restauración."};
    backupMeasurements(storage,key,logKey,expected,expectedLog);
    if(storage.getItem(key)!==expected||storage.getItem(logKey)!==expectedLog) return {ok:false,message:"Cambio concurrente. Restauración cancelada."};
    storage.setItem(key,nextRaw);wrote=true;
    storage.setItem(logKey,nextLog);logWrote=true;
    if(storage.getItem(key)!==nextRaw||storage.getItem(logKey)!==nextLog) throw Error("Verificación fallida");
    return {ok:true};
  } catch {
    let restored=true;
    try {
      if(logWrote){if(storage.getItem(logKey)!==nextLog) restored=false;else if(expectedLog===null)storage.removeItem(logKey);else storage.setItem(logKey,expectedLog);}
      if(wrote){if(storage.getItem(key)!==nextRaw) restored=false;else if(expected===null)storage.removeItem(key);else storage.setItem(key,expected);}
      restored=restored&&storage.getItem(key)===expected&&storage.getItem(logKey)===expectedLog;
    } catch {restored=false;}
    return {ok:false,message:restored?"Restauración cancelada; original conservado.":"Restauración no confirmada. Conserva la copia preventiva y no edites."};
  }
}
