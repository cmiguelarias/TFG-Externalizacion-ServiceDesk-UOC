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
