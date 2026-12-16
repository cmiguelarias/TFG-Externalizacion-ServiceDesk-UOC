import { ChangeEvent, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { CMIS_CATALOG, CatalogIndicator } from "./catalog";
import { INITIAL_CSV, DataRow, initialData, parseCsv } from "./data";
import { readMeasurements, persistMeasurements, readRecoveryFile, restoreMeasurements, readRecoveryState, recoveryLimit } from "./measurement-protection.mjs";

const MONTHS = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];
const MONTHS_SHORT = [
  "Ene",
  "Feb",
  "Mar",
  "Abr",
  "May",
  "Jun",
  "Jul",
  "Ago",
  "Sep",
  "Oct",
  "Nov",
  "Dic",
];
type Frequency = 1 | 3 | 6 | 12;
type Status = "good" | "risk" | "bad" | "na";
type View = "resumen" | "detalle" | "incumplimientos" | "informe" | "intercambio";
type Indicator = {
  id: string;
  catalogId: string;
  label: string;
  op: ">" | ">=" | "<";
  target: number;
  time?: string;
  annual?: boolean;
  group?: string;
  priority?: number;
  type?: "respuesta" | "resolución";
};
type ActionItem = {
  id: string;
  deviation: string;
  action: string;
  owner: string;
  due: string;
  status: string;
};
type BreachRecord = {
  id: string;
  indicatorId?: string;
  cause?: string;
  owner?: string;
  actionId?: string;
  contractualReference?: string;
  applicationCondition?: string;
  economicBase?: number;
  proposedAmount?: number;
  approvedAmount?: number;
  reviewStep?: string;
  period: string;
  title: string;
  regime: "PPT" | "PCAP";
  basis: string;
  stage: "Detectado" | "Evaluación pendiente" | "Propuesta" | "Resuelto";
  imputability: "Pendiente" | "No imputable" | "Imputable";
  observed: string;
  assigned: string;
  evidence: string;
  correction: number;
  allegation: string;
  proposal: number;
  decision: string;
  resolved: number;
};
type CorrectiveAction = {
  id: string;
  sourceId: string;
  description: string;
  owner: string;
  opened: string;
  due: string;
  status: "Pendiente" | "En curso" | "En validación" | "Cerrada";
  evidence: string;
  effectiveness: string;
  closed: string;
};

const initialBreaches: BreachRecord[] = [
  {
    id: "EXP-2027-003",
    indicatorId: "ANS-N1",
    actionId: "AC-2027-001",
    period: "Marzo 2027",
    title: "Incumplimiento de indicador de N1",
    regime: "PPT",
    basis: "Ajuste del 1 % por incumplimiento de indicadores de N1",
    stage: "Resuelto",
    imputability: "Imputable",
    observed: "Indicador N1 por debajo del objetivo en la muestra validada.",
    assigned: "Resultado observado conservado; indicador medible.",
    evidence: "Informe mensual simulado y acta de validación académica.",
    correction: 1,
    allegation: "Alegaciones revisadas en plazo.",
    proposal: 1,
    decision: "Ajuste validado por el órgano competente (simulado).",
    resolved: 1,
  },
  {
    id: "EXP-2027-004",
    indicatorId: "ANS-INC-P1-S",
    actionId: "AC-2027-002",
    period: "Abril 2027",
    title: "Incidencia P1 no resuelta por N2",
    regime: "PPT",
    basis: "Ajuste del 1 % por cada incidencia P1 no resuelta por N2",
    stage: "Evaluación pendiente",
    imputability: "Pendiente",
    observed: "Un caso identificado para análisis individual.",
    assigned: "No procede asignación sustitutiva.",
    evidence: "Trazabilidad técnica pendiente de revisión.",
    correction: 1,
    allegation: "Pendiente de apertura del trámite.",
    proposal: 0,
    decision: "Sin decisión.",
    resolved: 0,
  },
  {
    id: "EXP-2027-005",
    indicatorId: "ANS-INC-P3-S",
    actionId: "AC-2027-003",
    period: "Abril 2027",
    title: "Cumplimiento defectuoso de tiempos de resolución P3",
    regime: "PCAP",
    basis: "Hasta el 10 % del precio del contrato",
    stage: "Detectado",
    imputability: "Pendiente",
    observed: "Desviación detectada; no acredita por sí sola el supuesto del 25 %.",
    assigned: "Resultado observado diferenciado del valor contractual.",
    evidence: "Registro mensual CMIS; requiere expediente contradictorio.",
    correction: 1,
    allegation: "No iniciadas.",
    proposal: 0,
    decision: "Sin propuesta del responsable del contrato.",
    resolved: 0,
  },
];
type Service156 = {id:string; name:string};
const serviceRegistry156 = "CMIS-BETA:services-v1";
const defaultService156:Service156={id:"service-desk",name:"Service Desk"};
function readServices156():Service156[]{
  try {
    const raw:unknown=JSON.parse(localStorage.getItem(serviceRegistry156)??"[]");
    if(!Array.isArray(raw))return [defaultService156];
    const seen=new Set([defaultService156.id]);
    return [defaultService156,...raw.filter((x):x is Service156=>{if(!x||typeof x.id!=="string"||!/^svc-[a-z0-9-]+$/.test(x.id)||typeof x.name!=="string"||!x.name.trim()||seen.has(x.id))return false;seen.add(x.id);return true;})];
  } catch{return [defaultService156];}
}
const services156=readServices156();
const activeService156=services156.find(s=>s.id===new URLSearchParams(location.search).get("service"))??defaultService156;
const isDefault156=activeService156.id===defaultService156.id;
const scope156=(key:string)=>isDefault156?key:key+":service:"+activeService156.id;
function switchService156(id:string){
  const url=new URL(location.href);
  if(id===defaultService156.id)url.searchParams.delete("service");else url.searchParams.set("service",id);
  location.assign(url.href);
}
function ServiceSelector156(){
  const [name,setName]=useState("");
  const [error,setError]=useState("");
  const create=()=>{
    const clean=name.trim();
    if(!clean||clean.length>80||services156.some(s=>s.name.toLowerCase()===clean.toLowerCase())){setError("Introduce un nombre único de 1 a 80 caracteres.");return;}
    const id="svc-"+crypto.randomUUID();
    try{localStorage.setItem(serviceRegistry156,JSON.stringify([...readServices156(),{id,name:clean}].filter(s=>s.id!==defaultService156.id)));}catch{setError("No se pudo guardar el servicio.");return;}
    switchService156(id);
  };
  return <section className="panel no-print ui-scope183" aria-label="Servicio monitorizado"><div className="ans148-body"><h2 className="ui-scope-title183">Servicio monitorizado</h2><div className="ans148-filters ui-scope-row183"><label className="ui-scope-label183">Servicio activo <select className="ui-scope-select183" value={activeService156.id} onChange={e=>{if(window.confirm("Cambiar servicio recarga la aplicación. Guarda los borradores antes de continuar."))switchService156(e.target.value);}}>{services156.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></label><details><summary>Crear servicio</summary><label className="ui-scope-label183">Nombre <input className="ui-scope-input183" value={name} maxLength={80} onChange={e=>setName(e.target.value)}/></label><button className="ui-action182 ui-primary182" type="button" onClick={()=>{if(window.confirm("Crear un servicio vacío y cambiar a él. Guarda antes los borradores."))create();}}>Crear y abrir</button><p role="status">{error}</p></details></div><p className="panel-note ui-scope-note183">Datos locales separados por servicio. Los nuevos servicios reutilizan el catálogo académico y los ejercicios 2027–2028; no heredan las mediciones ni los expedientes de ejemplo.</p></div></section>;
}
const BREACH_STORAGE_KEY = scope156("CMIS-BETA:service-desk-incumplimientos-v1");
const ACTION_STORAGE_KEY = scope156("CMIS-BETA:cmis-acciones-contractuales-v1");
const MEASUREMENT_STORAGE_KEY = scope156("CMIS-BETA:cmis-mediciones-v2");
const initialContractActions: CorrectiveAction[] = [
  {
    id: "AC-2027-001",
    sourceId: "EXP-2027-003",
    description: "Revisar la resolución en N1 y actualizar las pautas de diagnóstico.",
    owner: "CGP / GIS",
    opened: "2027-03-31",
    due: "2027-04-20",
    status: "Cerrada",
    evidence: "Acta de revisión y guía operativa simuladas.",
    effectiveness: "Eficacia pendiente de contraste trimestral.",
    closed: "2027-04-18",
  },
  {
    id: "AC-2027-002",
    sourceId: "EXP-2027-004",
    description: "Analizar la trazabilidad del caso P1 y la intervención de N2.",
    owner: "CGP",
    opened: "2027-04-05",
    due: "2027-05-15",
    status: "En curso",
    evidence: "Trazas técnicas simuladas en recopilación.",
    effectiveness: "No evaluada.",
    closed: "",
  },
  {
    id: "AC-2027-003",
    sourceId: "EXP-2027-005",
    description: "Verificar la muestra de tiempos de respuesta antes de formular propuesta.",
    owner: "PMO",
    opened: "2027-04-08",
    due: "2027-05-20",
    status: "Pendiente",
    evidence: "Pendiente.",
    effectiveness: "No evaluada.",
    closed: "",
  },
];

function isBreachRecord(value: unknown): value is BreachRecord {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<BreachRecord>;
  return (
    typeof item.id === "string" &&
    (item.indicatorId === undefined || typeof item.indicatorId === "string") &&
    typeof item.period === "string" &&
    typeof item.title === "string" &&
    (item.regime === "PPT" || item.regime === "PCAP") &&
    ["Detectado", "Evaluación pendiente", "Propuesta", "Resuelto"].includes(item.stage ?? "") &&
    ["Pendiente", "No imputable", "Imputable"].includes(item.imputability ?? "") &&
    typeof item.observed === "string" &&
    typeof item.assigned === "string" &&
    typeof item.evidence === "string" &&
    typeof item.correction === "number" &&
    typeof item.allegation === "string" &&
    typeof item.proposal === "number" &&
    typeof item.decision === "string" &&
    typeof item.resolved === "number"
  );
}
function isCorrectiveAction(value: unknown): value is CorrectiveAction {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<CorrectiveAction>;
  return (
    typeof item.id === "string" &&
    typeof item.sourceId === "string" &&
    typeof item.description === "string" &&
    typeof item.owner === "string" &&
    typeof item.opened === "string" &&
    typeof item.due === "string" &&
    ["Pendiente", "En curso", "En validación", "Cerrada"].includes(item.status ?? "") &&
    typeof item.evidence === "string" &&
    typeof item.effectiveness === "string" &&
    typeof item.closed === "string"
  );
}

function loadLocalBreaches(): BreachRecord[] {
  try {
    const stored = window.localStorage.getItem(BREACH_STORAGE_KEY);
    if (!stored) return isDefault156 ? initialBreaches : [];
    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed) || !parsed.every(isBreachRecord)) return isDefault156 ? initialBreaches : [];
    const links: Record<string, Pick<BreachRecord, "indicatorId" | "actionId">> = {
      "EXP-2027-003": { indicatorId: "ANS-N1", actionId: "AC-2027-001" },
      "EXP-2027-004": { indicatorId: "ANS-INC-P1-S", actionId: "AC-2027-002" },
      "EXP-2027-005": { indicatorId: "ANS-INC-P3-S", actionId: "AC-2027-003" },
    };
    return parsed.map((record) => ({ ...record, ...links[record.id] }));
  } catch {
    return isDefault156 ? initialBreaches : [];
  }
}
function loadLocalMeasurements() {
  try {
    return readMeasurements(window.localStorage, MEASUREMENT_STORAGE_KEY, INITIAL_CSV.split("\n")[0].split(";"), isDefault156 ? initialData : []);
  } catch {
    return { status: "unavailable", raw: null, rows: [] as DataRow[] };
  }
}
function loadLocalActions(): CorrectiveAction[] {
  try {
    const stored = window.localStorage.getItem(ACTION_STORAGE_KEY);
    if (!stored) return isDefault156 ? initialContractActions : [];
    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) && parsed.every(isCorrectiveAction)
      ? parsed
      : (isDefault156 ? initialContractActions : []);
  } catch {
    return isDefault156 ? initialContractActions : [];
  }
}

const priorities: Indicator[] = [];
for (const group of ["Incidencias", "Peticiones"]) {
  for (let priority = 1; priority <= 3; priority++) {
    for (const type of ["respuesta", "resolución"] as const) {
      priorities.push({
        id: `${group === "Incidencias" ? "i" : "p"}${priority}${type === "respuesta" ? "r" : "s"}`,
        catalogId: `ANS-${group === "Incidencias" ? "INC" : "PET"}-P${priority}-${type === "respuesta" ? "R" : "S"}`,
        label: `${group} P${priority} · ${type === "respuesta" ? "Respuesta" : "Resolución"}`,
        op: group === "Peticiones" && priority === 3 ? ">=" : ">",
        target: priority === 1 ? 95 : 90,
        time: (type === "respuesta" ? ["<15 min", "<1 h", "<90 min"] : ["<4 h", "<12 h", "<24 h"])[
          priority - 1
        ],
        group,
        priority,
        type,
      });
    }
  }
}

const general: Indicator[] = [
  {
    id: "tel",
    catalogId: "ANS-TEL",
    label: "Atención telefónica",
    op: ">",
    target: 95,
    time: "<45 s",
  },
  { id: "esc", catalogId: "ANS-ESC", label: "Escalado P1", op: ">", target: 99, time: "<5 min" },
  { id: "unatt", catalogId: "ANS-NA", label: "Demandas no atendidas", op: "<", target: 3 },
  {
    id: "reg",
    catalogId: "ANS-REG",
    label: "Registro de peticiones no web",
    op: ">",
    target: 95,
    time: "<15 min",
  },
  { id: "n1", catalogId: "ANS-N1", label: "Incidencias resueltas por N1", op: ">", target: 15 },
  { id: "sat", catalogId: "ANS-SAT", label: "Satisfacción de usuarios", op: ">", target: 80 },
  {
    id: "rot",
    catalogId: "ANS-ROT",
    label: "Rotación del personal",
    op: "<",
    target: 30,
    annual: true,
  },
  {
    id: "incorp",
    catalogId: "ANS-ALT",
    label: "Incorporación por rotación",
    op: ">",
    target: 90,
    time: "<10 días lab.",
  },
];
const ans = [...priorities, ...general];
const ola = [1, 2, 3].flatMap((priority) => [
  {
    id: `o${priority}d`,
    catalogId: `OLA-P${priority}-DER`,
    label: `P${priority} · Derivación`,
    time: ["<5 min", "<15 min", "<30 min"][priority - 1],
  },
  {
    id: `o${priority}a`,
    catalogId: `OLA-P${priority}-ACE`,
    label: `P${priority} · Aceptación`,
    time: ["<10 min", "<30 min", "<60 min"][priority - 1],
  },
]);
const catalogById = new Map(CMIS_CATALOG.map((indicator) => [indicator.id, indicator]));
const catalogName = (id: string) => catalogById.get(id)?.name ?? id;

const formatNumber = (value: number | null, digits = 0) =>
  value == null
    ? "N/E"
    : value.toLocaleString("es-ES", {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      });
const formatPct = (value: number | null, digits = 1) =>
  value == null ? "N/E" : `${formatNumber(value, digits)} %`;
const sum = (rows: DataRow[], key: string) =>
  rows.reduce((total, row) => total + (row[key] ?? 0), 0);
const pair = (rows: DataRow[], id: string) => [sum(rows, `${id}_n`), sum(rows, `${id}_d`)] as const;
const ratio = (rows: DataRow[], id: string) => {
  const [numerator, denominator] = pair(rows, id);
  return denominator ? (numerator / denominator) * 100 : null;
};
const value = (rows: DataRow[], indicator: Indicator) => {
  if (indicator.annual) {
    return rows.length === 12 && pair(rows, indicator.id)[1] > 0
      ? (pair(rows, indicator.id)[0] / (pair(rows, indicator.id)[1] / 12)) * 100
      : null;
  }
  return ratio(rows, indicator.id);
};
const state = (result: number | null, indicator: Indicator): Status => {
  if (result == null || !Number.isFinite(result)) return "na";
  const passes =
    indicator.op === "<"
      ? result < indicator.target
      : indicator.op === ">="
        ? result >= indicator.target
        : result > indicator.target;
  if (!passes) return "bad";
  return Math.abs(result - indicator.target) <= 2.000001 ? "risk" : "good";
};
const stateLabel: Record<Status, string> = {
  good: "Cumple",
  risk: "Alerta preventiva",
  bad: "Incumple",
  na: "No evaluable",
};
const objective = (indicator: Indicator) =>
  `${indicator.op === ">=" ? "≥" : indicator.op}${indicator.target} %${indicator.time ? ` en ${indicator.time}` : ""}${indicator.annual ? " anual" : ""}`;
const KPI_RESULT_KEYS: Record<
  string,
  { key: string; kind: "ratio" | "sum" | "balance" | "minutes" | "average" }
> = {
  "KPI-01": { key: "incidents", kind: "sum" },
  "KPI-04": { key: "requests", kind: "sum" },
  "KPI-07": { key: "n2", kind: "ratio" },
  "KPI-08": { key: "other", kind: "ratio" },
  "KPI-09": { key: "external", kind: "ratio" },
  "KPI-10": { key: "externalref", kind: "ratio" },
  "KPI-11": { key: "onecall", kind: "ratio" },
  "KPI-12": { key: "fcr", kind: "ratio" },
  "KPI-14": { key: "abandon", kind: "ratio" },
  "KPI-15": { key: "p1count", kind: "sum" },
  "KPI-16": { key: "misclass", kind: "ratio" },
  "KPI-17": { key: "misesc", kind: "ratio" },
  "KPI-18": { key: "reopen", kind: "ratio" },
  "KPI-19": { key: "imac", kind: "sum" },
  "KPI-20": { key: "imachours", kind: "minutes" },
  "KPI-21": { key: "imacok", kind: "ratio" },
  "KPI-22": { key: "imaccoord", kind: "ratio" },
  "KPI-23": { key: "knowledge", kind: "ratio" },
  "KPI-25": { key: "quality", kind: "ratio" },
  "KPI-26": { key: "complaints", kind: "sum" },
  "KPI-27": { key: "productivity", kind: "average" },
  "KPI-28": { key: "occup", kind: "ratio" },
  "KPI-29": { key: "backlog", kind: "balance" },
  "KPI-30": { key: "resolvehours", kind: "minutes" },
};
const catalogResult = (rows: DataRow[], indicator: CatalogIndicator) => {
  if (!rows.length) return { result: "N/E", status: "Pendiente", numeric: null as number | null };
  if (indicator.family === "ANS") {
    const operational = ans.find((item) => item.catalogId === indicator.id);
    if (!operational) return { result: "N/E", status: "Pendiente", numeric: null };
    const result = value(rows, operational);
    const currentState = state(result, operational);
    return {
      result: formatPct(result, result != null && Number.isInteger(result) ? 0 : 1),
      status:
        currentState === "risk"
          ? "Alerta preventiva"
          : currentState === "na"
            ? operational.annual && rows.length < 12
              ? "No aplicable al periodo"
              : "Sin medición"
            : stateLabel[currentState],
      numeric: result,
    };
  }
  if (indicator.family === "OLA") {
    const operational = ola.find((item) => item.catalogId === indicator.id);
    const result = operational ? ratio(rows, operational.id) : null;
    return {
      result: formatPct(result),
      status: result == null ? "Pendiente" : "Pendiente de validación",
      numeric: result,
    };
  }
  if (indicator.id === "KPI-31") {
    const denominator = sum(rows, "incidents");
    const result = denominator ? (sum(rows, "recurring") / denominator) * 100 : null;
    return {
      result: formatPct(result),
      status: result == null ? "Pendiente" : "Medido · sin umbral",
      numeric: result,
    };
  }
  const mapping = KPI_RESULT_KEYS[indicator.id];
  if (!mapping) return { result: "N/E", status: "Sin medición", numeric: null };
  if (mapping.kind === "ratio") {
    const result = ratio(rows, mapping.key);
    return {
      result: formatPct(result),
      status: result == null ? "Pendiente" : "Medido · sin umbral",
      numeric: result,
    };
  }
  if (mapping.kind === "sum") {
    const result = sum(rows, mapping.key);
    return { result: formatNumber(result), status: "Medido · sin umbral", numeric: result };
  }
  if (mapping.kind === "balance") {
    const result = rows.at(-1)?.[mapping.key] ?? null;
    return {
      result: formatNumber(result),
      status: result == null ? "Pendiente" : "Medido · sin umbral",
      numeric: result,
    };
  }
  const [numerator, denominator] = pair(rows, mapping.key);
  const result = denominator
    ? mapping.kind === "minutes"
      ? (numerator / denominator) * 60
      : numerator / denominator
    : null;
  return {
    result:
      result == null
        ? "N/E"
        : mapping.kind === "minutes"
          ? `${formatNumber(result, 1)} min`
          : `${formatNumber(result, 1)} casos/h`,
    status: result == null ? "Pendiente" : "Medido · sin umbral",
    numeric: result,
  };
};

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    table: (
      <>
        <path d="M4 5h16v14H4z" />
        <path d="M4 10h16M9 5v14" />
      </>
    ),
    file: (
      <>
        <path d="M6 2h8l4 4v16H6z" />
        <path d="M14 2v5h5M9 12h6M9 16h6" />
      </>
    ),
    upload: (
      <>
        <path d="M12 16V4M7 9l5-5 5 5" />
        <path d="M4 15v5h16v-5" />
      </>
    ),
    download: (
      <>
        <path d="M12 4v12M7 11l5 5 5-5" />
        <path d="M4 20h16" />
      </>
    ),
    print: (
      <>
        <path d="M7 9V3h10v6M7 17H4V9h16v8h-3M7 14h10v7H7z" />
        <circle cx="17" cy="12" r=".5" fill="currentColor" />
      </>
    ),
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v6M12 7h.01" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    shield: (
      <>
        <path d="M12 3 5 6v5c0 4.6 2.8 8 7 10 4.2-2 7-5.4 7-10V6z" />
        <path d="M9 12h6M12 9v6" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    alert: (
      <>
        <path d="M12 3 2.8 20h18.4z" />
        <path d="M12 9v5M12 17h.01" />
      </>
    ),
    ecosystem: (
      <>
        <rect x="3" y="4" width="6" height="6" rx="1" />
        <rect x="15" y="4" width="6" height="6" rx="1" />
        <rect x="3" y="15" width="6" height="6" rx="1" />
        <rect x="15" y="15" width="6" height="6" rx="1" />
        <path d="M9 7h6M6 10v5M18 10v5M9 18h6" />
      </>
    ),
    scale: (
      <>
        <path d="M12 3v18M6 6h12M4 20h16" />
        <path d="m6 6-3 7h6L6 6Zm12 0-3 7h6l-3-7Z" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M8 3v4M16 3v4M3 10h18M7 14h3M14 14h3M7 18h3" />
      </>
    ),
    monitor: (
      <>
        <rect x="3" y="3" width="18" height="14" rx="2" />
        <path d="M8 21h8M12 17v4M7 12l3-3 3 2 4-5" />
      </>
    ),
    roadmap: (
      <>
        <circle cx="6" cy="6" r="3" />
        <circle cx="18" cy="18" r="3" />
        <path d="M9 6h4a3 3 0 0 1 3 3v0a3 3 0 0 1-3 3h-2a3 3 0 0 0-3 3v0" />
      </>
    ),
    external: (
      <>
        <path d="M14 4h6v6M20 4l-9 9" />
        <path d="M18 13v6H5V6h6" />
      </>
    ),
    close: <path d="M5 5l14 14M19 5 5 19" />,
  };
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function StatusValue({
  result,
  indicator,
  compact = false,
}: {
  result: number | null;
  indicator: Indicator;
  compact?: boolean;
}) {
  const status = state(result, indicator);
  return (
    <span className={`status status-${status}`} title={stateLabel[status]}>
      <i />
      {compact ? (
        formatPct(result, Number.isInteger(result) ? 0 : 1)
      ) : (
        <>
          <b>{formatPct(result, Number.isInteger(result) ? 0 : 1)}</b>
          <small>{stateLabel[status]}</small>
        </>
      )}
    </span>
  );
}

function Panel({
  title,
  eyebrow,
  children,
  className = "",
}: {
  title: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`panel ${className}`}>
      <header className="panel-header">
        {eyebrow && <span>{eyebrow}</span>}
        <h2>{title}</h2>
      </header>
      {children}
    </section>
  );
}

function KpiCard({
  label,
  value,
  note,
  tone = "blue",
  index,
  accent = "ans",
  comparison,
  onClick,
}: {
  label: string;
  value: string;
  note: string;
  tone?: string;
  index: string;
  accent?: "ans" | "ola" | "kpi" | "activity";
  comparison?: { text: string; assessment: "good" | "bad" | "neutral" | "na" };
  onClick?: () => void;
}) {
  return (
    <button
      className={`kpi-card tone-${tone} accent-${accent}`}
      onClick={onClick}
      aria-label={`${label}: ${value}. Consultar detalle`}
    >
      <div className="kpi-top">
        <span className="kpi-index">{index}</span>
        <span className="kpi-label">{label}</span>
      </div>
      <strong>{value}</strong>
      <p>{note}</p>
      {comparison && (
        <span className={`kpi-comparison comparison-${comparison.assessment}`}>
          {comparison.text}
        </span>
      )}
      <span className="card-link">
        Consultar detalle <Icon name="chevron" size={13} />
      </span>
    </button>
  );
}

function EvolutionChart({ data, activeMonth }: { data: DataRow[]; activeMonth: number }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const points = data
    .filter((row) => row.month <= activeMonth)
    .map((row) => {
      const monthRows = [row];
      const evaluable = ans.filter(
        (indicator) => state(value(monthRows, indicator), indicator) !== "na",
      );
      const compliant = evaluable.filter((indicator) =>
        ["good", "risk"].includes(state(value(monthRows, indicator), indicator)),
      );
      return {
        month: row.month,
        satisfaction: ratio(monthRows, "sat") ?? 0,
        ans: evaluable.length ? (compliant.length / evaluable.length) * 100 : 0,
      };
    });
  const x = (month: number) => 48 + (month - 1) * (500 / Math.max(1, activeMonth - 1));
  const y = (v: number) => 142 - ((v - 60) / 40) * 106;
  const selected =
    hovered == null ? points.at(-1) : points.find((point) => point.month === hovered);
  return (
    <div className="chart-wrap">
      <div className="chart-caption">
        <span>Evolución del ejercicio</span>
        <b>
          {selected
            ? `${MONTHS[selected.month - 1]} · ANS ${formatPct(selected.ans, 1)} · Satisfacción ${formatPct(selected.satisfaction, 0)}`
            : "Sin datos"}
        </b>
      </div>
      <svg
        className="chart"
        viewBox="0 0 590 190"
        role="img"
        aria-label="Evolución histórica de satisfacción"
      >
        {[60, 80, 100].map((tick) => (
          <g key={tick}>
            <line
              x1="48"
              x2="558"
              y1={y(tick)}
              y2={y(tick)}
              className={tick === 80 ? "target-line" : "grid-line"}
            />
            <text x="8" y={y(tick) + 4}>
              {tick} %
            </text>
          </g>
        ))}
        <polyline
          className="chart-line chart-line-ans"
          points={points.map((point) => `${x(point.month)},${y(point.ans)}`).join(" ")}
        />
        <polyline
          className="chart-line chart-line-sat"
          points={points.map((point) => `${x(point.month)},${y(point.satisfaction)}`).join(" ")}
        />
        {points.map((point) => (
          <g
            key={point.month}
            onMouseEnter={() => setHovered(point.month)}
            onMouseLeave={() => setHovered(null)}
            className="chart-point"
          >
            <circle
              className="point-ans"
              cx={x(point.month)}
              cy={y(point.ans)}
              r={hovered === point.month ? 6 : 4}
            />
            <circle
              className="point-sat"
              cx={x(point.month)}
              cy={y(point.satisfaction)}
              r={hovered === point.month ? 6 : 4}
            />
            <text
              className="point-value"
              x={x(point.month)}
              y={Math.min(y(point.ans), y(point.satisfaction)) - 10}
              textAnchor="middle"
            >
              {formatNumber(point.ans, 0)}%
            </text>
            <text x={x(point.month)} y="174" textAnchor="middle">
              {MONTHS_SHORT[point.month - 1]}
            </text>
          </g>
        ))}
      </svg>
      <div className="chart-legend">
        <span>
          <i className="line-sample ans-sample" />
          Cumplimiento ANS/SLA
        </span>
        <span>
          <i className="line-sample sat-sample" />
          Satisfacción de usuarios
        </span>
        <span>
          <i className="target-sample" />
          Objetivo satisfacción &gt;80 %
        </span>
      </div>
    </div>
  );
}

function PriorityCompliance({ rows }: { rows: DataRow[] }) {
  return (
    <div className="priority-bars">
      {[1, 2, 3].map((priority) => {
        const indicators = priorities.filter((indicator) => indicator.priority === priority);
        const response = indicators.filter((indicator) => indicator.type === "respuesta");
        const resolution = indicators.filter((indicator) => indicator.type === "resolución");
        const aggregate = (items: Indicator[]) => {
          const numerator = items.reduce((total, item) => total + pair(rows, item.id)[0], 0);
          const denominator = items.reduce((total, item) => total + pair(rows, item.id)[1], 0);
          return denominator ? (numerator / denominator) * 100 : null;
        };
        const states = indicators.map((indicator) => state(value(rows, indicator), indicator));
        const visualState = states.includes("bad")
          ? "bad"
          : states.every((item) => item === "na")
            ? "na"
            : states.includes("risk")
              ? "risk"
              : "good";
        const responseValue = aggregate(response);
        const resolutionValue = aggregate(resolution);
        return (
          <div className={`priority-row priority-${visualState}`} key={priority}>
            <div className="priority-label">
              <b>P{priority}</b>
              <span className={`status-text status-${visualState}`}>{stateLabel[visualState]}</span>
            </div>
            <div className="priority-measure">
              <span>Respuesta</span>
              <div>
                <i style={{ width: `${responseValue ?? 0}%` }} />
              </div>
              <b>{formatPct(responseValue, 1)}</b>
            </div>
            <div className="priority-measure">
              <span>Resolución</span>
              <div>
                <i style={{ width: `${resolutionValue ?? 0}%` }} />
              </div>
              <b>{formatPct(resolutionValue, 1)}</b>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ActivityDistribution({
  incidents,
  requests,
  onClick,
}: {
  incidents: number;
  requests: number;
  onClick: () => void;
}) {
  const total = incidents + requests;
  const incidentShare = total ? (incidents / total) * 100 : 0;
  return (
    <button className="activity-distribution" onClick={onClick}>
      <div
        className="donut"
        style={{
          background: `conic-gradient(var(--ans-color) 0 ${incidentShare}%, var(--kpi-color) ${incidentShare}% 100%)`,
        }}
      >
        <span>
          <b>{formatNumber(total)}</b>total
        </span>
      </div>
      <div className="distribution-legend">
        <div>
          <i className="incident-dot" />
          <span>Incidencias</span>
          <b>{formatNumber(incidents)}</b>
          <small>{formatPct(incidentShare, 0)}</small>
        </div>
        <div>
          <i className="request-dot" />
          <span>Peticiones</span>
          <b>{formatNumber(requests)}</b>
          <small>{formatPct(100 - incidentShare, 0)}</small>
        </div>
      </div>
      <span className="distribution-link">
        Consultar detalle <Icon name="chevron" size={13} />
      </span>
    </button>
  );
}

const ECOSYSTEM_APPS = [
  {
    id: "eva",
    acronym: "EVA",
    name: "Evaluación y Valoración de Ofertas",
    icon: "scale",
    url: "https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/EVA-BETA/",
    purpose: "Contratación, valoración y adjudicación",
    features: [
      "Evaluación de las ofertas presentadas",
      "Valoración técnica y económica",
      "Apoyo al proceso de adjudicación",
    ],
  },
  {
    id: "gtc",
    acronym: "GTC",
    name: "Gestión de Turnos y Cobertura",
    icon: "calendar",
    url: "https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/GTC-BETA/",
    purpose: "Recursos, transición y prestación",
    features: [
      "Planificación de turnos",
      "Organización de los recursos",
      "Seguimiento de la cobertura del servicio",
    ],
  },
  {
    id: "cmis",
    acronym: "CMIS",
    name: "Cuadro de Mando Integral del Servicio",
    icon: "monitor",
    url: "https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/CMIS-BETA/",
    purpose: "Medición, seguimiento y mejora continua",
    features: [
      "Monitorización de los 57 elementos de control",
      "Seguimiento de ANS/SLA, OLA y KPI",
      "Control de incumplimientos y penalizaciones",
      "Generación de informes de seguimiento",
    ],
    current: true,
  },
  {
    id: "scsp",
    acronym: "SCSP",
    name: "Sistema de Control y Seguimiento del Proyecto",
    icon: "roadmap",
    url: "https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/SCSP-BETA/",
    purpose: "Supervisión transversal del proyecto",
    features: [
      "Planificación y seguimiento de fases e hitos",
      "Control de entregables y actuaciones",
      "Seguimiento de reuniones, acuerdos y mecanismos de control",
      "Supervisión global del proyecto",
    ],
  },
] as const;

function EcosystemPanel({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="ecosystem-overlay no-print"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="ecosystem-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ecosystem-title"
      >
        <header className="ecosystem-header">
          <div>
            <span>TFG · EXTERNALIZACIÓN DEL SERVICE DESK</span>
            <h2 id="ecosystem-title">Ecosistema tecnológico del proyecto</h2>
            <p>
              Cuatro desarrollos complementarios para apoyar la planificación, gestión, seguimiento
              y control durante el ciclo de vida del proyecto.
            </p>
          </div>
          <button autoFocus onClick={onClose} aria-label="Cerrar ecosistema tecnológico">
            <Icon name="close" />
          </button>
        </header>

        <div className="ecosystem-content">
          <section className="ecosystem-apps" aria-label="Aplicaciones del ecosistema">
            {ECOSYSTEM_APPS.map((application) => (
              <article
                key={application.id}
                className={`ecosystem-card ecosystem-${application.id}${application.current ? " current" : ""}`}
              >
                <div className="ecosystem-card-head">
                  <span className="ecosystem-icon">
                    <Icon name={application.icon} size={23} />
                  </span>
                  <div>
                    <span>{application.acronym}</span>
                    <h3>{application.name}</h3>
                  </div>
                  {application.current && <b className="current-badge">Aplicación actual</b>}
                </div>
                <p>{application.purpose}</p>
                <ul>
                  {application.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a href={application.url} target="_blank" rel="noreferrer">
                  Acceder a {application.acronym}
                  <Icon name="external" size={14} />
                </a>
                <small>
                  <i />
                  Acceso público comprobado
                </small>
              </article>
            ))}
          </section>

          <section className="ecosystem-lifecycle" aria-labelledby="lifecycle-title">
            <div className="ecosystem-section-title">
              <span>CONTRIBUCIÓN FUNCIONAL</span>
              <h3 id="lifecycle-title">Relación con el ciclo de vida del proyecto</h3>
            </div>
            <div className="lifecycle-flow">
              <div className="lifecycle-stage stage-eva">
                <b>01 · EVA</b>
                <span>Contratación</span>
                <small>Valoración y adjudicación</small>
              </div>
              <i />
              <div className="lifecycle-stage stage-gtc">
                <b>02 · GTC</b>
                <span>Transición</span>
                <small>Recursos y cobertura</small>
              </div>
              <i />
              <div className="lifecycle-stage stage-cmis">
                <b>03 · CMIS</b>
                <span>Prestación</span>
                <small>Medición, seguimiento y mejora</small>
              </div>
            </div>
            <div className="lifecycle-transverse">
              <Icon name="roadmap" size={17} />
              <b>SCSP · Control transversal</b>
              <span>Fases, hitos, entregables, actuaciones, reuniones y acuerdos</span>
            </div>
          </section>

          <section className="ecosystem-resources" aria-labelledby="resources-title">
            <div className="ecosystem-section-title">
              <span>TRAZABILIDAD DOCUMENTAL</span>
              <h3 id="resources-title">Recursos de referencia</h3>
            </div>
            <div>
              <article>
                <span>01</span>
                <div>
                  <b>Tabla 27</b>
                  <p>
                    Matriz integrada de ANS/SLA, OLA y KPI incluida en la documentación del TFG.
                  </p>
                  <a
                    href="https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Consultar repositorio <Icon name="external" size={12} />
                  </a>
                </div>
              </article>
              <article>
                <span>02</span>
                <div>
                  <b>Anexo 06</b>
                  <p>Matriz fuente de los 20 ANS/SLA, 6 OLA y 31 KPI utilizados por CMIS.</p>
                  <a
                    href="https://raw.githubusercontent.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/main/Anexos/Anexo-06-Matriz-integrada-ANS-SLA-OLA-KPI.xlsx"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Descargar matriz XLSX <Icon name="external" size={12} />
                  </a>
                </div>
              </article>
              <article>
                <span>03</span>
                <div>
                  <b>Repositorio documental</b>
                  <p>Documentación, anexos y desarrollos complementarios del proyecto académico.</p>
                  <a
                    href="https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Abrir repositorio <Icon name="external" size={12} />
                  </a>
                </div>
              </article>
            </div>
          </section>

          <aside className="ecosystem-scope">
            <Icon name="info" />
            <p>
              <b>Alcance del prototipo.</b> Las cuatro aplicaciones son desarrollos complementarios
              del TFG. Sus enlaces facilitan la navegación y consulta, pero no implican integración
              automática, sincronización de datos ni conexiones mediante API.
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}

const uiKey146="CMIS-BETA:ui-preferences-v1";
const views146=[["resumen","Vista resumen"],["detalle","Detalle de indicadores"],["incumplimientos","Incumplimientos y penalizaciones"],["informe","Informe de seguimiento"],["intercambio","Intercambio ETP / SCSP"]] as const;
type Ui146={density:"normal"|"compact"|"comfortable";tables:boolean;icons:boolean;collapsed:boolean;remember:boolean;last:View;favorites:View[]};
const defaults146:Ui146={density:"normal",tables:false,icons:true,collapsed:false,remember:false,last:"resumen",favorites:[]};
function load146():Ui146{try{const p=JSON.parse(localStorage.getItem(uiKey146)||"null");if(!p||typeof p!=="object")return defaults146;const valid=(v:unknown):v is View=>views146.some(x=>x[0]===v);return {density:["normal","compact","comfortable"].includes(p.density)?p.density:"normal",tables:p.tables===true,icons:p.icons!==false,collapsed:p.collapsed===true,remember:p.remember===true,last:valid(p.last)?p.last:"resumen",favorites:Array.isArray(p.favorites)?[...new Set<View>(p.favorites.filter(valid))]:[]}}catch{return defaults146}}
const measurementLogKey151=scope156("CMIS-BETA:measurement-log-v1");
const fields151=INITIAL_CSV.split("\n")[0].split(";").filter(k=>k!=="year"&&k!=="month");
const pairExempt151=new Set(["resolvehours","imachours","productivity","regtime","rot"]);
type Log151={at:string;period:string;reason:string;changes:{field:string;before:number|null;after:number}[]};
function loadLog151():Log151[]{try{const x=JSON.parse(localStorage.getItem(measurementLogKey151)||"[]");return Array.isArray(x)?x.filter(v=>v&&typeof v.at==="string"&&typeof v.period==="string"&&typeof v.reason==="string"&&Array.isArray(v.changes)):[]}catch{return []}}
function validate151(row:DataRow){
 const errors:string[]=[],warnings:string[]=[];
 for(const k of fields151){if(!Number.isFinite(row[k])||row[k]<0)errors.push(k+": valor ausente o no válido");}
 for(const k of fields151.filter(k=>k.endsWith("_n"))){const base=k.slice(0,-2),d=row[base+"_d"],n=row[k];if(!pairExempt151.has(base)&&n>d)errors.push(base+": numerador superior al denominador");if(d===0&&n>0)errors.push(base+": numerador sin muestra");}
 if(row.opened!==row.incidents+row.requests)warnings.push("Entradas distintas de incidencias + peticiones.");
 if(row.opened!==row.web+row.email+row.phone+row.onsite)warnings.push("Entradas distintas de la suma por canales.");
 if(fields151.some(k=>k.endsWith("_d")&&row[k]===0))warnings.push("Hay muestras de tamaño cero; sus resultados pueden no ser evaluables.");
 return {errors,warnings};
}
function Measurements151({data,onSave}:{data:DataRow[];onSave:(row:DataRow,reason:string)=>string}){
 const [y,setY]=useState(2027),[m,setM]=useState(4);
 const [draft,setDraft]=useState<Record<string,string>|null>(null);
 const [reason,setReason]=useState(""),[query,setQuery]=useState(""),[review,setReview]=useState(false),[message,setMessage]=useState("");
 const current=data.find(r=>r.year===y&&r.month===m);
 const changePeriod=(year:number,month:number)=>{if(draft&&!window.confirm("Descartar los cambios sin guardar?"))return;setY(year);setM(month);setDraft(null);setReview(false);setReason("");setMessage("");};
 const row:DataRow={year:y,month:m,...Object.fromEntries(fields151.map(k=>[k,draft&&draft[k]?.trim()!==""&&draft[k]!=null?Number(draft[k]):NaN]))};
 const validation=validate151(row);
 const changed=fields151.filter(k=>!current||current[k]!==row[k]);
 const start=()=>{setDraft(Object.fromEntries(fields151.map(k=>[k,current&&Number.isFinite(current[k])?String(current[k]):""])));setReview(false);setReason("");setMessage("");};
 const logs=loadLog151();
 const labels=Object.fromEntries([...ans,...ola].map(i=>[i.id,i.label]));
 const label=(k:string)=>{const b=k.replace(/_[nd]$/,"");return (labels[b]||b)+(k.endsWith("_n")?" · Numerador":k.endsWith("_d")?" · Denominador":"");};
 return <section className="panel measurements151"><header className="panel-header"><span>CAM-151 · FUENTE DE MEDICIONES</span><h2>Registro mensual y control de cambios</h2></header><div className="ans148-body">
 <div className="ans148-filters"><label>Ejercicio <select value={y} onChange={e=>changePeriod(Number(e.target.value),m)}><option>2027</option><option>2028</option></select></label><label>Mes <select value={m} onChange={e=>changePeriod(y,Number(e.target.value))}>{MONTHS.map((v,i)=><option key={i} value={i+1}>{v}</option>)}</select></label><span>{current?"Periodo registrado":"Periodo sin datos"}</span><button type="button" onClick={start} disabled={!!draft}>{current?"Editar mediciones":"Registrar periodo"}</button></div>
 {draft&&<><label>Buscar campo <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Código o denominación"/></label><div className="measure-fields151">{fields151.filter(k=>(k+" "+label(k)).toLowerCase().includes(query.toLowerCase())).map(k=><label key={k}>{label(k)} <small>{k}</small><input type="number" min="0" step="any" value={draft[k]??""} onChange={e=>{setDraft(p=>({...p,[k]:e.target.value}));setReview(false)}}/></label>)}</div><label>Motivo del cambio <input value={reason} maxLength={240} onChange={e=>{setReason(e.target.value);setReview(false)}}/></label><div className="ans148-filters"><button type="button" onClick={()=>setReview(true)}>Validar y revisar</button><button type="button" onClick={()=>{setDraft(null);setReview(false)}}>Cancelar edición</button></div>
 {review&&<><p>{changed.length} campos modificados · {validation.errors.length} errores · {validation.warnings.length} avisos</p>{validation.errors.map(x=><p key={x} className="measure-error151">{x}</p>)}{validation.warnings.map(x=><p key={x} className="panel-note">{x}</p>)}<div className="table-wrap measure-review151"><table><thead><tr><th>Campo</th><th>Anterior</th><th>Nuevo</th></tr></thead><tbody>{changed.map(k=><tr key={k}><th>{k}</th><td>{current?.[k]??"N/E"}</td><td>{Number.isFinite(row[k])?row[k]:"N/E"}</td></tr>)}</tbody></table></div><button type="button" disabled={!!validation.errors.length||!changed.length||!reason.trim()} onClick={()=>{const result=onSave(row,reason.trim());setMessage(result);if(result.startsWith("Guardado")){setDraft(null);setReview(false);setReason("")}}}>Confirmar y guardar</button></>}</>}
 <p role="status">{message}</p><details><summary>Historial local de cambios ({logs.length})</summary>{logs.slice().reverse().map((entry,i)=><details key={entry.at+i}><summary>{entry.period} · {entry.at} · {entry.reason} · {entry.changes.length} campos</summary><div className="table-wrap"><table><thead><tr><th>Campo</th><th>Anterior</th><th>Nuevo</th></tr></thead><tbody>{entry.changes.map((c,j)=><tr key={j}><td>{c.field}</td><td>{c.before??"N/E"}</td><td>{c.after}</td></tr>)}</tbody></table></div></details>)}</details><p className="panel-note">Datos simulados. Registro local, no auditable de forma centralizada. Los campos vacíos no se convierten en cero. Los avisos no bloqueantes requieren revisión. No modifica fórmulas ni objetivos.</p></div></section>;
}
const importHeaders154=["year","month",...fields151];
type ImportFile154={name:string;headers:string[];records:string[][]};
function parseTable154(raw:string):ImportFile154["records"]{
 const source=raw.replace(/^\uFEFF/,"");const first=source.split(/\r?\n/,1)[0];const sep=first.includes(";")?";":",";
 const rows:string[][]=[];let row:string[]=[],field="",quoted=false,closed=false;
 for(let i=0;i<source.length;i++){const c=source[i];if(quoted){if(c==='"'){if(source[i+1]==='"'){field+='"';i++;}else{quoted=false;closed=true;}}else field+=c;continue;}
 if(closed&&c!==sep&&c!=="\n"&&c!=="\r")throw Error("Contenido tras cierre de comillas.");
 if(c==='"'){if(field.length||closed)throw Error("Comillas CSV no válidas.");quoted=true;}
 else if(c===sep){row.push(field);field="";closed=false;}
 else if(c==="\n"||c==="\r"){if(c==="\r"&&source[i+1]==="\n")i++;row.push(field);if(row.some(v=>v.trim()!==""))rows.push(row);row=[];field="";closed=false;}
 else field+=c;}
 if(quoted)throw Error("Comillas sin cerrar.");
 row.push(field);if(row.some(v=>v.trim()!==""))rows.push(row);
 return rows;
}
function Import154({file,data,onApply,onClose}:{file:ImportFile154;data:DataRow[];onApply:(rows:DataRow[],reason:string)=>string;onClose:()=>void}){
 const [mapping,setMapping]=useState<Record<string,string>>(()=>Object.fromEntries(importHeaders154.map(k=>[k,file.headers.find(h=>h.toLowerCase()===k.toLowerCase())??""])));
 const [selection,setSelection]=useState<number[]>([]);
 const [reason,setReason]=useState(""),[ack,setAck]=useState(false),[message,setMessage]=useState("");
 const missing=importHeaders154.filter(k=>!mapping[k]);
 const mapped=importHeaders154.map(k=>mapping[k]).filter(Boolean);
 const reused=new Set(mapped).size!==mapped.length;
 const parseNumber=(v:string|undefined)=>v==null||!v.trim()?NaN:Number(v.trim().replace(",","."));
 const candidates=file.records.map((cells,index)=>{
 const row:DataRow=Object.fromEntries(importHeaders154.map(k=>[k,parseNumber(cells[file.headers.indexOf(mapping[k])])]));
 const check=validate151(row);
 if(![2027,2028].includes(row.year)||!Number.isInteger(row.month)||row.month<1||row.month>12)check.errors.push("Ejercicio o mes no válido.");
 if(cells.length!==file.headers.length)check.errors.push("Número de columnas incorrecto.");
 const key=row.year+"-"+String(row.month).padStart(2,"0");
 const old=data.find(r=>r.year===row.year&&r.month===row.month);
 const changed=fields151.filter(k=>!old||old[k]!==row[k]).length;
 return {index,row,key,old,changed,...check};});
 const counts=new Map<string,number>();candidates.forEach(x=>counts.set(x.key,(counts.get(x.key)??0)+1));
 candidates.forEach(x=>{if((counts.get(x.key)??0)>1)x.errors.push("Periodo duplicado en el fichero.");});
 const valid=candidates.filter(x=>!missing.length&&!reused&&!x.errors.length&&x.changed>0);
 const selected=valid.filter(x=>selection.includes(x.index));
 const hasWarnings=selected.some(x=>x.warnings.length>0);
 const changeMap=(key:string,value:string)=>{setMapping(p=>({...p,[key]:value}));setSelection([]);setAck(false);setMessage("");};
 return <section className="panel import154"><header className="panel-header"><span>CAM-154 · INTERCAMBIO DE MEDICIONES</span><h2>Asistente de importación CSV</h2></header><div className="ans148-body">
 <p><b>{file.name}</b> · {file.records.length} registros · {file.headers.length} columnas</p>
 <p className="panel-note">Formato de mediciones mensuales agregadas, no exportación bruta de tickets de GLPI. Todos los campos de destino son obligatorios; los vacíos no equivalen a cero.</p>
 <details open={missing.length>0||reused}><summary>Correspondencia de campos ({importHeaders154.length-missing.length}/{importHeaders154.length})</summary><div className="map154">{importHeaders154.map(k=><label key={k}>{k}<select value={mapping[k]??""} onChange={e=>changeMap(k,e.target.value)}><option value="">Sin asignar</option>{file.headers.map(h=><option key={h} value={h}>{h}</option>)}</select></label>)}</div></details>
 {missing.length>0&&<p className="measure-error151">Faltan {missing.length} correspondencias.</p>}{reused&&<p className="measure-error151">Una columna de origen no puede asignarse a varios campos.</p>}
 <div className="ans148-filters"><button type="button" onClick={()=>{setSelection(valid.filter(x=>!x.old).map(x=>x.index));setAck(false)}}>Seleccionar nuevos</button><button type="button" onClick={()=>{setSelection(valid.map(x=>x.index));setAck(false)}}>Seleccionar todos los válidos</button><button type="button" onClick={()=>{setSelection([]);setAck(false)}}>Deseleccionar</button><button type="button" onClick={onClose} className="ui-action182 ui-neutral182">Cerrar asistente</button></div>
 <div className="table-wrap"><table><thead><tr><th>Seleccionar</th><th>Periodo</th><th>Operación</th><th>Cambios</th><th>Validación</th></tr></thead><tbody>{candidates.map(x=><tr key={x.index}><td><input type="checkbox" aria-label={"Seleccionar fila "+(x.index+2)} checked={selected.some(v=>v.index===x.index)} disabled={!valid.some(v=>v.index===x.index)} onChange={e=>{setSelection(p=>e.target.checked?[...p,x.index]:p.filter(i=>i!==x.index));setAck(false)}}/></td><th>{x.key}</th><td>{x.old?x.changed?"Actualizar":"Sin cambios":"Añadir"}</td><td>{x.changed}</td><td>{x.errors.length?<details><summary>{x.errors.length} errores</summary>{x.errors.map((e,j)=><p key={j}>{e}</p>)}</details>:x.warnings.length?<details><summary>{x.warnings.length} avisos</summary>{x.warnings.map(e=><p key={e}>{e}</p>)}</details>:"Válido"}</td></tr>)}</tbody></table></div>
 <details><summary>Vista previa de modificaciones seleccionadas ({selected.length} periodos)</summary><div className="table-wrap measure-review151"><table><thead><tr><th>Periodo</th><th>Campo</th><th>Anterior</th><th>Nuevo</th></tr></thead><tbody>{selected.flatMap(x=>fields151.filter(k=>!x.old||x.old[k]!==x.row[k]).map(k=><tr key={x.index+"-"+k}><td>{x.key}</td><td>{k}</td><td>{x.old?.[k]??"N/E"}</td><td>{x.row[k]}</td></tr>))}</tbody></table></div></details>
 <label>Motivo / procedencia <input value={reason} maxLength={240} onChange={e=>setReason(e.target.value)}/></label>
 <label><input type="checkbox" checked={ack} onChange={e=>setAck(e.target.checked)}/> Confirmo la revisión de los periodos seleccionados, las actualizaciones y los avisos.</label>
 <p>{selected.length} periodos seleccionados · {selected.filter(x=>!!x.old).length} actualizaciones · {selected.filter(x=>!x.old).length} nuevos{hasWarnings?" · con avisos":""}</p>
 <button type="button" disabled={!selected.length||!ack||!reason.trim()} onClick={()=>{const result=onApply(selected.map(x=>x.row),"Importación CSV: "+file.name+" · "+reason.trim());setMessage(result);if(result.startsWith("Guardado")){setSelection([]);setAck(false)}}}>Confirmar importación</button><p role="status">{message}</p>
 <details><summary>Historial local de importaciones</summary>{loadLog151().filter(x=>x.reason.startsWith("Importación CSV:")).slice().reverse().map((x,i)=><p key={i}>{x.at} · {x.period} · {x.reason} · {x.changes.length} campos</p>)}</details>
 <p className="panel-note">No elimina otros periodos. No existe conexión a la API de GLPI. El historial es local y no constituye una auditoría centralizada.</p></div></section>;
}
function Exchange157({rows,year,month,frequency}:{rows:DataRow[];year:number;month:number;frequency:Frequency}){
 const [common,setCommon]=useState("CESUS-2026-001");
 const [target,setTarget]=useState("CESUS");
 const [notice,setNotice]=useState("");
 const period=year+"-"+String(month).padStart(2,"0");
 const download=()=>{
   if(!isDefault156||frequency!==1||rows.length!==1||! /^[A-Z0-9][A-Z0-9-]{2,39}$/.test(common)||target!=="CESUS"){setNotice("Selecciona Service Desk, un mes con mediciones y una correspondencia CESUS válida.");return;}
   const payload={type:"etp-cmis-input",schema:1,environment:"beta",projectId:common,targetScspId:target,period,generated:new Date().toISOString(),catalog:"CESUS",project:{id:target,mode:"cesus"},serviceId:activeService156.id,rows:CMIS_CATALOG.map(i=>{const m=catalogResult(rows,i);return {id:i.id,title:i.name,family:i.family,unit:i.unit,result:m.numeric,display:m.result,status:m.status,evidence:"CMIS-BETA · medición académica simulada · "+period};}),notice:"Resultados consolidados para revisión, sin validación contractual ni penalización automática."};
   const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}));
   const link=document.createElement("a");link.href=url;link.download="CMIS-BETA_"+common+"_"+period+".json";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setNotice("Resumen exportado. Revisa la correspondencia en ETP antes de utilizarlo en SCSP.");
 };
 return <details className="panel no-print" open><summary>Exportación mensual consolidada · CAM-157</summary><div className="ans148-body"><p>Exportación mensual consolidada de los 57 indicadores del catálogo CESUS. No modifica registros de SCSP.</p><div className="ans148-filters"><label>ID común ETP <input value={common} onChange={e=>setCommon(e.target.value.toUpperCase())}/></label><label>Proyecto SCSP <input value={target} onChange={e=>setTarget(e.target.value)}/></label><button type="button" onClick={download} disabled={!isDefault156||frequency!==1||rows.length!==1} className="ui-action182 ui-secondary182">Exportar resumen JSON</button></div><p role="status">{notice}</p><p><a href="../ETP-BETA/">Comprobar correspondencias en ETP-BETA</a> · <a href="../SCSP-BETA/">Consultar SCSP-BETA</a></p></div></details>;
}
function App() {
  const [measurementLoad198] = useState(loadLocalMeasurements);
  const [data, setData] = useState<DataRow[]>(() => measurementLoad198.rows);
  const expected198 = useRef<string | null>(measurementLoad198.raw);
  const [measurementBlock198, setMeasurementBlock198] = useState(
    measurementLoad198.status === "invalid" ? "Mediciones inválidas. Se conserva el original; no se permiten modificaciones ni importaciones." :
    measurementLoad198.status === "unavailable" ? "Almacenamiento inaccesible. No se permiten modificaciones ni importaciones." : (()=>{try{return readRecoveryState(window.localStorage,MEASUREMENT_STORAGE_KEY,measurementLogKey151);}catch{return "Almacenamiento inaccesible.";}})()
  );
  const commitMeasurements198 = (next: DataRow[], entries: Log151[]) => {
    if (measurementBlock198) return "No guardado: " + measurementBlock198;
    try {
      const result = persistMeasurements(window.localStorage, MEASUREMENT_STORAGE_KEY, measurementLogKey151,
        expected198.current, next, entries, INITIAL_CSV.split("\n")[0].split(";"));
      if (!result.ok) {
        if (result.blocked) setMeasurementBlock198(result.message);
        return result.message;
      }
      expected198.current = result.raw;
      setData(next);
      return null;
    } catch {
      const message = "No guardado: almacenamiento inaccesible.";
      setMeasurementBlock198(message);
      return message;
    }
  };
  const [recoveryNotice198,setRecoveryNotice198]=useState("");
  const [recovery198,setRecovery198]=useState<{rows:DataRow[];log:unknown[];expected:string|null;expectedLog:string|null}|null>(null);
  const headers198=INITIAL_CSV.split("\n")[0].split(";");
  const downloadRecovery198=(previous:boolean,quarantine=false)=>{
    try{
      const storage=window.localStorage;
      const content=previous?storage.getItem(MEASUREMENT_STORAGE_KEY+(quarantine?":quarantine-v1":":backup-v1")):JSON.stringify({format:"CMIS-measurements-backup",version:1,key:MEASUREMENT_STORAGE_KEY,logKey:measurementLogKey151,raw:storage.getItem(MEASUREMENT_STORAGE_KEY),logRaw:storage.getItem(measurementLogKey151),createdAt:new Date().toISOString()});
      if(content===null){setRecoveryNotice198("No existe copia preventiva.");return;}
      const url=URL.createObjectURL(new Blob([content],{type:"application/json"}));
      const link=document.createElement("a");link.href=url;link.download="CMIS-BETA-"+activeService156.id+(quarantine?"-cuarentena":previous?"-anterior":"-original")+"-"+new Date().toISOString().slice(0,10)+".json";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
      setRecoveryNotice198("Descarga solicitada. Guarda el fichero localmente; no lo publiques.");
    }catch{setRecoveryNotice198("No se pudo leer o descargar el almacenamiento.");}
  };
  const prepareRecovery198=async(event:ChangeEvent<HTMLInputElement>)=>{
    const file=event.target.files?.[0];event.target.value="";setRecovery198(null);
    if(!file)return;
    try{
      if(file.size>recoveryLimit)throw Error("La copia supera 12 MiB.");
      const parsed=readRecoveryFile(await file.text(),MEASUREMENT_STORAGE_KEY,measurementLogKey151,headers198);
      const storage=window.localStorage;
      setRecovery198({...parsed,expected:storage.getItem(MEASUREMENT_STORAGE_KEY),expectedLog:storage.getItem(measurementLogKey151)});
      setRecoveryNotice198("Copia validada. Revisa el número de periodos antes de confirmar.");
    }catch(e){setRecoveryNotice198(e instanceof Error?e.message:"No se pudo preparar la recuperación.");}
  };
  const confirmRecovery198=()=>{
    if(!recovery198||!window.confirm("Se sustituirán las mediciones y su histórico del servicio activo. Se conservará una copia preventiva local. ¿Continuar?"))return;
    try{
      const result=restoreMeasurements(window.localStorage,MEASUREMENT_STORAGE_KEY,measurementLogKey151,recovery198.expected,recovery198.expectedLog,recovery198.rows,recovery198.log,headers198);
      setRecovery198(null);
      if(result.ok){location.reload();return;}
      setRecoveryNotice198(result.message);setMeasurementBlock198(result.message);
    }catch{setRecovery198(null);setRecoveryNotice198("No se pudo restaurar.");setMeasurementBlock198("Restauración no confirmada.");}
  };
  const [importFile154,setImportFile154]=useState<ImportFile154|null>(null);
  const applyImport154=(incoming:DataRow[],reason:string)=>{
    if(measurementBlock198) return "No guardado: " + measurementBlock198;
    const seen=new Set<string>();if(!incoming.length||!reason.trim())return "No guardado: selección vacía.";
    for(const row of incoming){const key=row.year+"-"+row.month;if(seen.has(key)||![2027,2028].includes(row.year)||!Number.isInteger(row.month)||row.month<1||row.month>12||validate151(row).errors.length)return "No guardado: validación incorrecta.";seen.add(key);}
    const next=[...data.filter(r=>!seen.has(r.year+"-"+r.month)),...incoming].sort((a,b)=>a.year-b.year||a.month-b.month);
    const entries:Log151[]=incoming.map(row=>{const old=data.find(r=>r.year===row.year&&r.month===row.month);return {at:new Date().toISOString(),period:row.year+"-"+String(row.month).padStart(2,"0"),reason,changes:fields151.filter(k=>!old||old[k]!==row[k]).map(k=>({field:k,before:old?.[k]??null,after:row[k]}))}}).filter(x=>x.changes.length>0);
    if(!entries.length)return "Sin cambios.";
    const failure = commitMeasurements198(next, entries);
    return failure ?? ("Guardado correctamente: "+entries.length+" periodos.");
  };
  const template154=()=>{const url=URL.createObjectURL(new Blob(["\uFEFF"+importHeaders154.join(";")+"\n"],{type:"text/csv;charset=utf-8"}));const link=document.createElement("a");link.href=url;link.download="cmis_plantilla_mediciones.csv";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
  const [showMeasurements151,setShowMeasurements151]=useState(false);
  const saveMeasurement151=(row:DataRow,reason:string)=>{
    if(measurementBlock198) return "No guardado: " + measurementBlock198;
    const v=validate151(row);if(v.errors.length||!reason.trim())return "No guardado: validación incorrecta.";
    const old=data.find(r=>r.year===row.year&&r.month===row.month);
    const changes=fields151.filter(k=>!old||old[k]!==row[k]).map(k=>({field:k,before:old?.[k]??null,after:row[k]}));
    if(!changes.length)return "Sin cambios.";
    const next=[...data.filter(r=>r.year!==row.year||r.month!==row.month),row].sort((a,b)=>a.year-b.year||a.month-b.month);
    const entry:Log151={at:new Date().toISOString(),period:row.year+"-"+String(row.month).padStart(2,"0"),reason,changes};
    return commitMeasurements198(next, [entry]) ?? "Guardado correctamente.";
  };
  const [year, setYear] = useState(2027);
  const [frequency, setFrequency] = useState<Frequency>(1);
  const [periodIndex, setPeriodIndex] = useState(3);
  const [ui146,setUi146]=useState<Ui146>(load146);
  const [view,setView]=useState<View>(()=>ui146.remember?ui146.last:"resumen");
  const [sidebarCollapsed,setSidebarCollapsed]=useState(ui146.collapsed);
  const [home74,setHome74]=useState(true);
  const go74=(v:View)=>{setHome74(false);setView(v);window.scrollTo(0,0);};
  const [focus146,setFocus146]=useState(false);
  const [notice146,setNotice146]=useState("");
  useEffect(()=>{try{localStorage.setItem(uiKey146,JSON.stringify(ui146));setNotice146("")}catch{setNotice146("No se pudieron guardar las preferencias.")}},[ui146]);
  useEffect(()=>{if(ui146.remember&&ui146.last!==view)setUi146(p=>({...p,last:view}))},[view,ui146.remember,ui146.last]);
  const toggle146=(v:View)=>setUi146(p=>({...p,favorites:p.favorites.includes(v)?p.favorites.filter(x=>x!==v):[...p.favorites,v]}));
  const move146=(v:View,delta:number)=>setUi146(p=>{const f=[...p.favorites],i=f.indexOf(v),j=i+delta;if(i<0||j<0||j>=f.length)return p;[f[i],f[j]]=[f[j],f[i]];return {...p,favorites:f}});

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [detailFamily, setDetailFamily] = useState<"ANS" | "OLA" | "KPI">("ANS");
  const [notice, setNotice] = useState("");
  const [showEcosystem, setShowEcosystem] = useState(false);
  const [actions, setActions] = useState<Record<string, Partial<ActionItem>>>({});
  const [breaches, setBreaches] = useState<BreachRecord[]>(loadLocalBreaches);
  const [contractActions, setContractActions] = useState<CorrectiveAction[]>(loadLocalActions);
  const fileRef = useRef<HTMLInputElement>(null);
  const ecosystemButtonRef = useRef<HTMLButtonElement>(null);
  const closeEcosystem = () => {
    setShowEcosystem(false);
    window.setTimeout(() => ecosystemButtonRef.current?.focus(), 0);
  };

  useEffect(() => {
    window.localStorage.setItem(BREACH_STORAGE_KEY, JSON.stringify(breaches));
  }, [breaches]);
  useEffect(() => {
    window.localStorage.setItem(ACTION_STORAGE_KEY, JSON.stringify(contractActions));
  }, [contractActions]);

  useEffect(() => {
    if (!showEcosystem) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeEcosystem();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [showEcosystem]);

  const periods = useMemo(
    () =>
      Array.from({ length: 12 / frequency }, (_, index) => {
        const start = index * frequency + 1;
        const end = start + frequency - 1;
        const label =
          frequency === 1
            ? MONTHS[start - 1]
            : frequency === 3
              ? `${index + 1}.º trimestre`
              : frequency === 6
                ? `${index + 1}.º semestre`
                : "Ejercicio completo";
        return { start, end, label };
      }),
    [frequency],
  );
  const period = periods[Math.min(periodIndex, periods.length - 1)] ?? periods[0];
  const rows = data
    .filter((row) => row.year === year && row.month >= period.start && row.month <= period.end)
    .sort((a, b) => a.month - b.month);
  const previousStart =
    period.start - frequency < 1 ? period.start - frequency + 12 : period.start - frequency;
  const previousYear = period.start - frequency < 1 ? year - 1 : year;
  const previous = data.filter(
    (row) =>
      row.year === previousYear &&
      row.month >= previousStart &&
      row.month < previousStart + frequency,
  );
  const periodTitle = `${period.label} ${year}`;
  const previousLabel =
    frequency === 1
      ? `${MONTHS[previousStart - 1]} ${previousYear}`
      : `${frequency === 3 ? `${Math.ceil(previousStart / 3)}.º trimestre` : frequency === 6 ? `${Math.ceil(previousStart / 6)}.º semestre` : "Ejercicio"} ${previousYear}`;

  const evaluable = ans.filter((indicator) => state(value(rows, indicator), indicator) !== "na");
  const compliant = evaluable.filter((indicator) =>
    ["good", "risk"].includes(state(value(rows, indicator), indicator)),
  );
  const olaNumerator = ola.reduce((total, indicator) => total + pair(rows, indicator.id)[0], 0);
  const olaDenominator = ola.reduce((total, indicator) => total + pair(rows, indicator.id)[1], 0);
  const satisfaction = ratio(rows, "sat");
  const last = rows.at(-1);
  const first = rows[0];
  const opened = sum(rows, "opened");
  const closed = sum(rows, "closed");
  const openingBacklog = first ? first.backlog - first.opened + first.closed : 0;

  const generatedActions: ActionItem[] = useMemo(() => {
    const failed = ans.filter((indicator) => state(value(rows, indicator), indicator) === "bad");
    const unique = new Set<string>();
    const dueMonth = period.end === 12 ? 1 : period.end + 1;
    const dueYear = period.end === 12 ? year + 1 : year;
    const dueDate = (day: number) =>
      `${dueYear}-${String(dueMonth).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return failed.flatMap((indicator) => {
      const id =
        indicator.priority === 3 && indicator.type === "resolución" ? "p3res" : indicator.id;
      if (unique.has(id)) return [];
      unique.add(id);
      const base: ActionItem =
        id === "tel"
          ? {
              id,
              deviation: "Atención telefónica",
              action: "Ajustar cobertura en horas de mayor demanda.",
              owner: "CGP",
              due: dueDate(10),
              status: "Abierta",
            }
          : id === "reg"
            ? {
                id,
                deviation: "Registro no web",
                action: "Revisar el circuito de entrada y registro.",
                owner: "CGP",
                due: dueDate(12),
                status: "Abierta",
              }
            : id === "p3res"
              ? {
                  id,
                  deviation: "Resolución P3",
                  action: "Analizar causas y priorizar solicitudes pendientes.",
                  owner: "CGP / GIS",
                  due: dueDate(15),
                  status: "Abierta",
                }
              : {
                  id,
                  deviation: indicator.label,
                  action: "Analizar la causa raíz y definir medidas.",
                  owner: "CGP",
                  due: dueDate(20),
                  status: "Abierta",
                };
      return [{ ...base, ...actions[`${periodTitle}-${id}`] }];
    });
  }, [rows, actions, periodTitle, year, period.end]);

  const changeFrequency = (next: Frequency) => {
    const referenceMonth = period.end;
    setFrequency(next);
    setPeriodIndex(Math.floor((referenceMonth - 1) / next));
  };
  const exportCsv = () => {
    if(measurementBlock198)return;
    const headers = INITIAL_CSV.split("\n")[0].split(";");
    const content = [
      headers.join(";"),
      ...rows.map((row) => headers.map((key) => row[key] ?? "").join(";")),
    ].join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([`\uFEFF${content}`], { type: "text/csv;charset=utf-8" }),
    );
    link.download = `cmis_mediciones_${periodTitle.toLowerCase().replaceAll(" ", "_")}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  };
  const importCsv = async (event: ChangeEvent<HTMLInputElement>) => {
    if(measurementBlock198){event.target.value="";return;}
    try {
      const file = event.target.files?.[0];
      if (!file) return;
      if(file.size>2*1024*1024)throw Error("El fichero supera el límite de 2 MB.");
      const parsed=parseTable154(await file.text());const headers=(parsed.shift()??[]).map(h=>h.trim());
      if(!headers.length||headers.some(h=>!h)||new Set(headers.map(h=>h.toLowerCase())).size!==headers.length)throw Error("Cabecera vacía o columnas duplicadas.");
      if(!parsed.length||parsed.length>100)throw Error("El fichero debe contener entre 1 y 100 filas.");
      setImportFile154({name:file.name,headers,records:parsed});setShowMeasurements151(false);setNotice("Fichero preparado para revisión. No se han modificado los datos.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "No se ha podido importar el fichero.");
    } finally {
      event.target.value = "";
    }
  };
  const updateAction = (id: string, field: keyof ActionItem, value: string) => {
    setActions((current) => ({
      ...current,
      [`${periodTitle}-${id}`]: { ...current[`${periodTitle}-${id}`], [field]: value },
    }));
  };

  return (
    <div className={`app-shell cmis-shell145 density146-${ui146.density} ${ui146.tables?"tables146":""} ${!ui146.icons?"noicons146":""} ${focus146?"focus146":""} ${home74?"home74":""} ${sidebarCollapsed ? "cmis-collapsed145" : ""} ${mobileMenuOpen ? "cmis-mobile-open145" : ""}`}>
      <header className="topbar ui-head180">
        <div className="brand ui-brand180">
          <button type="button" className="cmis-menu145 no-print" aria-label="Mostrar u ocultar navegación" aria-controls="cmis-sidebar145" aria-expanded={typeof window !== "undefined" && window.innerWidth <= 760 ? mobileMenuOpen : !sidebarCollapsed} onClick={() => { if (window.matchMedia("(max-width: 760px)").matches) setMobileMenuOpen(v => !v); else setSidebarCollapsed(v => !v); }}><span aria-hidden="true">☰</span></button>
          <img className="brand-mark ui-logo180" src="./cmis-logo.svg" alt="" width={44} height={44}/>
          <div>
            <p className="ui-sign180">TFG · UOC · Gobierno y control del servicio</p>
            <h1 className="ui-title180">CMIS <span>· Cuadro de Mando Integral del Servicio</span></h1>
          </div>
        </div>
        <div className="env74"><div className="env74-seg" role="group" aria-label="Versión de la aplicación"><span className="ui-env194 cmis-env195" data-env194="beta" aria-current="true">Preproducción · 1.4-dev.1</span><a className="env74-alt" href="../CMIS/" title="Abrir la versión de producción en esta pestaña">Producción · 1.4</a></div><small className="env74-tip">Pulsa Ctrl+F5 para ver las últimas actualizaciones</small></div>
        <div className="topbar-tools">
          <div className="top-meta">
            <span>{activeService156.name} · 2027–2028</span>
            <strong>{periodTitle.toUpperCase()}</strong>
          </div>
          <button
            ref={ecosystemButtonRef}
            className="ecosystem-open"
            onClick={() => setShowEcosystem(true)}
          >
            <Icon name="ecosystem" size={17} />
            <span>
              Ecosistema
              <small>4 aplicaciones</small>
            </span>
          </button>
        </div>
      </header>
      <div className="src74" role="note"><span className="src74-ico" aria-hidden="true">i</span><span><strong>Datos exportados simulados de GLPI</strong> · finalidad académica · no hay datos reales</span></div>

      {measurementBlock198 && <section className="panel no-print" role="alert" style={{padding:"1rem",border:"2px solid #b45309"}}>
        <strong>Protección de mediciones · escritura bloqueada</strong>
        <p>{measurementBlock198}</p>
        <p>No borres el almacenamiento. Descarga el original y revisa una copia válida antes de recuperar. Si falló una escritura, comprueba el estado antes de continuar.</p>
        <button type="button" className="ui-action182 ui-secondary182" onClick={()=>location.reload()}>Volver a comprobar</button>
      </section>}
      <div className="cmis-layout145 ui-layout181">
      <aside className="cmis-sidebar145 ui-side181 no-print" id="cmis-sidebar145">
        <nav className="view-nav" aria-label="Módulos del CMIS">
          <div className="cmis-side-footer145"><details className="eco-nav178"><summary title="Ecosistema ETP · Preproducción"><img className="eco-logo178" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFkAAABaCAMAAADkQQozAAAASFBMVEX3+fkFXmAAAABfmpoAZ2kCaGwBXF610dGMtrcwhIULfYEA//8BXp8AqqpBfH0AODwAAP8DeYEA/wCgv8CfwL8CZ2oCWFoCc3euPKMSAAAAGHRSTlP9+wD9G1Sq/f39/gESA/39AUEB/f38/PzlWP6CAAAElklEQVR42sWZiZLjKAyGUQDbSc+5u5Lf/00HxGHAwsGxt0ZV0+kO4UP5dcAY9ajMfPHPzexva8y38o3iV5v/2OZmU+Uf3/y4nWDN9lqHDCbr4aZDdms67Ppytn5g4OFGIrs3LXwGTebYZk/+/jDTNS77vaFVltiuV7no3W59duDLXGfuZTK/SrK5AsYMZvYUBVFB4yseB1+xRSv22FyVobQ1hFFxxcHHKuCejGi+DJO/P6bXTe5Gp1kP9ZEW6JgdLJvXw5PPuZwj1Uez0+qMy1iRD3xGR3XkaSRdUyngkHmn1bjLjQyHToPX2Q4GvcsDWQ4li6FnNc/un/Iv3pYXRjmey9yYFtywIhmfSjAdUk1LY6sgtJJkVqqD7oD3aJncm638DNVbdRdCZWWXdfnGa+XFnhgW1fU+MsdVmxDuyazy3HyOluCYJ+s2GU6Rl7YmGImgpW8+vyXHtO2Snx2f35FzQZwmH6tRlNqBGiiq0SVjU86nyfMRGXfkJj0/Izd2H3n938gjPtMt5NffIJ+rQTxBplM1iKLOIJCfFNSgZuyUzzMR5E0OAHj2E7bqhmRE3Rrcb2L+k7OuzDdRBeH7qHqIW/ZMI2RY5H1jTqtKe8oQubclQQqCsCiMqYHr3AMjSehFOnCIZDefxeUfS1AzD6HOY/EVaJzsAOSizhZeq6HKgORDUp/sJwEmfj2E+f1m7D15bTJLQ3LMpXA7hifUWKScg1A580jO8UlGAM+9IxISiEMLDZGpc/ry02kerBToVndTwuGERcHl+ai6wUeiQ+YShCa1uCMRf53FJ03MHf/Kq2ER4S4ZBOFCyw9k982Jm2BgIK/q3oLKBsg8n0oyeDddHlLookyuqG4OCWSoybCRn5m8hKhRqCT/BxVcbuinyFmNlD0auboXTsm4EaQN4S0ZJDLAlm3Ob68HVlyZTO/JQYDkN+cHhkTJW9gQmefVZCgLxkc0NUXIGfmGHNenJjcAdNP5C3i0Q3L6arAj7xpA1OSIDBt52/cJoM5noTFlv2VycDGQoThS7MgkdqWTZMo+Pwuy1POqTnNEpuwxQVWDKVdq+w/ekKPOUKkcTjfZZ/e5H7sQNhtvJENJxlhcxRYaIuZ816nDVoelpem5GxnS/sm/9PYNp2PK46UO4VKnRUuG3H2gtyNBdrUJ4SKRzXaUTU1Q3gg1RzKu2taKbsnwjycDYLUhOK93x4J/81QdjtLxfJc+CDUa/JOTsCVuuetTIUQtNLH9aQu53IKvP7WI9uTHtEmcB0EINgl7rv+vwSLVCfknVLZSgmiru2P+Es4JOZZ16vFzUWh23dDeiI799gn4I3xECCI8/HPRCQt/o7Pv1XAy6BSXfXZYJptCZRiQgaqDdXS/mRKfP0+Ilcpj4HINbKRLz5+5WCjpex4sNI34nJ+VDrl2HZpcDncTBpButCndTXg9AO4Dg8n3Kf4KCG4E1zdi9iaJPdjUt3iW8FZwefM43eD1tN09qvJK86rbYB/7m0efew9j6UKSQHVZWt0dG745JipPBOM6NBe89a00jxhrp7Nmze5SuiE/vprhcTPtxD8nPL2ht3m+qQAAAABJRU5ErkJggg==" alt="" width="20" height="20" /><span className="eco-label178">Ecosistema ETP</span></summary><div className="eco-links178" aria-label="Aplicaciones de preproducción"><a href="../ETP-BETA/" title="Portal del ecosistema · BETA" aria-label="ETP-BETA: Portal del ecosistema"><img className="eco-logo178" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFkAAABaCAMAAADkQQozAAAASFBMVEX3+fkFXmAAAABfmpoAZ2kCaGwBXF610dGMtrcwhIULfYEA//8BXp8AqqpBfH0AODwAAP8DeYEA/wCgv8CfwL8CZ2oCWFoCc3euPKMSAAAAGHRSTlP9+wD9G1Sq/f39/gESA/39AUEB/f38/PzlWP6CAAAElklEQVR42sWZiZLjKAyGUQDbSc+5u5Lf/00HxGHAwsGxt0ZV0+kO4UP5dcAY9ajMfPHPzexva8y38o3iV5v/2OZmU+Uf3/y4nWDN9lqHDCbr4aZDdms67Ppytn5g4OFGIrs3LXwGTebYZk/+/jDTNS77vaFVltiuV7no3W59duDLXGfuZTK/SrK5AsYMZvYUBVFB4yseB1+xRSv22FyVobQ1hFFxxcHHKuCejGi+DJO/P6bXTe5Gp1kP9ZEW6JgdLJvXw5PPuZwj1Uez0+qMy1iRD3xGR3XkaSRdUyngkHmn1bjLjQyHToPX2Q4GvcsDWQ4li6FnNc/un/Iv3pYXRjmey9yYFtywIhmfSjAdUk1LY6sgtJJkVqqD7oD3aJncm638DNVbdRdCZWWXdfnGa+XFnhgW1fU+MsdVmxDuyazy3HyOluCYJ+s2GU6Rl7YmGImgpW8+vyXHtO2Snx2f35FzQZwmH6tRlNqBGiiq0SVjU86nyfMRGXfkJj0/Izd2H3n938gjPtMt5NffIJ+rQTxBplM1iKLOIJCfFNSgZuyUzzMR5E0OAHj2E7bqhmRE3Rrcb2L+k7OuzDdRBeH7qHqIW/ZMI2RY5H1jTqtKe8oQubclQQqCsCiMqYHr3AMjSehFOnCIZDefxeUfS1AzD6HOY/EVaJzsAOSizhZeq6HKgORDUp/sJwEmfj2E+f1m7D15bTJLQ3LMpXA7hifUWKScg1A580jO8UlGAM+9IxISiEMLDZGpc/ry02kerBToVndTwuGERcHl+ai6wUeiQ+YShCa1uCMRf53FJ03MHf/Kq2ER4S4ZBOFCyw9k982Jm2BgIK/q3oLKBsg8n0oyeDddHlLookyuqG4OCWSoybCRn5m8hKhRqCT/BxVcbuinyFmNlD0auboXTsm4EaQN4S0ZJDLAlm3Ob68HVlyZTO/JQYDkN+cHhkTJW9gQmefVZCgLxkc0NUXIGfmGHNenJjcAdNP5C3i0Q3L6arAj7xpA1OSIDBt52/cJoM5noTFlv2VycDGQoThS7MgkdqWTZMo+Pwuy1POqTnNEpuwxQVWDKVdq+w/ekKPOUKkcTjfZZ/e5H7sQNhtvJENJxlhcxRYaIuZ816nDVoelpem5GxnS/sm/9PYNp2PK46UO4VKnRUuG3H2gtyNBdrUJ4SKRzXaUTU1Q3gg1RzKu2taKbsnwjycDYLUhOK93x4J/81QdjtLxfJc+CDUa/JOTsCVuuetTIUQtNLH9aQu53IKvP7WI9uTHtEmcB0EINgl7rv+vwSLVCfknVLZSgmiru2P+Es4JOZZ16vFzUWh23dDeiI799gn4I3xECCI8/HPRCQt/o7Pv1XAy6BSXfXZYJptCZRiQgaqDdXS/mRKfP0+Ilcpj4HINbKRLz5+5WCjpex4sNI34nJ+VDrl2HZpcDncTBpButCndTXg9AO4Dg8n3Kf4KCG4E1zdi9iaJPdjUt3iW8FZwefM43eD1tN09qvJK86rbYB/7m0efew9j6UKSQHVZWt0dG745JipPBOM6NBe89a00jxhrp7Nmze5SuiE/vprhcTPtxD8nPL2ht3m+qQAAAABJRU5ErkJggg==" alt="" width="20" height="20" /><span className="eco-code178">ETP</span><span className="eco-label178">Portal del ecosistema</span><span className="eco-arrow178" aria-hidden="true">↗</span></a><a href="../SCSP-BETA/" title="Control y seguimiento · BETA" aria-label="SCSP-BETA: Control y seguimiento"><img className="eco-logo178" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAMAAABHPGVmAAAAYFBMVEUETaMBMXEAPIYAAAAAXcaaze3S2udrjLWcss9qo9JQcZ8AKmgAEGgAWK8Abe0ASp4AS6EALW0AX8kcRHoAAP8Abm6Hm7oAPIUAO4N7yPIAP78AXsYA//9AfcEAKWb7+/yYZ2AxAAAAIHRSTlP8+/wA+f39/f39/a0QCwdZtmmt/QEC/We7/QRiAf78/RW9rzIAAAaQSURBVHjazZqJeqsoFIABo6BR2zTLTJch7/+WcxY2FRKS5s435y6NiufnrGCqaNZymqaveZ6naQ5y/vn5OaE09+U0T/P6nNgQbusYz81pPE8wB5gLCujEP3QCJ0ajvs5lyAmHTPP3R0Z2ux3+uy8f36hlPhUgYMT0XafpjiBnykJmQOxeJR9zYkyA/DTN6xBkTdOcV5BzM3/sXisfUzMvIOdmAoZ4MWZ2FIaMzQQIELzkfuzCZ8ESztTPZWKPEeQ0TsKruiWIcGThcf5kwWMUfcF59V7DAOnbK0jXF2fhbOW5AIUyWVB9vFUyzNVJWzd+t3tDisDinMSDjOvVVFLEdGZI8155B6nvyGPXStvJFIHZWzdekSEQjn8eMEWIqTkJAFUY0qN0PhiGgo9SZcqXONUYEmPRLmPT3Ye8N7P4at7uDmwjBN0luocSAGJS460Ucm1NelQBeYPAz+IxyFKMqoIUQmK66PabEO3HlYx6L0H6axrbm5B+Ga885O12aT8CyVMKkH6h5wHI9QEIh8NAsWn460o9L70SvUYxxcaZh2j2kqpILw62UgpGdwVT8hCa1KDEY8J+07WQtqpf5JtP/19A9P8foiohmXG1ECX0ayFqC1GiZu/wLEQpz6ASUImI5PjxmDBExVgwA2pbaGPajPQ3LbkDUQPqZgYsHHiYFx2m8gTEUHn5xenPQOJqzgugAnflRMfAPQFRviErnwd5+RXEUUxNs3weQpQqhoMM6tkUVnHVCEXxIkuCblcsall6L4GwPsWWKCU2kU7uUM+6K1WpYBtGcyykFo+5CVEldylvBDVm+CRlzld+UC2EvBNjoiRHBM+0Eu3JSYsBuwtRkYGavbtQezdY5RYYJYfyhrgCwuH1AQgQib1LSMcQUpRbVwbi5x4haZQjRPtnxI5TeLhofbnopRgtF4F3ueam7RetLIRv1H4/zCksrcyJWkFU4puCJTJAlLKXlFEqxCwk3ICQv/IQd2QNMmSx/0bhiA2boVmIWkCU1EZIpaohdgP5uwwJiqVVig/usIS+mC5jCUFUCcIR5dByyG8yhLT2uPXrXYh0EGVhcwc/7UoiVdLV7DRuQWJ2wu0DthUpxapE0EQnAxwOypv/AERJnqylfiLspuKNqxtluaCMVFunriE0IrVkGGD6zNDSbnoXjmKOCccYvgzEe97NKkJQq3G6NSpbd2GM0yDgim0DRGL4Uq85SOJalAjB+ZnIyInBa8FGMBf3N4N1OjHvEXJQ6/uiu45+c1dkkAUmPrh27Lchjs9DyPSORllHWTEoe4OpOSFHOsi+DHGfibJiHMWgLyIM/TWEXLxgWN11wSG2tIyl7trfcRdl6HFhh6uIq7A+/3jquOnW2RBWQORmoRo4Wd1pHzQWPwO5hsg7kNXVgdS2NiFC5nrxlW/t8xBLpQ1RMXQgmGgSsznfwHlPQ6jSoFVqjKyzKcTHjQh97TmIlbTiX8AV1PfDF4iLsIWvWn3CPAKxPPOOc3cJkRlI9zgEEFR4FwoplXweEs+Kx9xlPcLgEotf1fU9xGEzZzIxuEtsLYk5l6kThxhw/tJ9QWBj4xpi5cY1J6QcQyxPNguB8+JCsbgIy9H49BDI4AubYu3KEA2rjF1Ywh623p5Fg+RW0ZmBTYJxx2AJ3nZxs7ZJGXHk+DqcipBkB8JuGEIYgQBOt7wjXUCwSzvfHLlfmhiOoC8PGXxywFABADopWLeQqSUyPk0YPegQJJ3snhhiN7sp9utFY1l7L4n285MgIfCo59iVWv0dSOjmGH3rpwSQdgsprowryLi1xN9rsChQYH0gd322IsYEs6QEaRNthywkrAvQ43rS+Cmlj8kC4jxrIstcXDeLMjZibPYZiKTfnwRIHyHy+JmmMFIGGR5ZcS/YYf6vIQebFXk8QmJ5S6CvOIhMITBMY6vxmzsql2GRr/vmLJq8v6zrAwxpkxT2kFBv9L8JK6K1y5oYEXLO+suLh0R3+exaqHLLrpbbyY4jBr5giosNZxdstnr+7SUkBX9Y6uNHh4yGA1iB7rplilw4gBspt77NwMxDEkZk5F+Vn26Y8lsZPaSYYL+XA72/IJo/Sdkn70jAx8PKvy9ijOkrJQtb5Isge/92jH85hinxyeMFoIOzI3nNB9JgT3W+3MPLXCOQ2yRPP7AZY2AkLyzBKcTkdo5LR27PbH28PzSRkb4VdSJMeFjbdqFakXvUNBZeIhvp4mEvq2W/h797/BnkQOrHVO+/AcuZE3xfb/wAAAAASUVORK5CYII=" alt="" width="20" height="20" /><span className="eco-code178">SCSP</span><span className="eco-label178">Control y seguimiento</span><span className="eco-arrow178" aria-hidden="true">↗</span></a><a href="../EVA-BETA/" title="Evaluación de ofertas · BETA" aria-label="EVA-BETA: Evaluación de ofertas"><img className="eco-logo178" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABfCAMAAAApgZIIAAAAYFBMVEUJSKIGcdyqxujV4O9ml9IAdfOOtOAAPJsAWqwAbdoAH38ATq8AAP8AMacAadRMdrcAeHgARqQAPJcAPJcA//84g9Nkh7wAqv9FfcMBaNIBR6j7+/wCVLkAAAAAPpwBXMM69RAnAAAAIHRSTlP6+P39/Qv94wdmA2IBDqX9AqhcngH9/QP9/P39/QD8/chDVfMAAAYTSURBVHjatZqJeqsqEIBHcaFWY5qk7ZG4vP9b3oFBBVnU3HS+xhiW+ZkF0CoMXrnyX56fFI49Hl5t4BY9fvPhZak5r/chuSQ88vzjFVGdB/6IQ2Sr/OOSvC6XnKOKOgypJcJL6FDwmKhjZx11LYlq/CHVhCAmonMYs5rAuQW65IMZGgPSzAg9oC5ZfnUnBa0xjVkhfMiNUZP2LSA5Trlw1LiF8OHDdq7BskHJQUy+UMBgHFNFnjxGyS1IvmHsajhoy8OAqHh07xY5Z+oF8rjm3V9IciGHARlySf6E0lHwgYLe/ZEkajUDta4nfwXpPoZfBcn9hkwTfnwl0zSZZdZPjym1hlxcQpIVUtIDUmTJFDMlRwhOGbcqY88zkoYhFww5eMOePk8KSyIJVoPHW1PxPC3pFPEX1DjZN8XfzxfkewpCOHAnJLMhzA5vUCh82RQOCjRuSFQv9r1k6I5QBIsQJKkHcOOexM130/07CsHII+Tig7Djk3pK4pFHSONOxfdD+JsgUXflb3IXQjaYSa9374T09ro5r6UTThR4RN21m74GZF6e5RfVTSsk2VqpINT+OwsIzcNMqbIhzjgWS4xdwYBM2d5iktkQn+USctWQZTtaIXQWX32x0RoTv0cRUkt32aVnINMCETuQyQeR3Xf3layfuj4K6ac4BE+zZa31hj/p+36KQvoopNdtFhH6C2UtnExIL8e99JrPNGQKQyYj4f0DNSFbCUN6B6LNXsfWm/oiEKr/JEhvaZshZHEXNGEL6XcglmgIedyMiVABEUaASPYhQwTS91nogg7EOQhsILBCwtdGrH8XBGLTUNiQ7AVIqvpEIInRI8vSlywhSHbEEDVBk+QcpGcLRCSeteTfP1xPBOnGNKE1QIQY+xDKWZ/ILM6KlLEnY0UGYca+u8KCCPPuIoVzloj+AETA9gamCBgjNKQ/DRGejEh74TfZBzHdtYzOCIb8mycpw4v9lC3zU1i7AjUOQFZLBGBkDUlZoRjajrSlzALNTFU6OCmy4y7h3jliuaDLfpbNi6WYI5QJTzpGIdjBt6xgttL9CywaZR+i6H3TC9HOU9UrRMxd7YVRO8tm6KY+U1bIvFGorwUi/m0pbDZko06jmRDnIRhUW7ABLdLukJl2ZgCyLTUgbpcyI0O2ostLt4vafk9BBM0Rz4hp63oThIV8z8KQavjytX4VMnoh13dBIOKu05CUZosfEgh87kJUTMp44Et/drV+CD8JGSlVR68bn/1hiHLXGICU4J3axPYOjYctCUHEmHoiDLR2tQFI5YewYODL9uk6DNLwyLj834rXXfLSIGrK82fVOPZO0Rbyuc1FvfQyv4hRbzMFlKMSsVy4tB4KEjAmn94YBqUYtcPwNGsB2sLYD9oRth74GiqcjNyfjeEr1HFsg5WuLV9Dg0t95Xgf4pQWKewgBXCaNPL/wl9OaEXB4pRyc+uSQrYaSso1BONxlZBPT54KiAoOBJZwswIw/IURlwUCAgbcTPDDvYlqSFmuRyWgGmDQf35+MPYjjkmsFBiVCeSTz6GS26/rr+AUMapRCYBOYfkLz9Ml/6hEFmICXwnCHbXkEj9CV1lNlMI5K7NRjUB+MLeu+iENmgJxiOqiGsFSBSZOMkpNwfHPdsiwE6SqG/IBmFq3TNAusnVLv5NCdJuyhWESK4wsuS/PtFSCjWCFA5wQzR6gSEik1AIqAXRwUHfboiZ5qg5jc63X54zVlxhnA9axliulVJrooPTNYmYhVa1YuNGTWYLUdaOGNFuuKDJrZ4oe26JSe1webIruTll3w/Q1HsviCgZibjeu44PVM6aicbXDhiwqKCDV9gFzA8JU43jB1gHWWHyig755VN6stsS7HxEYb57n8ViE0QefIS+IKA2G+foCOvBWiv+tX+XXvZnj4bztgdPzBtppa5o4eWtkkcdooRCGHdv3VrCG3+6lucDN+kcwKDSTjKmi28i1+X6TiDr2Bo4cQNPc7vfyBbnfb5KAc3vvXSLO5++Kc95UedPgd1Xxa87rqsmrquGNLKjrCg9Vg0fZrtL9sOzAC0tDjRqur7ytdEV+5Sn/DzrxWTtBy2qZAAAAAElFTkSuQmCC" alt="" width="20" height="20" /><span className="eco-code178">EVA</span><span className="eco-label178">Evaluación de ofertas</span><span className="eco-arrow178" aria-hidden="true">↗</span></a><a href="../GTC-BETA/" title="Turnos y cobertura · BETA" aria-label="GTC-BETA: Turnos y cobertura"><img className="eco-logo178" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGMAAABkCAMAAACl4H4fAAAAYFBMVEVmn1gfaRbV49IfbxCuy6gVYg9HkiZSpgd1eAKCsnSRuIk5hSA2kiXC2bwYZBBDjyUA/wBGkSQAPwA7hyA8iiFCfjlVqlX6+/oZZRAqdhg7hyJFkygAAAAhbBVBjSc0gh2VmB2DAAAAIHRSTlP9+P0O/YyoCgL9/dUP/WDWAWAEZJ39A/38/Pz8APz8/Hs7RegAAAdPSURBVHjatZqJctsgEIZZpPhQ4qttKkBGev+37C43EsiWne50OrrMx78XOBa7/39jy0uHptlbO5CZ/92xvbBPz/wVe22Pn70+Yhz+vj/vw36NcbjSE7fb7mW73W5E2NcYV7yz312GN23c3RqcapFhCJsHNJad4NnldkiksASxnWDGjYceQpSv+/U6Z/y934bX3TSmOtDUMOzQ+TmjQcRbQchMoQ1/Ghw1YbyCGMP85wxlbNgdmmtkvIAwbg/uz0d3NvyxgWcu3FsDPM5MLQgRQozrYX95OGnjl5CmYWCl/PwXBLLfBGFGxm5TRAf7eTOwIamqfX5hSBhl7aqnpgn9rhYRdZhpWkOoTxLCqOp39ZRXw/E4TN4lS6cze7duWIusFnCbL2rgfc8H5YSoOeLU9z1bhfy+N6wSDZeT0xEH6bupqEFNjO62q4zPA+q4f13qvW5q7SiDySBVZJxWGdPXne3z8ost1GASxjLoo2cMatVZLClxU7n+2MxBWUYnMX+WpqTzlbtblKH+kI7dYikYp2kYGJnXYU7stYEO7F1lGZLO8ONlyuedXe+XjIEdYBqOlC9kQ2dGGfqiMaeD21N+VLLAwLxCRtL9CcF4GGWwefUcAylsSt1k3f2FuXsZ0sY52nTNdDxgSJ5cmvzoDjQRo7kMsUv7XOk3+Sq7NtHAkRAZySJpJ9WyZcwXBiy5e7QfPLkcVD7bpiZjUMp3bjbGpLS+kvZkYY5Bt/yzPbOQmO1GR1ZfvE9bkB2FTZUaHtygxkCWiwkZX5dEhhpmHQiTjDOpUv9ab7siPPGjBAryJJUcnLMiBPWRrxwj7Q7HyQ+JSvDBLE0SBkLIR+GOSTAe/UTujIy8A7GEMXePh6Q0d0NJKl0uQ+gIM0nHUHPG6rJTNasjpkTKUHOGnCqJtG6wYNC/GcOvOuxYMlcV8WhhM4Y1qo/PxarzlpUYh5Qhf5wxSaqP/8swOvYlBu9jv/ZHeC23+bl98mE8XO+Im0y7k13NWCCzB7WYB1+Zqna5+5qJRwzqAIGhpK+PTWXyhI7IcCWIXAmlwTSaXN56XB85Q3kVBNPpohFt3MqY6cC+3Z44dXYa93TCsxOTILLsZm8xpPLjoKAx5r5oYyXggiS2MNKdHyP/+HH7UYbK5CAhMBge5gzNV3uJXVhSHZExRQbmgGcwgdN+ktEUGRUdinRw2vMwIK89ycDcnaY1X6kFQwrWGcQGHfOduMmWoaCjBxNzhAhhd0XPMfaRIVOG4rGPgjtutc2rVtjtW5Gh13TIjCHHWGd6pKXvyMAxcKXstzCunhF3fq6yhAAQbhA8EOY4qQ/aJYllTywzZOiAj/uuGNu4XrSgkw5W77vNp92JLRlaxk5FLVAIbdShvlSY8FrXGNN8l+wYI307c23PLFff2uNC7xVAYZOGrsWpFnOoMNqQS+G4g0SYkWa/c/GjpismVlwn/isxRGSEGgStk+MAMCq60B/xKW18dQoMO42nGGmdgw4ImnfS51tyF37tAYhzeJERkwgfBp4uJcJkhbmjE4g2DLmNoU1G6VwGCQn3UoYWVB8FBkUwYYgx8RUO3fKWUikvR2xiqIy1bTeKOWNfYIiUAVqkxy7HOAjIGVgx7pv9EfkZoykzYu7i4yF3RewlHGCuY4yxceOTrTEk7f5GZR6Xik5AJJIQOItHZHKrQzxkuEeSGeGxiH+FOAmd55WKJ9/GWw8YJv/TerMkHauu5yKvDwEp0AEs41BhZJnuJ6UhDtuCjJAWZSeyQIiUUfGVRWQqjI5Yd2bFgpabJYtcGuPRijXGaLcGZt5ai4VFIS3NFZ/A1JDuWc/nsMbQVi9nUDGqbm6zigg4vrkswATAKmkzxKIGpVj5ssZNLHHS39j7jCYqeXOnZbQsI0lRWxR6TQfaaeW7nh16NDsJHJGludsZXXQPANYZOmumMwROHTruOmCSxqG7MPcnvwc6QuNYGI3rpk5RXTyG3cVfPOlVhrTds2AQiw790RUCFuuQr+RV0kTmRnstHvoRlJR2Ijiwg6oOXTFbG10IjCg7FMMdlp2EcV1jzKTw0CoqKd7Fhh+E0N+QwW5S6vMPFku8FA0bBmB9XuzQsOb+UfdQxoh9HcuEV9NbzfriB/1ucJbPEEKnMANBrYSO0aEMUkYRsmyJwUFQ7zhtDMi3ZZzpN69Gy6KCZdvV7qu/qDOwDsH9Edv5qkEGBWSxSlSMPme6UVdnCN+i3UfoN6/m3sjVhC3CWl42BrMnz8RACMhtBFv0Yr62OI35c435LTXJLCGeRKw5cy7D/F5LERHPS3iGAUFG4353bpofQcQ4BznmVQBmf6I/i5+yLKvO5m0D/x7A+YeiYFPXXfmwLzS49xl+vQVJIw1+nxIQ4b2MZyFQTuJllUZEfL/kFy5WL2moiTp7RPKeDKbAx+bx3ZRhFnQU0QRE+r4PXttGgeB7iAVh3XS+R0T+btQvvHP+gDdz9+NMs21q71+ZO01zPn+8aOezGyId9R9fTFyHMCL24gAAAABJRU5ErkJggg==" alt="" width="20" height="20" /><span className="eco-code178">GTC</span><span className="eco-label178">Turnos y cobertura</span><span className="eco-arrow178" aria-hidden="true">↗</span></a></div></details></div>
          <div className="view-tabs">
            {ui146.favorites.length>0&&<div className="cmis-group145"><p className="cmis-group-title145 ui-group181">Favoritos</p>{ui146.favorites.map(id=><button type="button" key={id} title={views146.find(x=>x[0]===id)?.[1]} aria-label={"Favorito: "+views146.find(x=>x[0]===id)?.[1]} className={view===id?"active":""} onClick={()=>{setView(id);setMobileMenuOpen(false)}}><span aria-hidden="true">★</span><span className="cmis-label145">{views146.find(x=>x[0]===id)?.[1]}</span></button>)}</div>}
            {([
              ["Visión general", [["resumen", "grid", "Vista resumen"]]],
              ["Medición y seguimiento", [["detalle", "table", "Detalle de indicadores"], ["incumplimientos", "shield", "Incumplimientos y penalizaciones"]]],
              ["Documentación e intercambio", [["informe", "file", "Informe de seguimiento"], ["intercambio", "external", "Intercambio ETP / SCSP"]]],
            ] as const).map(([group, items]) => (
              <div className="cmis-group145" key={group}>
                <p className="cmis-group-title145">{group}</p>
                {items.map(([id, icon, label]) => (
                  <button type="button" key={id} title={label} aria-label={label} aria-current={view === id ? "page" : undefined} className={view === id ? "active ui-item181" : "ui-item181"} onClick={() => {setView(id);setMobileMenuOpen(false);}}>
                    <Icon name={icon} /><span className="cmis-label145">{label}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
          
        </nav>
      </aside>
      <div className="cmis-content145">
        <Bar74 home={home74} view={view} periodTitle={periodTitle} onGo={go74} onHome={()=>{setHome74(true);window.scrollTo(0,0);}}/>
        <div className="cmis-context145 no-print">
          <strong>{home74?"Inicio":{resumen:"Vista resumen",detalle:"Detalle de indicadores",incumplimientos:"Incumplimientos y penalizaciones",informe:"Informe de seguimiento",intercambio:"Intercambio ETP / SCSP"}[view]}</strong>
          <div className="tools146">
          <button type="button" className="fav74" aria-pressed={ui146.favorites.includes(view)} onClick={()=>toggle146(view)}>{ui146.favorites.includes(view)?"★":"☆"} Favorito</button>
          <button type="button" aria-pressed={focus146} onClick={()=>setFocus146(v=>!v)}>{focus146?"Salir de concentración":"Concentración"}</button>
          <details className="prefs146"><summary>Preferencias</summary><div className="prefs-body146">
          <label>Densidad <select value={ui146.density} onChange={e=>setUi146(p=>({...p,density:e.target.value as Ui146["density"]}))}><option value="normal">Normal</option><option value="compact">Compacta</option><option value="comfortable">Cómoda</option></select></label>
          {([["tables","Tablas compactas"],["icons","Mostrar iconos del menú"],["collapsed","Iniciar con menú plegado"],["remember","Recordar última sección"]] as const).map(([key,label])=><label key={key}><input type="checkbox" checked={ui146[key]} onChange={e=>setUi146(p=>({...p,[key]:e.target.checked}))}/>{label}</label>)}
          <strong>Favoritos</strong>{views146.map(([id,label])=><div key={id} className="favrow146"><label><input type="checkbox" checked={ui146.favorites.includes(id)} onChange={()=>toggle146(id)}/>{label}</label>{ui146.favorites.includes(id)&&<><button type="button" aria-label={"Subir "+label} disabled={ui146.favorites.indexOf(id)===0} onClick={()=>move146(id,-1)}>↑</button><button type="button" aria-label={"Bajar "+label} disabled={ui146.favorites.indexOf(id)===ui146.favorites.length-1} onClick={()=>move146(id,1)}>↓</button></>}</div>)}
          <button type="button" onClick={()=>{setUi146({...defaults146});setSidebarCollapsed(false);setFocus146(false)}}>Restablecer preferencias</button><p role="status">{notice146||"Preferencias locales de CMIS-BETA."}</p></div></details>
          <details className="cmis-actions145">
            <summary>Acciones de datos y documentos</summary>
            <div className="nav-actions">
              <button disabled={!!measurementBlock198} type="button" onClick={()=>setShowMeasurements151(v=>!v)}><Icon name="table"/> {showMeasurements151?"Ocultar":"Gestionar"} mediciones</button>
              <button disabled={!!measurementBlock198} onClick={() => fileRef.current?.click()}><Icon name="upload" /> Importar CSV</button>
              <button type="button" onClick={template154}><Icon name="download"/> Plantilla CSV</button>
              <button disabled={!!measurementBlock198} onClick={exportCsv}><Icon name="download" /> Exportar</button>
              <button disabled={!!measurementBlock198} className="print-button" onClick={() => window.print()}><Icon name="print" /> Imprimir / PDF</button>
            </div>
          </details></div>
          <input ref={fileRef} type="file" accept=".csv,text/csv" onChange={importCsv} hidden />
        </div>

      <main>
        <ServiceSelector156/>
        <details className="panel no-print" open={measurementBlock198?true:undefined}>
          <summary>Copias y recuperación de mediciones</summary>
          <div className="ans148-body">
            <p>Servicio: {activeService156.name}. Copias locales de mediciones e histórico; no incluyen expedientes, informes ni preferencias.</p>
            <div className="ans148-filters">
              <button type="button" className="ui-action182 ui-secondary182" onClick={()=>downloadRecovery198(false)}>Descargar original</button>
              <button type="button" className="ui-action182 ui-secondary182" onClick={()=>downloadRecovery198(true)}>Descargar copia anterior</button>
              <button type="button" className="ui-action182 ui-secondary182" onClick={()=>downloadRecovery198(true,true)}>Descargar original en cuarentena</button>
              <label>Seleccionar copia JSON <input type="file" accept=".json,application/json" onChange={prepareRecovery198}/></label>
            </div>
            {recovery198&&<div><p>Periodos: {recovery198.rows.length} · entradas de histórico: {recovery198.log.length}. Se reemplazarán ambos bloques.</p><button type="button" className="ui-action182 ui-primary182" onClick={confirmRecovery198}>Confirmar restauración</button> <button type="button" onClick={()=>setRecovery198(null)}>Cancelar</button></div>}
            <p role="status">{recoveryNotice198}</p>
          </div>
        </details>
        
        {!measurementBlock198&&importFile154&&<Import154 key={importFile154.name+importFile154.records.length} file={importFile154} data={data} onApply={applyImport154} onClose={()=>setImportFile154(null)}/>}
        {!measurementBlock198&&showMeasurements151&&<Measurements151 data={data} onSave={saveMeasurement151}/>}
        <section className="filter-bar" aria-label="Filtros">
          <div className="frequency">
            <label>Periodicidad</label>
            <div>
              {(
                [
                  ["Mensual", 1],
                  ["Trimestral", 3],
                  ["Semestral", 6],
                  ["Anual", 12],
                ] as const
              ).map(([label, value]) => (
                <button
                  key={value}
                  className={frequency === value ? "active" : ""}
                  onClick={() => changeFrequency(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="select-filter">
            <label htmlFor="year">Ejercicio</label>
            <select
              id="year"
              value={year}
              onChange={(event) => setYear(Number(event.target.value))}
            >
              <option>2027</option>
              <option>2028</option>
            </select>
          </div>
          <div className="select-filter wide">
            <label htmlFor="period">Periodo</label>
            <select
              id="period"
              value={Math.min(periodIndex, periods.length - 1)}
              onChange={(event) => setPeriodIndex(Number(event.target.value))}
            >
              {periods.map((item, index) => (
                <option key={item.label} value={index}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
          <div className="comparison">
            <span>Comparación</span>
            <strong>{previousLabel}</strong>
            <small>
              {previous.length
                ? `Periodo disponible · fuente común ${data.length} meses`
                : "Sin datos comparables"}
            </small>
          </div>
        </section>
        <aside className="academic-banner">
          <div>
            <Icon name="info" />
            <p>
              <b>CMIS · Prototipo funcional académico.</b> Todos los datos son simulados y no
              constituyen certificación contractual.
            </p>
          </div>
          <div className="coverage-summary" aria-label="Cobertura de medición del CMIS">
            <span>
              <b>{CMIS_CATALOG.length}</b> elementos
            </span>
            <span>
              <b>{CMIS_CATALOG.filter((item) => item.family === "ANS").length}</b> ANS/SLA
            </span>
            <span>
              <b>{CMIS_CATALOG.filter((item) => item.family === "OLA").length}</b> objetivos OLA
            </span>
            <span>
              <b>{CMIS_CATALOG.filter((item) => item.family === "KPI").length}</b> KPI y métricas
            </span>
          </div>
        </aside>
        {notice && (
          <div className="toast" role="status">
            <Icon name="info" />
            {notice}
            <button onClick={() => setNotice("")}>Cerrar</button>
          </div>
        )}

        {measurementBlock198 ? <section className="empty-state"><h2>Mediciones no disponibles</h2><p>La consulta, informes, exportaciones e intercambio quedan suspendidos hasta comprobar o recuperar el almacenamiento.</p></section> : home74 ? (
          <Home74 rows={rows} previous={previous} periodTitle={periodTitle} previousLabel={previousLabel} evaluable={evaluable.length} compliant={compliant.length} olaNumerator={olaNumerator} olaDenominator={olaDenominator} satisfaction={satisfaction} opened={opened} backlog={last?.backlog??0} onGo={go74}/>
        ) : view === "intercambio" ? (
          <section aria-label="Intercambio ETP / SCSP" className="panel no-print"><h2 style={{padding:"12px 14px",margin:0}}>Intercambio ETP / SCSP</h2><Exchange157 rows={rows} year={year} month={period.end} frequency={frequency}/></section>
        ) : !rows.length && view !== "incumplimientos" ? (
          <section className="empty-state">
            <div className="empty-icon">
              <Icon name="table" size={28} />
            </div>
            <h2>No hay mediciones para {periodTitle}</h2>
            <p>
              La fuente común no contiene mediciones para este intervalo. Puedes cargar datos
              simulados mediante el importador CSV sin alterar el catálogo de referencia.
            </p>
            <button onClick={() => fileRef.current?.click()}>
              <Icon name="upload" />
              Importar mediciones
            </button>
          </section>
        ) : (
          <>
            {view === "resumen" && (
              <Dashboard
                rows={rows}
                data={data}
                year={year}
                period={period}
                previous={previous}
                evaluable={evaluable.length}
                compliant={compliant.length}
                olaNumerator={olaNumerator}
                olaDenominator={olaDenominator}
                satisfaction={satisfaction}
                backlog={last?.backlog ?? 0}
                openingBacklog={openingBacklog}
                opened={opened}
                closed={closed}
                actions={generatedActions}
                onActionChange={updateAction}
                onNavigate={(nextView, nextFamily) => {
                  if (nextFamily) setDetailFamily(nextFamily);
                  setView(nextView);
                }}
              />
            )}
            {view === "detalle" && (
              <Detail
                rows={rows}
                previous={previous}
                year={year}
                periodEnd={period.end}
                data={data}
                opened={opened}
                closed={closed}
                actions={generatedActions}
                breaches={breaches}
                initialFamily={detailFamily}
                expectedMonths={frequency}
              />
            )}
            {view === "incumplimientos" && (
              <ContractualManagement
                periodTitle={periodTitle}
                periodStart={period.start}
                periodEnd={period.end}
                records={breaches}
                onRecordsChange={setBreaches}
                actions={contractActions}
                onActionsChange={setContractActions}
                rows={rows}
                data={data}
                year={year}
                onOpenIndicator={(indicatorId) => {
                  const target = catalogById.get(indicatorId);
                  if (target) setDetailFamily(target.family);
                  setView("detalle");
                }}
              />
            )}
            {view === "informe" && (
              <Report
                periodTitle={periodTitle}
                rows={rows}
                previousLabel={previousLabel}
                compliant={compliant.length}
                evaluable={evaluable.length}
                olaNumerator={olaNumerator}
                olaDenominator={olaDenominator}
                satisfaction={satisfaction}
                opened={opened}
                closed={closed}
                actions={generatedActions}
                contractActions={contractActions}
                breaches={breaches}
                data={data}
                year={year}
                periodEnd={period.end}
                frequency={frequency}
                previous={previous}
              />
            )}
          </>
        )}

        <details className="method">
          <summary>
            <span>
              <Icon name="info" />
              Criterios de cálculo y alcance
            </span>
            <Icon name="chevron" />
          </summary>
          <div>
            <p>
              <b>Agregación.</b> Los porcentajes acumulados se calculan sumando numeradores y
              denominadores; nunca mediante medias simples de porcentajes. La carga pendiente es el
              saldo del último mes disponible.
            </p>
            <p>
              <b>Fuente común.</b> Los cuatro módulos consumen los mismos 24 cortes mensuales
              simulados de 2027–2028. El escenario 2028 se deriva de forma determinista para
              permitir comparaciones reproducibles; no se generan valores aleatorios al cambiar de
              pantalla.
            </p>
            <p>
              <b>Semaforización.</b> Rojo si no alcanza el objetivo; amarillo únicamente si lo
              cumple con margen igual o inferior a 2 puntos porcentuales; verde para el resto de
              cumplimientos y gris cuando no es evaluable.
            </p>
            <p>
              <b>Alcance.</b> Datos simulados con fines académicos. Sin conexión a GLPI, datos
              personales, cálculo de penalidades ni certificación contractual. Los OLA se miden por
              plazo, sin añadir un porcentaje mínimo no acordado.
            </p>
          </div>
        </details>
        <footer>
          CMIS · Cuadro de Mando Integral del Servicio{" "}
          <span>Referencia funcional alineada con la tabla 27 y el Anexo 06 · Datos simulados</span>
          <button onClick={() => setShowEcosystem(true)}>Ecosistema tecnológico</button>
        </footer>
      </main>
      </div>
      </div>
      {showEcosystem && <EcosystemPanel onClose={closeEcosystem} />}
    </div>
  );
}

const metricComparison = (
  current: number | null,
  prior: number | null,
  unit: "pp" | "n",
  polarity: "higher" | "lower" | "neutral",
) => {
  if (current == null || prior == null)
    return { text: "Sin periodo comparable", assessment: "na" as const };
  const delta = current - prior;
  const assessment =
    delta === 0 || polarity === "neutral"
      ? ("neutral" as const)
      : (polarity === "higher" && delta > 0) || (polarity === "lower" && delta < 0)
        ? ("good" as const)
        : ("bad" as const);
  const meaning =
    polarity === "neutral"
      ? "variación operativa"
      : delta === 0
        ? "sin cambio"
        : assessment === "good"
          ? "mejora"
          : "empeoramiento";
  const absolute = `${delta > 0 ? "+" : ""}${formatNumber(delta, unit === "pp" ? 1 : 0)}${unit === "pp" ? " pp" : ""}`;
  const relative =
    unit === "n" && prior
      ? ` (${delta > 0 ? "+" : ""}${formatNumber((delta / prior) * 100, 1)} %)`
      : "";
  return { text: `${absolute}${relative} · ${meaning}`, assessment };
};

function ServiceAccumulatedComparison({ data }: { data: DataRow[] }) {
  const years = [2027, 2028].map((year) => {
    const yearRows = data.filter((row) => row.year === year).sort((a, b) => a.month - b.month);
    const evaluable = ans.filter(
      (indicator) => state(value(yearRows, indicator), indicator) !== "na",
    );
    const compliant = evaluable.filter((indicator) =>
      ["good", "risk"].includes(state(value(yearRows, indicator), indicator)),
    );
    return {
      year,
      months: yearRows.length,
      activity: sum(yearRows, "opened"),
      satisfaction: ratio(yearRows, "sat"),
      compliance: evaluable.length ? (compliant.length / evaluable.length) * 100 : null,
    };
  });
  const delta = metricComparison(years[1].compliance, years[0].compliance, "pp", "higher");
  return (
    <div className="service-comparison">
      <div>
        <span>Acumulado 2027</span>
        <b>{formatPct(years[0].compliance)}</b>
        <small>
          {formatNumber(years[0].activity)} solicitudes · satisfacción{" "}
          {formatPct(years[0].satisfaction, 0)}
        </small>
      </div>
      <div>
        <span>Acumulado 2028</span>
        <b>{formatPct(years[1].compliance)}</b>
        <small>
          {formatNumber(years[1].activity)} solicitudes · satisfacción{" "}
          {formatPct(years[1].satisfaction, 0)}
        </small>
      </div>
      <div className={`service-delta comparison-${delta.assessment}`}>
        <span>2028 frente a 2027</span>
        <b>{delta.text}</b>
        <small>Evolución acumulada · {years[0].months + years[1].months} meses simulados</small>
      </div>
    </div>
  );
}

type Alert153={id:string;family:"ANS"|"OLA"|"KPI"|"DATA";kind:string;level:"Prioritaria"|"Seguimiento"|"Calidad del dato";title:string;result:string;detail:string;reference:string};
function Alerts153({rows,previous,expected,onNavigate}:{rows:DataRow[];previous:DataRow[];expected:number;onNavigate:(view:View,family?:"ANS"|"OLA"|"KPI")=>void}){
 const [family,setFamily]=useState("all"),[level,setLevel]=useState("all"),[query,setQuery]=useState("");
 const complete=rows.length===expected&&new Set(rows.map(r=>r.month)).size===expected;
 const comparable=complete&&previous.length===expected&&new Set(previous.map(r=>r.month)).size===expected;
 const alerts:Alert153[]=[];
 if(!complete)alerts.push({id:"DATA-PERIOD",family:"DATA",kind:"Periodo incompleto",level:"Calidad del dato",title:"Cobertura temporal insuficiente",result:rows.length+"/"+expected+" meses",detail:"Revisar el registro de mediciones antes de validar resultados.",reference:"Fuente común de mediciones"});
 for(const i of ans){
  const c=catalogById.get(i.catalogId),v=value(rows,i),s=state(v,i),prior=comparable?state(value(previous,i),i):"na";
  if(s==="bad"||s==="risk"){
   const recurrent=s==="bad"&&prior==="bad";
   alerts.push({id:i.catalogId,family:"ANS",kind:s==="risk"?"Alerta preventiva":recurrent?"Incumplimiento recurrente":"Incumplimiento ANS",level:s==="bad"?"Prioritaria":"Seguimiento",title:c?.name??i.label,result:formatPct(v),detail:objective(i)+(recurrent?" · También incumple en el periodo anterior completo.":"")+(complete?"":" · Resultado provisional: periodo incompleto."),reference:c?.reference??""});
  }else if(s==="na"&&!(i.annual&&expected!==12))alerts.push({id:i.catalogId,family:"ANS",kind:"Sin medición",level:"Calidad del dato",title:c?.name??i.label,result:"N/E",detail:"Sin resultado evaluable; revisar muestra y periodicidad.",reference:c?.reference??""});
 }
 for(const i of ola){
  const c=catalogById.get(i.catalogId),[n,d]=pair(rows,i.id);
  if(!Number.isFinite(n)||!Number.isFinite(d)||d<=0||n<0||n>d)alerts.push({id:i.catalogId,family:"OLA",kind:"Sin muestra válida",level:"Calidad del dato",title:c?.name??i.label,result:"N/E",detail:"Revisar numerador y denominador.",reference:c?.reference??""});
  else if(d>n)alerts.push({id:i.catalogId,family:"OLA",kind:"Actuaciones fuera de plazo",level:"Seguimiento",title:c?.name??i.label,result:formatNumber(d-n)+" / "+formatNumber(d),detail:"Objetivo operativo "+i.time+" · No constituye incumplimiento contractual.",reference:c?.reference??""});
 }
 for(const i of CMIS_CATALOG.filter(i=>i.family==="KPI")){
  const result=catalogResult(rows,i);
  if(result.numeric==null||!Number.isFinite(result.numeric))alerts.push({id:i.id,family:"KPI",kind:"Sin medición",level:"Calidad del dato",title:i.name,result:"N/E",detail:"Revisar disponibilidad y correspondencia de la fuente; sin umbral contractual.",reference:i.reference});
 }
 const order={"Prioritaria":0,"Seguimiento":1,"Calidad del dato":2};
 const filtered=alerts.filter(x=>(family==="all"||x.family===family)&&(level==="all"||x.level===level)&&(!query.trim()||[x.id,x.title,x.kind,x.reference].join(" ").toLocaleLowerCase("es").includes(query.trim().toLocaleLowerCase("es")))).sort((a,b)=>order[a.level]-order[b.level]||a.id.localeCompare(b.id,"es"));
 const download=()=>{const q=(v:unknown)=>'"'+String(v??"").replaceAll('"','""')+'"';const lines=[["ID","Familia","Clasificación","Prioridad de revisión","Indicador","Resultado","Observación","Referencia"],...filtered.map(x=>[x.id,x.family,x.kind,x.level,x.title,x.result,x.detail,x.reference])];const url=URL.createObjectURL(new Blob(["\uFEFF"+lines.map(r=>r.map(q).join(";")).join("\n")],{type:"text/csv;charset=utf-8"}));const link=document.createElement("a");link.href=url;link.download="cmis_alertas_periodo.csv";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 return <section className="panel alerts153"><header className="panel-header"><span>CAM-153 · SUPERVISIÓN OPERATIVA</span><h2>Centro de desviaciones y alertas</h2></header><div className="ans148-body">
 <div className="alerts153-stats">{(["Prioritaria","Seguimiento","Calidad del dato"] as const).map(s=><button type="button" key={s} aria-pressed={level===s} onClick={()=>setLevel(level===s?"all":s)}><strong>{alerts.filter(x=>x.level===s).length}</strong><span>{s}</span></button>)}</div>
 <div className="ans148-filters"><label>Familia <select value={family} onChange={e=>setFamily(e.target.value)}><option value="all">Todas</option><option>ANS</option><option>OLA</option><option>KPI</option><option value="DATA">Mediciones</option></select></label><label>Prioridad de revisión <select value={level} onChange={e=>setLevel(e.target.value)}><option value="all">Todas</option><option>Prioritaria</option><option>Seguimiento</option><option>Calidad del dato</option></select></label><label>Buscar <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ID, indicador o alerta"/></label><button type="button" onClick={()=>{setFamily("all");setLevel("all");setQuery("")}}>Limpiar</button><button type="button" onClick={download} disabled={!filtered.length} className="ui-action182 ui-secondary182">Exportar selección</button></div>
 <p className="panel-note">{filtered.length} de {alerts.length} alertas · {comparable?"Recurrencia evaluada contra el periodo anterior completo":"Recurrencia no evaluable: comparación incompleta"}. Clasificación de revisión, no prioridad contractual del ticket.</p>
 <div className="table-wrap"><table><thead><tr><th>Indicador / referencia</th><th>Clasificación</th><th>Prioridad de revisión</th><th>Resultado</th><th>Observación</th></tr></thead><tbody>{filtered.map(x=><tr key={x.id}><th>{x.family==="DATA"?x.title:<button className="ans148-link" type="button" onClick={()=>onNavigate("detalle",x.family as "ANS"|"OLA"|"KPI")}>{x.id} · {x.title}</button>}<small>{x.reference}</small></th><td>{x.kind}</td><td>{x.level}</td><td>{x.result}</td><td>{x.detail}</td></tr>)}</tbody></table></div>
 {!filtered.length&&<p>No hay alertas para la selección. La ausencia de alertas no certifica el cumplimiento.</p>}
 <p className="panel-note">Alertas calculadas a partir de las mediciones del periodo. No crean expedientes ni penalidades automáticamente. La valoración contractual y las decisiones de seguimiento corresponden a SCSP; el intercambio se desarrollará en CAM-157. Datos simulados.</p></div></section>;
}
function Executive147({rows,previous,expected,onNavigate}:{rows:DataRow[];previous:DataRow[];expected:number;onNavigate:(view:View,family?:"ANS"|"OLA"|"KPI")=>void}){
  const families=["ANS","OLA","KPI"] as const;
  const records=CMIS_CATALOG.map(indicator=>({indicator,current:catalogResult(rows,indicator),prior:catalogResult(previous,indicator)}));
  const measured=records.filter(x=>x.current.numeric!=null).length;
  const failed=records.filter(x=>x.indicator.family==="ANS"&&x.current.status==="Incumple");
  const preventive=records.filter(x=>x.indicator.family==="ANS"&&x.current.status==="Alerta preventiva");
  const comparable=rows.length===expected&&previous.length===expected;
  const newFailures=comparable?failed.filter(x=>["Cumple","Alerta preventiva"].includes(x.prior.status)):[];
  const recovered=comparable?records.filter(x=>x.indicator.family==="ANS"&&x.prior.status==="Incumple"&&["Cumple","Alerta preventiva"].includes(x.current.status)):[];
  const [filter,setFilter]=useState<"all"|"failed"|"preventive">("all");
  const shown=filter==="failed"?failed:filter==="preventive"?preventive:[...failed,...preventive];
  return <section className="panel exec147" aria-label="Lectura ejecutiva del periodo">
    <header className="panel-header"><span>LECTURA EJECUTIVA · CAM-147</span><h2>Cobertura de medición y prioridades de seguimiento</h2></header>
    <div className="exec147-body">
      <div className="exec147-meta"><strong>{measured} / {records.length} indicadores con resultado</strong><span>{rows.length} / {expected} meses disponibles · {comparable?"Periodos completos comparables":"Comparación limitada: faltan meses en uno o ambos periodos"}</span></div>
      <div className="exec147-grid">{families.map(f=>{const r=records.filter(x=>x.indicator.family===f),m=r.filter(x=>x.current.numeric!=null).length,p=r.filter(x=>x.prior.numeric!=null).length;return <button key={f} type="button" className="exec147-family" onClick={()=>onNavigate("detalle",f)}><span>{f==="ANS"?"ANS/SLA":f}</span><strong>{m}/{r.length}</strong><div className="exec147-track" aria-hidden="true"><i style={{width:100*m/r.length+"%"}}/></div><small>{r.length-m} sin resultado · {comparable?"Anterior: "+p+"/"+r.length:"Sin comparación completa"}</small></button>})}</div>
      <div className="exec147-flags"><button type="button" onClick={()=>setFilter("failed")} aria-pressed={filter==="failed"}><b>{failed.length}</b> ANS incumplidos</button><button type="button" onClick={()=>setFilter("preventive")} aria-pressed={filter==="preventive"}><b>{preventive.length}</b> alertas preventivas</button><span><b>{comparable?newFailures.length:"N/E"}</b> nuevos incumplimientos</span><span><b>{comparable?recovered.length:"N/E"}</b> recuperados</span></div>
      <div className="exec147-heading"><strong>Prioridades de revisión · ANS/SLA</strong><button type="button" onClick={()=>setFilter("all")}>Ver todas</button></div>
      {shown.length?<div className="table-wrap"><table><thead><tr><th>Indicador</th><th>Resultado</th><th>Objetivo</th><th>Estado</th><th>Anterior</th></tr></thead><tbody>{shown.map(x=><tr key={x.indicator.id}><th>{x.indicator.id} · {x.indicator.name}</th><td>{x.current.result}</td><td>{x.indicator.objective}</td><td>{x.current.status}</td><td>{comparable?x.prior.result:"N/E"}</td></tr>)}</tbody></table></div>:<p className="panel-note">No hay indicadores en esta selección. La ausencia de resultados no acredita cumplimiento.</p>}
      <p className="panel-note">Cobertura de medición no equivale a cumplimiento. OLA y KPI no reciben nuevos umbrales. Los cambios de estado solo se comparan entre periodos completos; resultados simulados.</p>
      <button className="drilldown" type="button" onClick={()=>onNavigate("detalle","ANS")}>Consultar detalle ANS/SLA <Icon name="chevron" size={13}/></button>
    </div>
  </section>;
}
function Dashboard(props: {
  rows: DataRow[];
  data: DataRow[];
  year: number;
  period: { start: number; end: number };
  previous: DataRow[];
  evaluable: number;
  compliant: number;
  olaNumerator: number;
  olaDenominator: number;
  satisfaction: number | null;
  backlog: number;
  openingBacklog: number;
  opened: number;
  closed: number;
  actions: ActionItem[];
  onActionChange: (id: string, field: keyof ActionItem, value: string) => void;
  onNavigate: (view: View, family?: "ANS" | "OLA" | "KPI") => void;
}) {
  const { rows, data, year, period } = props;
  const measuredKpis = CMIS_CATALOG.filter(
    (indicator) => indicator.family === "KPI" && catalogResult(rows, indicator).numeric != null,
  ).length;
  const ansCompliance = props.evaluable ? (props.compliant / props.evaluable) * 100 : null;
  const olaCompliance = props.olaDenominator
    ? (props.olaNumerator / props.olaDenominator) * 100
    : null;
  const previousEvaluable = ans.filter(
    (indicator) => state(value(props.previous, indicator), indicator) !== "na",
  );
  const previousCompliant = previousEvaluable.filter((indicator) =>
    ["good", "risk"].includes(state(value(props.previous, indicator), indicator)),
  );
  const previousAns = previousEvaluable.length
    ? (previousCompliant.length / previousEvaluable.length) * 100
    : null;
  const previousOlaDenominator = ola.reduce(
    (total, indicator) => total + pair(props.previous, indicator.id)[1],
    0,
  );
  const previousOlaNumerator = ola.reduce(
    (total, indicator) => total + pair(props.previous, indicator.id)[0],
    0,
  );
  const previousOla = previousOlaDenominator
    ? (previousOlaNumerator / previousOlaDenominator) * 100
    : null;
  const previousOpened = props.previous.length ? sum(props.previous, "opened") : null;
  const previousBacklog = props.previous.at(-1)?.backlog ?? null;
  const periodLength = period.end - period.start + 1;
  const dashboardPeriodLabel =
    periodLength === 1
      ? MONTHS[period.end - 1]
      : periodLength === 3
        ? `${Math.ceil(period.end / 3)}.º trimestre`
        : periodLength === 6
          ? `${Math.ceil(period.end / 6)}.º semestre`
          : "Ejercicio completo";
  return (
    <div className="dashboard">
      <section className="summary-hero">
        <div>
          <span>
            VISTA EJECUTIVA · {dashboardPeriodLabel.toUpperCase()} {year}
          </span>
          <h2>Estado general del servicio</h2>
          <p>
            Lectura consolidada de resultados, tendencias, actividad y principales desviaciones.
          </p>
        </div>
        <div className="scope-counters">
          <span>
            <b>{CMIS_CATALOG.length}</b>Elementos de control
          </span>
          <span className="scope-ans">
            <b>20</b>ANS/SLA
          </span>
          <span className="scope-ola">
            <b>6</b>OLA
          </span>
          <span className="scope-kpi">
            <b>31</b>KPI y métricas
          </span>
        </div>
      </section>
      <section className="kpi-grid">
        <KpiCard
          index="01"
          label="Cumplimiento de ANS/SLA"
          value={formatPct(ansCompliance)}
          note={`${props.compliant} de ${props.evaluable} mediciones evaluables`}
          tone={ansCompliance == null ? "na" : ansCompliance < 100 ? "bad" : "good"}
          accent="ans"
          comparison={metricComparison(ansCompliance, previousAns, "pp", "higher")}
          onClick={() => props.onNavigate("detalle", "ANS")}
        />
        <KpiCard
          index="02"
          label="Objetivos OLA en plazo"
          value={formatPct(olaCompliance)}
          note={`${formatNumber(props.olaNumerator)} de ${formatNumber(props.olaDenominator)} · sin umbral agregado`}
          accent="ola"
          comparison={metricComparison(olaCompliance, previousOla, "pp", "higher")}
          onClick={() => props.onNavigate("detalle", "OLA")}
        />
        <KpiCard
          index="03"
          label="Satisfacción de usuarios"
          value={formatPct(props.satisfaction, 0)}
          note={`Objetivo >80 % · ${stateLabel[state(props.satisfaction, general[5])]}`}
          tone={state(props.satisfaction, general[5])}
          accent="ans"
          comparison={metricComparison(
            props.satisfaction,
            ratio(props.previous, "sat"),
            "pp",
            "higher",
          )}
          onClick={() => props.onNavigate("detalle", "ANS")}
        />
        <KpiCard
          index="04"
          label="Volumen de actividad"
          value={formatNumber(props.opened)}
          note={`${formatNumber(sum(rows, "incidents"))} incidencias · ${formatNumber(sum(rows, "requests"))} peticiones`}
          accent="activity"
          comparison={metricComparison(props.opened, previousOpened, "n", "neutral")}
          onClick={() => props.onNavigate("detalle", "KPI")}
        />
        <KpiCard
          index="05"
          label="Pendientes al cierre"
          value={formatNumber(props.backlog)}
          note={`Backlog de incidencias · Peticiones pendientes: N/E`}
          tone={props.backlog ? "risk" : "good"}
          accent="activity"
          comparison={metricComparison(props.backlog, previousBacklog, "n", "lower")}
          onClick={() => props.onNavigate("detalle", "KPI")}
        />
        <KpiCard
          index="06"
          label="Eficiencia y calidad"
          value={`${measuredKpis}/31`}
          note="KPI con datos simulados compatibles · resto sin medición"
          accent="kpi"
          onClick={() => props.onNavigate("detalle", "KPI")}
        />
      </section>

      <Executive147 rows={rows} previous={props.previous} expected={periodLength} onNavigate={props.onNavigate}/>
      <Alerts153 rows={rows} previous={props.previous} expected={periodLength} onNavigate={props.onNavigate}/>
      <div className="two-col">
        <Panel
          eyebrow="01 · CUMPLIMIENTO CONTRACTUAL"
          title="Incidencias y peticiones por prioridad"
        >
          <PriorityCompliance rows={rows} />
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Componente / prioridad</th>
                  <th>Objetivo</th>
                  <th>Respuesta en plazo</th>
                  <th>Resolución en plazo</th>
                </tr>
              </thead>
              <tbody>
                {priorities
                  .filter((_, index) => index % 2 === 0)
                  .map((response, index) => {
                    const resolution = priorities[priorities.indexOf(response) + 1];
                    return (
                      <tr key={response.id}>
                        <th>
                          {response.group} <b>P{response.priority}</b>
                        </th>
                        <td>
                          {response.op === ">=" ? "≥" : response.op}
                          {response.target} %
                        </td>
                        <td>
                          <StatusValue
                            result={value(rows, response)}
                            indicator={response}
                            compact
                          />
                        </td>
                        <td>
                          <StatusValue
                            result={value(rows, resolution)}
                            indicator={resolution}
                            compact
                          />
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
          <p className="panel-note">
            Objetivos por prioridad; respuesta y resolución se evalúan por separado.
          </p>
          <button className="drilldown" onClick={() => props.onNavigate("detalle", "ANS")}>
            Ver los 12 controles por prioridad <Icon name="chevron" size={13} />
          </button>
        </Panel>
        <Panel eyebrow="01 · CUMPLIMIENTO CONTRACTUAL" title="Ocho ANS generales">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Indicador</th>
                  <th>Objetivo</th>
                  <th>Resultado</th>
                </tr>
              </thead>
              <tbody>
                {general.map((indicator) => (
                  <tr key={indicator.id}>
                    <th>{indicator.label}</th>
                    <td>{objective(indicator)}</td>
                    <td>
                      <StatusValue result={value(rows, indicator)} indicator={indicator} compact />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button className="drilldown" onClick={() => props.onNavigate("detalle", "ANS")}>
            Consultar ANS generales y contexto <Icon name="chevron" size={13} />
          </button>
        </Panel>
      </div>

      <div className="three-col">
        <Panel eyebrow="02" title="Calidad y experiencia de usuario">
          <MetricList
            items={[
              [catalogName("KPI-12"), formatPct(ratio(rows, "fcr"), 0)],
              [catalogName("KPI-18"), formatPct(ratio(rows, "reopen"))],
              [catalogName("KPI-14"), formatPct(ratio(rows, "abandon"))],
              [catalogName("KPI-26"), formatNumber(sum(rows, "complaints"))],
              [catalogName("KPI-23"), formatPct(ratio(rows, "knowledge"), 0)],
            ]}
          />
          <p className="panel-note">KPI sin umbral contractual adicional.</p>
          <button className="drilldown" onClick={() => props.onNavigate("detalle", "KPI")}>
            Abrir catálogo KPI <Icon name="chevron" size={13} />
          </button>
        </Panel>
        <Panel eyebrow="03" title="Eficiencia operativa">
          <MetricList
            items={[
              [catalogName("KPI-01"), formatNumber(sum(rows, "incidents"))],
              [catalogName("KPI-04"), formatNumber(sum(rows, "requests"))],
              [
                catalogName("KPI-30"),
                `${formatNumber((pair(rows, "resolvehours")[0] / pair(rows, "resolvehours")[1]) * 60, 1)} min`,
              ],
              [catalogName("KPI-28"), formatPct(ratio(rows, "occup"), 0)],
              [catalogName("KPI-29"), formatNumber(rows.at(-1)?.backlog ?? null)],
              [
                catalogName("KPI-31"),
                formatPct(
                  sum(rows, "incidents")
                    ? (sum(rows, "recurring") / sum(rows, "incidents")) * 100
                    : null,
                ),
              ],
            ]}
          />
          <button className="drilldown" onClick={() => props.onNavigate("detalle", "KPI")}>
            Ver cálculo y procedencia <Icon name="chevron" size={13} />
          </button>
        </Panel>
        <Panel eyebrow="04" title="Coordinación operativa · OLA">
          <div className="table-wrap compact-table">
            <table>
              <thead>
                <tr>
                  <th>Prioridad</th>
                  <th>Derivación</th>
                  <th>Aceptación</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3].map((priority) => {
                  const derivation = ola[(priority - 1) * 2],
                    acceptance = ola[(priority - 1) * 2 + 1];
                  return (
                    <tr key={priority}>
                      <th>P{priority}</th>
                      <td>
                        {formatPct(ratio(rows, derivation.id), 0)} · {derivation.time}
                      </td>
                      <td>
                        {formatPct(ratio(rows, acceptance.id), 0)} · {acceptance.time}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="ola-summary">
            <b>Resultado global</b>
            <strong>
              {formatNumber(props.olaNumerator)} / {formatNumber(props.olaDenominator)}
            </strong>
            <span>actuaciones en plazo · sin umbral porcentual adicional</span>
          </div>
          <button className="drilldown ola-link" onClick={() => props.onNavigate("detalle", "OLA")}>
            Consultar los 6 objetivos OLA <Icon name="chevron" size={13} />
          </button>
        </Panel>
      </div>

      <div className="executive-bottom-grid">
        <Panel eyebrow="05" title="Evolución histórica · ANS y satisfacción">
          <button className="chart-button" onClick={() => props.onNavigate("detalle", "ANS")}>
            <EvolutionChart
              data={data.filter((row) => row.year === year)}
              activeMonth={period.end}
            />
          </button>
          <ServiceAccumulatedComparison data={data} />
        </Panel>
        <Panel eyebrow="06" title="Distribución de la actividad">
          <ActivityDistribution
            incidents={sum(rows, "incidents")}
            requests={sum(rows, "requests")}
            onClick={() => props.onNavigate("detalle", "KPI")}
          />
        </Panel>
        <Panel
          eyebrow="07"
          title="Desviaciones y plan de acciones correctivas"
          className="actions-panel"
        >
          <ActionsTable items={props.actions} editable onChange={props.onActionChange} />
        </Panel>
      </div>
      <div className="legend">
        {(["good", "risk", "bad", "na"] as Status[]).map((status) => (
          <span key={status} className={`legend-${status}`}>
            <i />
            {stateLabel[status]}
            {status === "risk" && <small>Cumple · margen ≤2 pp</small>}
          </span>
        ))}
      </div>
    </div>
  );
}

function MetricList({ items }: { items: [string, string][] }) {
  return (
    <div className="metric-list">
      {items.map(([label, value]) => (
        <div key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
    </div>
  );
}

function ActionsTable({
  items,
  editable = false,
  onChange,
}: {
  items: ActionItem[];
  editable?: boolean;
  onChange?: (id: string, field: keyof ActionItem, value: string) => void;
}) {
  if (!items.length)
    return (
      <div className="no-deviations">
        <span>✓</span>
        <div>
          <b>Sin incumplimientos detectados</b>
          <p>No se requieren nuevas acciones correctivas para este periodo.</p>
        </div>
      </div>
    );
  return (
    <div className="table-wrap">
      <table className="action-table">
        <thead>
          <tr>
            <th>Desviación</th>
            <th>Acción correctiva</th>
            <th>Responsable</th>
            <th>Fecha objetivo</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <th>{item.deviation}</th>
              <td>{item.action}</td>
              <td>
                {editable ? (
                  <input
                    aria-label={`Responsable de ${item.deviation}`}
                    value={item.owner}
                    onChange={(event) => onChange?.(item.id, "owner", event.target.value)}
                  />
                ) : (
                  item.owner
                )}
              </td>
              <td>
                {editable ? (
                  <input
                    aria-label={`Fecha de ${item.deviation}`}
                    type="date"
                    value={item.due}
                    onChange={(event) => onChange?.(item.id, "due", event.target.value)}
                  />
                ) : (
                  new Date(`${item.due}T00:00:00`).toLocaleDateString("es-ES")
                )}
              </td>
              <td>
                {editable ? (
                  <select
                    aria-label={`Estado de ${item.deviation}`}
                    value={item.status}
                    onChange={(event) => onChange?.(item.id, "status", event.target.value)}
                  >
                    <option>Abierta</option>
                    <option>En curso</option>
                    <option>Cerrada</option>
                  </select>
                ) : (
                  <span className="action-state">{item.status}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="panel-note">
        Seguimiento en el Comité de Seguimiento. Evaluación de imputabilidad y penalidades por
        separado.
      </p>
    </div>
  );
}

type CatalogStateGroup = "Cumple" | "Riesgo" | "Incumple" | "Pendiente" | "Medido";
type CatalogSortKey = "id" | "name" | "category" | "result" | "status";

const catalogStateGroup = (status: string): CatalogStateGroup => {
  if (status.includes("riesgo") || status.includes("Alerta")) return "Riesgo";
  if (status === "Cumple") return "Cumple";
  if (status === "Incumple") return "Incumple";
  if (status.startsWith("Medido")) return "Medido";
  return "Pendiente";
};
const catalogPolarity = (indicator: CatalogIndicator): "higher" | "lower" | "neutral" => {
  if (indicator.family === "ANS") {
    const operational = ans.find((item) => item.catalogId === indicator.id);
    return operational?.op === "<" ? "lower" : "higher";
  }
  if (indicator.family === "OLA") return "higher";
  if (
    [
      "KPI-13",
      "KPI-14",
      "KPI-16",
      "KPI-17",
      "KPI-18",
      "KPI-20",
      "KPI-26",
      "KPI-29",
      "KPI-30",
      "KPI-31",
    ].includes(indicator.id)
  )
    return "lower";
  if (["KPI-11", "KPI-12", "KPI-21", "KPI-23", "KPI-24", "KPI-25", "KPI-27"].includes(indicator.id))
    return "higher";
  return "neutral";
};
const catalogPriority = (indicator: CatalogIndicator) => {
  const match = `${indicator.id} ${indicator.name}`.match(/\bP([123])\b/);
  return match ? `P${match[1]}` : "General";
};
const catalogDeviation = (rows: DataRow[], indicator: CatalogIndicator) => {
  if (indicator.family !== "ANS") return "No definida";
  const operational = ans.find((item) => item.catalogId === indicator.id);
  const measurement = catalogResult(rows, indicator);
  if (!operational || measurement.numeric == null) return "N/E";
  const deviation = measurement.numeric - operational.target;
  return `${deviation >= 0 ? "+" : ""}${formatNumber(deviation, 1)} pp`;
};
const catalogTrend = (rows: DataRow[], previous: DataRow[], indicator: CatalogIndicator) => {
  const current = catalogResult(rows, indicator).numeric;
  const prior = catalogResult(previous, indicator).numeric;
  if (current == null || prior == null) return { text: "Sin histórico", direction: "none" };
  const delta = current - prior;
  const polarity = catalogPolarity(indicator);
  const assessment =
    delta === 0 || polarity === "neutral"
      ? polarity === "neutral"
        ? "variación operativa"
        : "sin cambio"
      : (polarity === "higher" && delta > 0) || (polarity === "lower" && delta < 0)
        ? "mejora"
        : "empeoramiento";
  const suffix =
    indicator.unit === "%" || indicator.family === "OLA"
      ? " pp"
      : indicator.unit === "n"
        ? ""
        : ` ${indicator.unit.split(" ")[0]}`;
  return {
    text: `${delta > 0 ? "↑ +" : delta < 0 ? "↓ " : "→ "}${formatNumber(delta, 1)}${suffix} · ${assessment}`,
    direction: delta > 0 ? "up" : delta < 0 ? "down" : "flat",
  };
};
const groupMatches = (indicator: CatalogIndicator, group: string) => {
  if (!group) return true;
  if (group === "Incidencias" && indicator.family === "ANS")
    return indicator.id.startsWith("ANS-INC-");
  if (group === "Peticiones" && indicator.family === "ANS")
    return indicator.id.startsWith("ANS-PET-");
  if (group === "ANS-GENERAL")
    return (
      indicator.family === "ANS" && !["Incidencias", "Peticiones"].includes(indicator.category)
    );
  if (group === "OLA-DER") return indicator.family === "OLA" && indicator.id.endsWith("-DER");
  if (group === "OLA-ACE") return indicator.family === "OLA" && indicator.id.endsWith("-ACE");
  if (group === "OLA-ALL") return indicator.family === "OLA";
  return indicator.category === group;
};
const catalogScope = (indicator: CatalogIndicator) =>
  indicator.category === "Incidencias" || indicator.name.includes("Incidencias")
    ? "Incidencias"
    : indicator.category === "Peticiones" || indicator.name.includes("Peticiones")
      ? "Peticiones"
      : "";
const catalogSupportLevel = (indicator: CatalogIndicator) => {
  if (/\bN1\b/.test(indicator.name)) return "N1";
  if (/\bN2\b/.test(indicator.name)) return "N2";
  if (indicator.name.includes("otros niveles")) return "Otros niveles";
  if (/proveedor/i.test(indicator.name)) return "Proveedor externo";
  return "";
};
const catalogChannel = (indicator: CatalogIndicator) => {
  if (indicator.category === "Telefonía" || /llamada|telefón/i.test(indicator.name))
    return "Teléfono";
  if (indicator.name === "Satisfacción por canal") return "Multicanal";
  return "";
};

function IndicatorHistoryChart({
  indicator,
  data,
  year,
}: {
  indicator: CatalogIndicator;
  data: DataRow[];
  year: number;
}) {
  const points = data
    .filter((row) => row.year === year)
    .sort((a, b) => a.month - b.month)
    .map((row) => ({ month: row.month, value: catalogResult([row], indicator).numeric }))
    .filter((point): point is { month: number; value: number } => point.value != null);
  if (!points.length)
    return (
      <div className="history-empty">
        <Icon name="info" />
        <span>Sin mediciones simuladas compatibles para representar la evolución.</span>
      </div>
    );
  const values = points.map((point) => point.value);
  const operational = ans.find((item) => item.catalogId === indicator.id);
  const target = operational?.target;
  const min = Math.min(...values, target ?? Infinity);
  const max = Math.max(...values, target ?? -Infinity);
  const padding = Math.max((max - min) * 0.2, max === min ? Math.max(max * 0.1, 1) : 1);
  const low = Math.max(0, min - padding);
  const high = max + padding;
  const x = (month: number) => 34 + ((month - 1) / 11) * 476;
  const y = (result: number) => 118 - ((result - low) / Math.max(1, high - low)) * 88;
  return (
    <svg
      className="indicator-history-chart"
      viewBox="0 0 540 150"
      role="img"
      aria-label={`Evolución de ${indicator.name}`}
    >
      {[low, (low + high) / 2, high].map((tick, index) => (
        <g key={index}>
          <line x1="34" x2="518" y1={y(tick)} y2={y(tick)} />
          <text x="2" y={y(tick) + 3}>
            {formatNumber(tick, 0)}
          </text>
        </g>
      ))}
      {target != null && (
        <line className="history-target" x1="34" x2="518" y1={y(target)} y2={y(target)} />
      )}
      <polyline points={points.map((point) => `${x(point.month)},${y(point.value)}`).join(" ")} />
      {points.map((point) => (
        <g className="history-point" key={point.month}>
          <circle cx={x(point.month)} cy={y(point.value)} r="4" />
          <text x={x(point.month)} y="140" textAnchor="middle">
            {MONTHS_SHORT[point.month - 1]}
          </text>
          <title>{`${MONTHS[point.month - 1]}: ${formatNumber(point.value, 1)} ${indicator.unit}`}</title>
        </g>
      ))}
    </svg>
  );
}

function AnsReview148({rows,previous,expected,onSelect}:{rows:DataRow[];previous:DataRow[];expected:number;onSelect:(id:string)=>void}){
  const [kind,setKind]=useState("all");
  const [scope,setScope]=useState("all");
  const [sort,setSort]=useState("margin");
  const complete=rows.length===expected&&previous.length===expected;
  const items=ans.map(i=>{
    const catalog=catalogById.get(i.catalogId);
    const current=value(rows,i),prior=complete?value(previous,i):null;
    const valid=current!=null&&Number.isFinite(current);
    const margin=valid?(i.op==="<"?i.target-current:current-i.target):null;
    const status=state(current,i);
    return {i,catalog,current,prior,margin,status,sample:pair(rows,i.id)};
  });
  const selected=items.filter(x=>(kind==="all"||x.status===kind)&&(scope==="all"||(scope==="annual"?!!x.i.annual:scope==="general"?!x.i.priority:x.i.priority===Number(scope)))).sort((a,b)=>sort==="margin"?(a.margin??Infinity)-(b.margin??Infinity):a.i.catalogId.localeCompare(b.i.catalogId,"es"));
  const counts=(s:Status)=>items.filter(x=>x.status===s).length;
  const fmt=(n:number|null)=>n==null||!Number.isFinite(n)?"N/E":formatPct(n);
  const pp=(n:number|null)=>n==null||!Number.isFinite(n)?"N/E":(n>0?"+":"")+formatNumber(n,2)+" pp";
  const download=()=>{
    const quote=(v:unknown)=>'"'+String(v??"").replaceAll('"','""')+'"';
    const headers=["ID","Indicador","Objetivo","Resultado","Estado","Margen favorable (pp)","Anterior","Variación (pp)","Numerador","Denominador original","Referencia"];
    const lines=selected.map(x=>[x.i.catalogId,x.catalog?.name??x.i.label,objective(x.i),fmt(x.current),stateLabel[x.status],pp(x.margin),fmt(x.prior),pp(x.current!=null&&x.prior!=null?x.current-x.prior:null),x.sample[0],x.sample[1],x.catalog?.reference??""]);
    const url=URL.createObjectURL(new Blob(["\uFEFF"+[headers,...lines].map(row=>row.map(quote).join(";")).join("\n")],{type:"text/csv;charset=utf-8"}));
    const link=document.createElement("a");link.href=url;link.download="cmis_ans_revision.csv";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  return <section className="panel ans148"><header className="panel-header"><span>CAM-148 · REVISIÓN CONTRACTUAL</span><h2>Análisis de ANS/SLA y margen respecto al objetivo</h2></header>
    <div className="ans148-body"><div className="ans148-stats">{(["good","risk","bad","na"] as Status[]).map(s=><button type="button" key={s} onClick={()=>setKind(kind===s?"all":s)} aria-pressed={kind===s}><strong>{counts(s)}</strong><span>{stateLabel[s]}</span></button>)}</div>
    <div className="ans148-filters"><label>Estado <select value={kind} onChange={e=>setKind(e.target.value)}><option value="all">Todos</option>{(["good","risk","bad","na"] as Status[]).map(s=><option key={s} value={s}>{stateLabel[s]}</option>)}</select></label><label>Ámbito <select value={scope} onChange={e=>setScope(e.target.value)}><option value="all">Todos</option><option value="1">P1</option><option value="2">P2</option><option value="3">P3</option><option value="general">Generales</option><option value="annual">Anual</option></select></label><label>Orden <select value={sort} onChange={e=>setSort(e.target.value)}><option value="margin">Menor margen primero</option><option value="id">Identificador</option></select></label><button type="button" onClick={()=>{setKind("all");setScope("all");setSort("margin")}}>Limpiar</button><button type="button" onClick={download} disabled={!selected.length} className="ui-action182 ui-secondary182">Exportar selección</button></div>
    <p className="panel-note">{selected.length} de {items.length} ANS · {complete?"Comparación entre periodos completos":"Comparación anterior no disponible: periodos incompletos"}. Margen positivo favorable; en objetivos estrictos, cero no acredita cumplimiento.</p>
    <div className="table-wrap"><table><thead><tr><th>Indicador / referencia</th><th>Objetivo</th><th>Resultado</th><th>Estado</th><th>Margen</th><th>Anterior</th><th>Variación</th><th>Muestra n/d</th></tr></thead><tbody>{selected.map(x=><tr key={x.i.catalogId}><th><button className="ans148-link" type="button" onClick={()=>onSelect(x.i.catalogId)}>{x.i.catalogId} · {x.catalog?.name??x.i.label}</button><small>{x.catalog?.reference}</small></th><td>{objective(x.i)}</td><td>{fmt(x.current)}</td><td>{stateLabel[x.status]}</td><td>{pp(x.margin)}</td><td>{fmt(x.prior)}</td><td>{pp(x.current!=null&&x.prior!=null?x.current-x.prior:null)}</td><td>{x.i.annual?"Anual · ":""}{formatNumber(x.sample[0])} / {formatNumber(x.sample[1])}</td></tr>)}</tbody></table></div>
    {!selected.length&&<p>No hay indicadores para los filtros seleccionados.</p>}
    <p className="panel-note">La muestra refleja los acumulados originales de numerador y denominador, no una nueva fórmula. La rotación conserva su cálculo anual. Las alertas preventivas mantienen el margen existente de 2 pp. Datos simulados, sin certificación ni penalización automática.</p></div></section>;
}
function OlaReview149({rows,previous,expected,onSelect}:{rows:DataRow[];previous:DataRow[];expected:number;onSelect:(id:string)=>void}){
  const [priority,setPriority]=useState("all");
  const [phase,setPhase]=useState("all");
  const [availability,setAvailability]=useState("all");
  const complete=rows.length===expected&&previous.length===expected;
  const items=ola.map(i=>{
    const [n,d]=pair(rows,i.id),[pn,pd]=pair(previous,i.id);
    const valid=d>0&&n>=0&&n<=d&&Number.isFinite(n)&&Number.isFinite(d);
    const priorValid=complete&&pd>0&&pn>=0&&pn<=pd&&Number.isFinite(pn)&&Number.isFinite(pd);
    return {i,catalog:catalogById.get(i.catalogId),n,d,valid,rate:valid?n/d*100:null,prior:priorValid?pn/pd*100:null,out:valid?d-n:null,p:i.catalogId.slice(4,6),phase:i.catalogId.endsWith("DER")?"DER":"ACE"};
  });
  const selected=items.filter(x=>(priority==="all"||x.p===priority)&&(phase==="all"||x.phase===phase)&&(availability==="all"||(availability==="outside"?x.out!=null&&x.out>0:availability==="measured"?x.valid:!x.valid)));
  const aggregate=(list:typeof items)=>{const v=list.filter(x=>x.valid),n=v.reduce((s,x)=>s+x.n,0),d=v.reduce((s,x)=>s+x.d,0);return {n,d,out:d-n,rate:d?n/d*100:null,coverage:v.length,total:list.length};};
  const all=aggregate(items);
  const pp=(n:number|null)=>n==null?"N/E":(n>0?"+":"")+formatNumber(n,2)+" pp";
  const download=()=>{const q=(v:unknown)=>'"'+String(v??"").replaceAll('"','""')+'"';const lines=[["ID","Objetivo temporal","En plazo","Total evaluado","Fuera de plazo","Resultado","Anterior","Variación","Referencia"],...selected.map(x=>[x.i.catalogId,x.i.time,x.valid?x.n:"N/E",x.valid?x.d:"N/E",x.out??"N/E",formatPct(x.rate),formatPct(x.prior),pp(x.rate!=null&&x.prior!=null?x.rate-x.prior:null),x.catalog?.reference??""])];const url=URL.createObjectURL(new Blob(["\uFEFF"+lines.map(r=>r.map(q).join(";")).join("\n")],{type:"text/csv;charset=utf-8"}));const link=document.createElement("a");link.href=url;link.download="cmis_ola_revision.csv";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
  return <section className="panel ola149"><header className="panel-header"><span>CAM-149 · COORDINACIÓN OPERATIVA</span><h2>Derivación y aceptación · análisis de los seis OLA</h2></header><div className="ans148-body">
    <div className="ans148-stats"><div><strong>{all.coverage}/{all.total}</strong><span>Objetivos con medición</span></div><div><strong>{formatNumber(all.n)}</strong><span>Actuaciones en plazo</span></div><div><strong>{all.coverage?formatNumber(all.out):"N/E"}</strong><span>Fuera de plazo</span></div><div><strong>{formatPct(all.rate)}</strong><span>Resultado ponderado</span></div></div>
    <div className="ola149-grid">{["P1","P2","P3"].map(p=><button type="button" key={p} aria-pressed={priority===p} onClick={()=>setPriority(priority===p?"all":p)}><b>{p}</b>{["DER","ACE"].map(f=>{const x=items.find(i=>i.p===p&&i.phase===f);return <span key={f}>{f==="DER"?"Derivación":"Aceptación"} · {formatPct(x?.rate??null)} <small>{x?.i.time}</small></span>})}</button>)}</div>
    <div className="ans148-filters"><label>Prioridad <select value={priority} onChange={e=>setPriority(e.target.value)}><option value="all">Todas</option><option>P1</option><option>P2</option><option>P3</option></select></label><label>Proceso <select value={phase} onChange={e=>setPhase(e.target.value)}><option value="all">Todos</option><option value="DER">Derivación</option><option value="ACE">Aceptación</option></select></label><label>Medición <select value={availability} onChange={e=>setAvailability(e.target.value)}><option value="all">Todas</option><option value="outside">Con actuaciones fuera de plazo</option><option value="measured">Medidos</option><option value="missing">Sin muestra válida</option></select></label><button type="button" onClick={()=>{setPriority("all");setPhase("all");setAvailability("all")}}>Limpiar</button><button type="button" onClick={download} disabled={!selected.length} className="ui-action182 ui-secondary182">Exportar selección</button></div>
    <p className="panel-note">{selected.length} de 6 objetivos · {complete?"Comparación entre periodos completos":"Comparación anterior no disponible: periodos incompletos"}.</p>
    <div className="table-wrap"><table><thead><tr><th>Objetivo / referencia</th><th>Plazo</th><th>En plazo / total</th><th>Fuera de plazo</th><th>Resultado</th><th>Anterior</th><th>Variación</th></tr></thead><tbody>{selected.map(x=><tr key={x.i.catalogId}><th><button className="ans148-link" type="button" onClick={()=>onSelect(x.i.catalogId)}>{x.i.catalogId} · {x.catalog?.name??x.i.label}</button><small>{x.catalog?.reference}</small></th><td>{x.i.time}</td><td>{x.valid?formatNumber(x.n)+" / "+formatNumber(x.d):"N/E"}</td><td>{formatNumber(x.out)}</td><td>{formatPct(x.rate)}</td><td>{formatPct(x.prior)}</td><td>{pp(x.rate!=null&&x.prior!=null?x.rate-x.prior:null)}</td></tr>)}</tbody></table></div>
    {!selected.length&&<p>No hay objetivos para los filtros seleccionados.</p>}
    <p className="panel-note">El agregado suma actuaciones en plazo y muestras válidas, sin promediar porcentajes. Una misma solicitud puede generar varias actuaciones. Los plazos OLA son objetivos operativos propuestos pendientes de validación; no se añade umbral porcentual ni se califican como incumplimientos contractuales. Datos simulados.</p>
  </div></section>;
}
function KpiReview150({rows,previous,expected,onSelect}:{rows:DataRow[];previous:DataRow[];expected:number;onSelect:(id:string)=>void}){
  const [perspective,setPerspective]=useState("all");
  const [coverage,setCoverage]=useState("all");
  const [query,setQuery]=useState("");
  const [movement,setMovement]=useState("all");
  const [order,setOrder]=useState("id");
  const complete=rows.length===expected&&previous.length===expected;
  const groups=[["activity","Actividad y carga"],["quality","Calidad y experiencia"],["efficiency","Eficiencia y resolución"],["knowledge","Conocimiento y evolución"]] as const;
  const classify=(c:string)=>["Actividad","Incidencias","Peticiones"].includes(c)?"activity":["Calidad","Telefonía","Experiencia"].includes(c)?"quality":["Resolución","Eficiencia"].includes(c)?"efficiency":"knowledge";
  const valid=(n:number|null)=>n!=null&&Number.isFinite(n);
  const items=CMIS_CATALOG.filter(i=>i.family==="KPI").map(i=>{
    const current=catalogResult(rows,i),prior=catalogResult(previous,i);
    const measured=valid(current.numeric),comparable=complete&&measured&&valid(prior.numeric);
    const delta=comparable?current.numeric!-prior.numeric!:null;
    return {i,current,prior,measured,comparable,delta,p:classify(i.category)};
  });
  const selected=items.filter(x=>(perspective==="all"||x.p===perspective)&&(coverage==="all"||(coverage==="measured"?x.measured:!x.measured))&&(!query.trim()||[x.i.id,x.i.name,x.i.category,x.i.source].join(" ").toLocaleLowerCase("es").includes(query.trim().toLocaleLowerCase("es")))&&(movement==="all"||(movement==="up"?x.delta!=null&&x.delta>0:movement==="down"?x.delta!=null&&x.delta<0:movement==="equal"?x.delta===0:!x.comparable))).sort((a,b)=>order==="name"?a.i.name.localeCompare(b.i.name,"es"):order==="coverage"?Number(a.measured)-Number(b.measured)||a.i.id.localeCompare(b.i.id):a.i.id.localeCompare(b.i.id));
  const measured=items.filter(x=>x.measured).length;
  const change=(x:typeof items[number])=>x.delta==null?"N/E":(x.delta>0?"+":"")+formatNumber(x.delta,2)+" "+(x.i.unit==="%"?"pp":x.i.unit);
  const download=()=>{const q=(v:unknown)=>'"'+String(v??"").replaceAll('"','""')+'"';const lines=[["ID","Indicador","Perspectiva","Categoría","Unidad","Resultado","Anterior","Variación","Cobertura","Fuente","Referencia"],...selected.map(x=>[x.i.id,x.i.name,groups.find(g=>g[0]===x.p)?.[1],x.i.category,x.i.unit,x.measured?x.current.result:"N/E",complete&&valid(x.prior.numeric)?x.prior.result:"N/E",change(x),x.measured?"Medido":"Sin medición",x.i.source,x.i.reference])];const url=URL.createObjectURL(new Blob(["\uFEFF"+lines.map(r=>r.map(q).join(";")).join("\n")],{type:"text/csv;charset=utf-8"}));const link=document.createElement("a");link.href=url;link.download="cmis_kpi_revision.csv";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
  return <section className="panel kpi150"><header className="panel-header"><span>CAM-150 · MÉTRICAS DE GESTIÓN</span><h2>Cobertura, perspectivas y evolución de los 31 KPI</h2></header><div className="ans148-body">
    <div className="ans148-stats"><button type="button" aria-pressed={coverage==="measured"} onClick={()=>setCoverage(coverage==="measured"?"all":"measured")}><strong>{measured}/{items.length}</strong><span>Indicadores medidos</span></button><button type="button" aria-pressed={coverage==="missing"} onClick={()=>setCoverage(coverage==="missing"?"all":"missing")}><strong>{items.length-measured}</strong><span>Sin medición</span></button><div><strong>{items.filter(x=>x.comparable).length}</strong><span>Comparables</span></div><div><strong>{formatPct(measured/items.length*100)}</strong><span>Cobertura del catálogo</span></div></div>
    <div className="kpi150-grid">{groups.map(([id,label])=>{const g=items.filter(x=>x.p===id),n=g.filter(x=>x.measured).length;return <button type="button" key={id} aria-pressed={perspective===id} onClick={()=>setPerspective(perspective===id?"all":id)}><b>{label}</b><strong>{n}/{g.length}</strong><div className="exec147-track" aria-hidden="true"><i style={{width:100*n/g.length+"%"}}/></div><small>{g.length-n} sin medición</small></button>})}</div>
    <div className="ans148-filters"><label>Buscar <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ID, nombre, categoría o fuente"/></label><label>Perspectiva <select value={perspective} onChange={e=>setPerspective(e.target.value)}><option value="all">Todas</option>{groups.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label><label>Cobertura <select value={coverage} onChange={e=>setCoverage(e.target.value)}><option value="all">Todos</option><option value="measured">Medidos</option><option value="missing">Sin medición</option></select></label><label>Variación <select value={movement} onChange={e=>setMovement(e.target.value)}><option value="all">Todas</option><option value="up">Aumento</option><option value="down">Descenso</option><option value="equal">Sin cambio</option><option value="na">No comparable</option></select></label><label>Orden <select value={order} onChange={e=>setOrder(e.target.value)}><option value="id">Identificador</option><option value="name">Denominación</option><option value="coverage">Sin medición primero</option></select></label><button type="button" onClick={()=>{setPerspective("all");setCoverage("all");setQuery("");setMovement("all");setOrder("id")}}>Limpiar</button><button type="button" onClick={download} disabled={!selected.length} className="ui-action182 ui-secondary182">Exportar selección</button></div>
    <p className="panel-note">{selected.length} de {items.length} KPI · {complete?"Comparación entre periodos completos":"Comparación anterior no disponible: periodos incompletos"}.</p>
    <div className="table-wrap"><table><thead><tr><th>Indicador / referencia</th><th>Categoría</th><th>Unidad</th><th>Resultado</th><th>Anterior</th><th>Variación</th><th>Medición</th></tr></thead><tbody>{selected.map(x=><tr key={x.i.id}><th><button className="ans148-link" type="button" onClick={()=>onSelect(x.i.id)}>{x.i.id} · {x.i.name}</button><small>{x.i.reference}</small></th><td>{x.i.category}</td><td>{x.i.unit}</td><td>{x.measured?x.current.result:"N/E"}</td><td>{complete&&valid(x.prior.numeric)?x.prior.result:"N/E"}</td><td>{change(x)}</td><td>{x.measured?"Medido":"Sin medición"}</td></tr>)}</tbody></table></div>
    {!selected.length&&<p>No hay KPI para los filtros seleccionados.</p>}
    <p className="panel-note">Las perspectivas son agrupaciones de presentación y no sustituyen las categorías del catálogo. La variación es descriptiva, no una valoración de cumplimiento. Se conservan las unidades y fórmulas originales. Sin nuevos objetivos numéricos; datos simulados.</p>
  </div></section>;
}
function History152({data,family,onSelect}:{data:DataRow[];family:"ANS"|"OLA"|"KPI";onSelect:(id:string)=>void}){
 const options=CMIS_CATALOG.filter(i=>i.family===family);
 const [id,setId]=useState(options[0].id);
 const [frequency,setFrequency]=useState(1);
 const [exercise,setExercise]=useState("both");
 const indicator=options.find(i=>i.id===id)??options[0];
 const annual=!!ans.find(i=>i.catalogId===indicator.id)?.annual;
 const step=annual?12:frequency;
 const years=exercise==="both"?[2027,2028]:[Number(exercise)];
 const slots=Array.from({length:12/step},(_,i)=>({start:i*step+1,end:(i+1)*step,label:step===1?MONTHS_SHORT[i]:step===3?"T"+(i+1):step===6?"S"+(i+1):"Anual"}));
 const series=years.map(year=>({year,points:slots.map(slot=>{
   const r=data.filter(x=>x.year===year&&x.month>=slot.start&&x.month<=slot.end).sort((a,b)=>a.month-b.month);
   const full=new Set(r.map(x=>x.month)).size===step&&r.length===step;
   const result=catalogResult(r,indicator);
   const valid=full&&result.numeric!=null&&Number.isFinite(result.numeric);
   return {...slot,months:r.length,value:valid?result.numeric:null,result:valid?result.result:"N/E",status:!full?"Periodo incompleto":result.status};
 })}));
 const points=series.flatMap(s=>s.points),valid=points.filter(p=>p.value!=null);
 const operational=ans.find(i=>i.catalogId===indicator.id);
 const target=operational?.target;
 const values=valid.map(p=>p.value!);
 if(target!=null)values.push(target);
 const low=values.length?Math.min(...values):0,high=values.length?Math.max(...values):1;
 const pad=Math.max((high-low)*.12,Math.abs(high)*.015,.1);
 const min=low-pad,max=high+pad;
 const x=(i:number)=>slots.length===1?345:60+i*570/(slots.length-1);
 const y=(v:number)=>180-(v-min)/(max-min)*145;
 const colors=["#276b9a","#087b78"];
 const deltas=slots.map((s,i)=>{const a=series.find(s=>s.year===2027)?.points[i].value,b=series.find(s=>s.year===2028)?.points[i].value;return a!=null&&b!=null?b-a:null;});
 const unit=indicator.unit==="%"?"pp":indicator.unit;
 const deltaText=(v:number|null)=>v==null?"N/E":(v>0?"+":"")+formatNumber(v,2)+" "+unit;
 const failures=points.filter(p=>p.status==="Incumple"&&p.value!=null).length;
 const download=()=>{const q=(v:unknown)=>'"'+String(v??"").replaceAll('"','""')+'"';const lines=[["Indicador","Ejercicio","Periodo","Meses disponibles","Meses esperados","Resultado","Estado"],...series.flatMap(s=>s.points.map(p=>[indicator.id,s.year,p.label,p.months,step,p.result,p.status]))];const url=URL.createObjectURL(new Blob(["\uFEFF"+lines.map(r=>r.map(q).join(";")).join("\n")],{type:"text/csv;charset=utf-8"}));const link=document.createElement("a");link.href=url;link.download="cmis_historico_"+indicator.id+".csv";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 return <section className="panel history152"><header className="panel-header"><span>CAM-152 · HISTÓRICO Y TENDENCIAS</span><h2>Evolución temporal y comparación de ejercicios</h2></header><div className="ans148-body">
 <div className="ans148-filters"><label>Indicador <select value={indicator.id} onChange={e=>setId(e.target.value)}>{options.map(i=><option key={i.id} value={i.id}>{i.id} · {i.name}</option>)}</select></label><label>Periodicidad <select value={step} disabled={annual} onChange={e=>setFrequency(Number(e.target.value))}><option value={1}>Mensual</option><option value={3}>Trimestral</option><option value={6}>Semestral</option><option value={12}>Anual</option></select></label><label>Ejercicio <select value={exercise} onChange={e=>setExercise(e.target.value)}><option value="both">2027 y 2028</option><option>2027</option><option>2028</option></select></label><button type="button" onClick={()=>onSelect(indicator.id)}>Ficha del indicador</button><button type="button" onClick={download} className="ui-action182 ui-secondary182">Exportar histórico</button></div>
 <div className="history152-stats"><span><b>{valid.length}/{points.length}</b> periodos medidos</span><span><b>{points.length-valid.length}</b> sin resultado comparable</span>{family==="ANS"&&<span><b>{failures}</b> periodos con incumplimiento</span>}<span><b>{deltas.filter(x=>x!=null).length}</b> comparaciones interanuales</span></div>
 {annual&&<p className="panel-note">Indicador anual: no se calcula ni representa como mensual.</p>}
 <div className="history152-chart" role="img" aria-label={"Evolución de "+indicator.name+" por ejercicio; valores detallados en la tabla siguiente"}><svg viewBox="0 0 680 225" width="100%" aria-hidden="true">
 {Array.from({length:5},(_,i)=>{const v=min+(max-min)*i/4;return <g key={i}><line x1="60" x2="630" y1={y(v)} y2={y(v)} stroke="#dbe4ed"/><text x="54" y={y(v)+4} textAnchor="end" fontSize="10" fill="#53677a">{formatNumber(v,1)}</text></g>})}
 {target!=null&&<g><line x1="60" x2="630" y1={y(target)} y2={y(target)} stroke="#a16b20" strokeDasharray="5 4"/><text x="635" y={y(target)+4} fontSize="10" fill="#a16b20">Meta</text></g>}
 {series.map((s,si)=><g key={s.year}>{s.points.map((p,i)=>{const next=s.points[i+1];return p.value!=null?<g key={i}>{next?.value!=null&&<line x1={x(i)} x2={x(i+1)} y1={y(p.value)} y2={y(next.value)} stroke={colors[si]} strokeWidth="2.5"/>}<circle cx={x(i)} cy={y(p.value)} r="3.5" fill={colors[si]}><title>{s.year+" "+p.label+": "+p.result}</title></circle></g>:null})}</g>)}
 {slots.map((s,i)=><text key={i} x={x(i)} y="202" textAnchor="middle" fontSize="10" fill="#53677a">{s.label}</text>)}</svg></div>
 <div className="history152-legend">{series.map((s,i)=><span key={s.year}><i style={{background:colors[i]}}/>{s.year}</span>)}{target!=null&&<span>Objetivo ANS: {objective(operational!)}</span>}</div>
 {!valid.length&&<p>No existen mediciones comparables para la selección.</p>}
 <div className="table-wrap"><table><thead><tr><th>Periodo</th>{series.map(s=><th key={s.year}>{s.year} · Resultado y estado</th>)}{years.length===2&&<th>Variación 2028 − 2027</th>}</tr></thead><tbody>{slots.map((s,i)=><tr key={s.label}><th>{s.label}</th>{series.map(z=>{const p=z.points[i];return <td key={z.year}><b>{p.result}</b><small>{p.status} · {p.months}/{step} meses</small></td>})}{years.length===2&&<td>{deltaText(deltas[i])}</td>}</tr>)}</tbody></table></div>
 <p className="panel-note">Se utilizan las fórmulas originales sobre cada periodo completo; no se promedian porcentajes. Los huecos no se representan como cero ni se unen con líneas. Comparaciones descriptivas sin nuevos umbrales OLA/KPI. Datos simulados.</p></div></section>;
}
function Detail({
  rows,
  previous,
  year,
  periodEnd,
  data,
  actions,
  breaches,
  initialFamily,
  expectedMonths,
}: {
  rows: DataRow[];
  previous: DataRow[];
  year: number;
  periodEnd: number;
  data: DataRow[];
  opened: number;
  closed: number;
  actions: ActionItem[];
  breaches: BreachRecord[];
  initialFamily: "ANS" | "OLA" | "KPI";
  expectedMonths: number;
}) {
  const [family, setFamily] = useState<"ANS" | "OLA" | "KPI">(initialFamily);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("");
  const [origin, setOrigin] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [scope, setScope] = useState("");
  const [supportLevel, setSupportLevel] = useState("");
  const [channel, setChannel] = useState("");
  const [group, setGroup] = useState("");
  const [sortKey, setSortKey] = useState<CatalogSortKey>("id");
  const [sortAscending, setSortAscending] = useState(true);
  const [selectedId, setSelectedId] = useState(
    CMIS_CATALOG.find((indicator) => indicator.family === initialFamily)?.id ?? "ANS-INC-P1-R",
  );

  const familyCatalog = CMIS_CATALOG.filter((indicator) => indicator.family === family);
  const categories = [...new Set(familyCatalog.map((indicator) => indicator.category))].sort(
    (a, b) => a.localeCompare(b, "es"),
  );
  const normalizedSearch = search.trim().toLocaleLowerCase("es");
  const filtered = familyCatalog
    .filter(
      (indicator) =>
        (!normalizedSearch ||
          `${indicator.id} ${indicator.name} ${indicator.category} ${indicator.provenance}`
            .toLocaleLowerCase("es")
            .includes(normalizedSearch)) &&
        (!category || indicator.category === category) &&
        (!priority || catalogPriority(indicator) === priority) &&
        (!origin || indicator.origin === origin) &&
        (!statusFilter ||
          catalogStateGroup(catalogResult(rows, indicator).status) === statusFilter) &&
        (!scope || catalogScope(indicator) === scope) &&
        (!supportLevel || catalogSupportLevel(indicator) === supportLevel) &&
        (!channel || catalogChannel(indicator) === channel) &&
        groupMatches(indicator, group),
    )
    .sort((a, b) => {
      const aMeasurement = catalogResult(rows, a);
      const bMeasurement = catalogResult(rows, b);
      const values: Record<CatalogSortKey, [string | number, string | number]> = {
        id: [a.id, b.id],
        name: [a.name, b.name],
        category: [a.category, b.category],
        result: [
          aMeasurement.numeric ?? Number.POSITIVE_INFINITY,
          bMeasurement.numeric ?? Number.POSITIVE_INFINITY,
        ],
        status: [aMeasurement.status, bMeasurement.status],
      };
      const [first, second] = values[sortKey];
      const comparison =
        typeof first === "number" && typeof second === "number"
          ? first - second
          : String(first).localeCompare(String(second), "es");
      return sortAscending ? comparison : -comparison;
    });
  const selected = catalogById.get(selectedId) ?? familyCatalog[0];
  const selectedMeasurement = selected ? catalogResult(rows, selected) : null;
  const selectedTrend = selected ? catalogTrend(rows, previous, selected) : null;
  const selectedActionIds =
    selected?.id === "ANS-TEL"
      ? ["tel"]
      : selected?.id === "ANS-REG"
        ? ["reg"]
        : selected?.id.endsWith("P3-S")
          ? ["p3res"]
          : [];
  const selectedActions = actions.filter((action) => selectedActionIds.includes(action.id));
  const selectedBreaches = breaches.filter((breach) => breach.indicatorId === selected?.id);
  const familyGroups =
    family === "ANS"
      ? [
          ["Incidencias", "Incidencias", 6],
          ["Peticiones", "Peticiones", 6],
          ["Controles generales", "ANS-GENERAL", 8],
        ]
      : family === "OLA"
        ? [
            ["Derivación", "OLA-DER", 3],
            ["Aceptación", "OLA-ACE", 3],
            ["Pendientes de validación", "OLA-ALL", 6],
          ]
        : [
            ["Actividad", "Actividad", 6],
            ["Resolución", "Resolución", 5],
            ["Incidencias", "Incidencias", 4],
            ["Peticiones", "Peticiones", 4],
            ["Eficiencia", "Eficiencia", 3],
            ["Telefonía", "Telefonía", 2],
            ["Calidad", "Calidad", 2],
            ["Experiencia de usuario", "Experiencia", 2],
            ["Evolución del servicio", "Evolución", 2],
            ["Gestión del conocimiento", "Conocimiento", 1],
          ];
  const setFamilyTab = (next: "ANS" | "OLA" | "KPI") => {
    setFamily(next);
    setCategory("");
    setPriority("");
    setOrigin("");
    setStatusFilter("");
    setScope("");
    setSupportLevel("");
    setChannel("");
    setGroup("");
    setSelectedId(CMIS_CATALOG.find((indicator) => indicator.family === next)?.id ?? "");
  };
  const resetFilters = () => {
    setSearch("");
    setCategory("");
    setPriority("");
    setOrigin("");
    setStatusFilter("");
    setScope("");
    setSupportLevel("");
    setChannel("");
    setGroup("");
    setSortKey("id");
    setSortAscending(true);
  };
  const changeSort = (key: CatalogSortKey) => {
    if (sortKey === key) setSortAscending((current) => !current);
    else {
      setSortKey(key);
      setSortAscending(true);
    }
  };
  const exportFiltered = () => {
    const escape = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`;
    const headers = [
      "Identificador",
      "Denominación",
      "Categoría",
      "Objetivo",
      "Resultado",
      "Desviación",
      "Tendencia",
      "Estado",
      "Procedencia",
      "Unidad",
      "Cálculo",
      "Fuente",
      "Periodicidad",
      "Responsable",
    ];
    const lines = filtered.map((indicator) => {
      const measurement = catalogResult(rows, indicator);
      return [
        indicator.id,
        indicator.name,
        indicator.category,
        indicator.objective,
        measurement.result,
        catalogDeviation(rows, indicator),
        catalogTrend(rows, previous, indicator).text,
        measurement.status,
        indicator.provenance,
        indicator.unit,
        indicator.calculation,
        indicator.source,
        indicator.periodicity,
        indicator.responsible,
      ]
        .map(escape)
        .join(";");
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([`\uFEFF${headers.map(escape).join(";")}\n${lines.join("\n")}`], {
        type: "text/csv;charset=utf-8",
      }),
    );
    link.download = `cmis_catalogo_${family.toLowerCase()}_${year}_${periodEnd}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className={`detail-view detail-family-${family.toLowerCase()}`}>
      <div className="section-intro detail-intro">
        <div>
          <span>CMIS · ANEXO 06</span>
          <h2>Detalle de indicadores</h2>
          <p>Catálogo interactivo, resultados simulados y trazabilidad de los 57 elementos.</p>
        </div>
        <div className="measurement-counts">
          <span>
            <b>20</b>ANS/SLA
          </span>
          <span>
            <b>6</b>OLA
          </span>
          <span>
            <b>31</b>KPI y métricas
          </span>
        </div>
      </div>

      <nav className="indicator-tabs" aria-label="Familias de indicadores">
        {[
          ["ANS", "ANS/SLA contractuales", 20],
          ["OLA", "OLA operativos", 6],
          ["KPI", "KPI y métricas adicionales", 31],
        ].map(([id, label, count]) => (
          <button
            key={id}
            className={family === id ? "active" : ""}
            onClick={() => setFamilyTab(id as "ANS" | "OLA" | "KPI")}
          >
            <span>{id}</span>
            <b>{label}</b>
            <small>{count} elementos</small>
          </button>
        ))}
      </nav>

      {family==="ANS"&&<AnsReview148 rows={rows} previous={previous} expected={expectedMonths} onSelect={id=>{resetFilters();setSelectedId(id);}}/>}
      {family==="OLA"&&<OlaReview149 rows={rows} previous={previous} expected={expectedMonths} onSelect={id=>{resetFilters();setSelectedId(id);}}/>}
      {family==="KPI"&&<KpiReview150 rows={rows} previous={previous} expected={expectedMonths} onSelect={id=>{resetFilters();setSelectedId(id);}}/>}
      <History152 key={family} data={data} family={family} onSelect={id=>{resetFilters();setSelectedId(id);}}/>
      <section className="group-cards">
        {familyGroups.map(([label, value, count], index) => (
          <button
            key={`${label}-${index}`}
            className={group === value && value ? "active" : ""}
            onClick={() => setGroup(group === value ? "" : String(value))}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <b>{label}</b>
            <strong>{count}</strong>
          </button>
        ))}
      </section>

      {family !== "ANS" && (
        <div className="validation-banner">
          <Icon name="info" />
          <span>
            {family === "OLA"
              ? "Los seis OLA son objetivos operativos propuestos y pendientes de validación durante la transición. Su desviación no constituye incumplimiento contractual."
              : "Los KPI se miden para análisis y tendencia. El Anexo 06 no asigna metas numéricas sin respaldo; un resultado medido no implica cumplimiento contractual."}
          </span>
        </div>
      )}

      <Panel
        eyebrow={`${family} · ${filtered.length} ELEMENTOS VISIBLES`}
        title="Listado de indicadores"
      >
        <div className="indicator-filterbar">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar por ID, denominación, categoría o procedencia…"
            aria-label="Buscar indicadores"
          />
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filtrar por categoría"
          >
            <option value="">Todas las categorías</option>
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <select
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            aria-label="Filtrar por prioridad"
          >
            <option value="">Todas las prioridades</option>
            <option>P1</option>
            <option>P2</option>
            <option>P3</option>
            <option>General</option>
          </select>
          <select
            value={origin}
            onChange={(event) => setOrigin(event.target.value)}
            aria-label="Filtrar por procedencia"
          >
            <option value="">Todas las procedencias</option>
            <option value="PPT">PPT</option>
            <option value="Adjudicatario">Adjudicatario</option>
            <option value="Transición">Modelo TO-BE</option>
            <option value="Mixta">Procedencia mixta</option>
          </select>
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filtrar por estado"
          >
            <option value="">Todos los estados</option>
            <option>Cumple</option>
            <option value="Riesgo">Alerta preventiva</option>
            <option>Incumple</option>
            <option value="Pendiente">Pendiente / sin medición</option>
            <option>Medido</option>
          </select>
          <select
            value={scope}
            onChange={(event) => setScope(event.target.value)}
            aria-label="Filtrar por tipo de solicitud"
            disabled={family === "OLA"}
          >
            <option value="">
              {family === "OLA" ? "Tipo de solicitud no aplicable" : "Incidencias y peticiones"}
            </option>
            <option>Incidencias</option>
            <option>Peticiones</option>
          </select>
          <select
            value={supportLevel}
            onChange={(event) => setSupportLevel(event.target.value)}
            aria-label="Filtrar por nivel de soporte"
            disabled={family === "OLA"}
          >
            <option value="">
              {family === "OLA" ? "Nivel de soporte no aplicable" : "Todos los niveles"}
            </option>
            <option>N1</option>
            <option>N2</option>
            <option>Otros niveles</option>
            <option>Proveedor externo</option>
          </select>
          <select
            value={channel}
            onChange={(event) => setChannel(event.target.value)}
            aria-label="Filtrar por canal"
            disabled={family === "OLA"}
          >
            <option value="">
              {family === "OLA" ? "Canal no aplicable" : "Todos los canales aplicables"}
            </option>
            <option>Teléfono</option>
            <option>Multicanal</option>
          </select>
          <button onClick={resetFilters}>Restablecer</button>
          <button className="export-filtered" onClick={exportFiltered}>
            <Icon name="download" />
            Exportar CSV
          </button>
        </div>
        <div className="measurement-state-legend" aria-label="Tratamiento de estados de medición">
          <span className="legend-good">
            <i />
            Objetivo cumplido
          </span>
          <span className="legend-bad">
            <i />
            Objetivo incumplido
          </span>
          <span className="legend-risk">
            <i />
            Alerta preventiva
          </span>
          <span className="legend-na">
            <i />
            Sin medición
          </span>
          <span className="legend-na">
            <i />
            No aplicable
          </span>
          <span className="legend-pending">
            <i />
            Pendiente de validación
          </span>
          <span className="legend-na">
            <i />
            Muestra insuficiente solo si existe criterio
          </span>
        </div>
        <div className="table-wrap indicator-list-wrap">
          <table className="indicator-list">
            <thead>
              <tr>
                {[
                  ["id", "Identificador"],
                  ["name", "Denominación"],
                  ["category", "Categoría"],
                ].map(([key, label]) => (
                  <th key={key}>
                    <button onClick={() => changeSort(key as CatalogSortKey)}>
                      {label}
                      {sortKey === key ? (sortAscending ? " ↑" : " ↓") : ""}
                    </button>
                  </th>
                ))}
                <th>Objetivo</th>
                <th>
                  <button onClick={() => changeSort("result")}>
                    Resultado{sortKey === "result" ? (sortAscending ? " ↑" : " ↓") : ""}
                  </button>
                </th>
                <th>Desviación</th>
                <th>Tendencia</th>
                <th>
                  <button onClick={() => changeSort("status")}>
                    Estado{sortKey === "status" ? (sortAscending ? " ↑" : " ↓") : ""}
                  </button>
                </th>
                <th>Detalle</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((indicator) => {
                const measurement = catalogResult(rows, indicator);
                const stateGroup = catalogStateGroup(measurement.status);
                const trend = catalogTrend(rows, previous, indicator);
                return (
                  <tr key={indicator.id} className={selectedId === indicator.id ? "selected" : ""}>
                    <td>
                      <code>{indicator.id}</code>
                    </td>
                    <th>{indicator.name}</th>
                    <td>{indicator.category}</td>
                    <td>{indicator.objective}</td>
                    <td>
                      <b className="metric-result">{measurement.result}</b>
                    </td>
                    <td>{catalogDeviation(rows, indicator)}</td>
                    <td>
                      <span className={`trend trend-${trend.direction}`}>{trend.text}</span>
                    </td>
                    <td>
                      <span className={`detail-state state-${stateGroup.toLowerCase()}`}>
                        <i />
                        {measurement.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="open-indicator"
                        onClick={() => setSelectedId(indicator.id)}
                      >
                        Abrir <Icon name="chevron" size={12} />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {!filtered.length && (
                <tr>
                  <td colSpan={9} className="filter-empty">
                    No hay indicadores que coincidan con los filtros seleccionados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="panel-note">
          Mostrando {filtered.length} de {familyCatalog.length} elementos de la familia {family}. La
          tendencia compara el resultado con el periodo anterior y no implica por sí sola
          conformidad contractual.
        </p>
      </Panel>

      {selected && selectedMeasurement && (
        <section className="indicator-sheet">
          <header>
            <div>
              <span className={`family-badge family-${selected.family.toLowerCase()}`}>
                {selected.family}
              </span>
              <code>{selected.id}</code>
              <h2>{selected.name}</h2>
              <p>{selected.notes || "Sin descripción adicional configurada."}</p>
            </div>
            <div className="sheet-result">
              <span>Resultado del periodo</span>
              <strong>{selectedMeasurement.result}</strong>
              <b
                className={`detail-state state-${catalogStateGroup(selectedMeasurement.status).toLowerCase()}`}
              >
                <i />
                {selectedMeasurement.status}
              </b>
            </div>
          </header>
          <div className="sheet-metadata">
            <div>
              <span>Procedencia</span>
              <b>{selected.provenance}</b>
            </div>
            <div>
              <span>Objetivo</span>
              <b>{selected.objective}</b>
            </div>
            <div>
              <span>Unidad</span>
              <b>{selected.unit}</b>
            </div>
            <div>
              <span>Periodicidad</span>
              <b>{selected.periodicity}</b>
            </div>
            <div>
              <span>Fuente</span>
              <b>{selected.source}</b>
            </div>
            <div>
              <span>Responsable</span>
              <b>{selected.responsible}</b>
            </div>
            <div className="wide">
              <span>Fórmula de cálculo</span>
              <b>{selected.calculation}</b>
            </div>
            <div>
              <span>Desviación</span>
              <b>{catalogDeviation(rows, selected)}</b>
            </div>
            <div>
              <span>Tendencia</span>
              <b>{selectedTrend?.text}</b>
            </div>
          </div>
          <div className="sheet-lower">
            <div className="history-card">
              <h3>Evolución histórica · {year}</h3>
              <IndicatorHistoryChart indicator={selected} data={data} year={year} />
              <p>
                Resultados calculados con la misma fuente simulada utilizada en la Vista resumen.
              </p>
            </div>
            <div className="deviation-card">
              <h3>Desviaciones y acciones asociadas</h3>
              {selected.family === "ANS" && selectedMeasurement.status === "Incumple" ? (
                <div className="deviation-alert bad">
                  <Icon name="alert" />
                  <span>
                    Resultado por debajo del objetivo contractual. Requiere análisis de causa e
                    imputabilidad.
                  </span>
                </div>
              ) : selectedMeasurement.numeric == null ? (
                <div className="deviation-alert na">
                  <Icon name="info" />
                  <span>
                    Sin medición disponible o configuración pendiente. No se clasifica como
                    incumplimiento.
                  </span>
                </div>
              ) : selected.family !== "ANS" ? (
                <div className="deviation-alert na">
                  <Icon name="info" />
                  <span>
                    Indicador medido sin umbral contractual aprobado. La desviación no se clasifica
                    automáticamente como incumplimiento.
                  </span>
                </div>
              ) : (
                <div className="deviation-alert good">
                  <span>✓</span>
                  <span>Sin incumplimiento contractual detectado en el periodo.</span>
                </div>
              )}
              <h4>Acciones correctivas</h4>
              {selectedActions.length ? (
                selectedActions.map((action) => (
                  <div className="linked-action" key={action.id}>
                    <b>{action.action}</b>
                    <span>
                      {action.owner} · {action.due} · {action.status}
                    </span>
                  </div>
                ))
              ) : (
                <p className="no-linked">No hay acciones correctivas asociadas a este indicador.</p>
              )}
              {selectedBreaches.length > 0 && (
                <>
                  <h4>Expedientes vinculados</h4>
                  {selectedBreaches.map((breach) => (
                    <div className="linked-action" key={breach.id}>
                      <b>
                        {breach.id} · {breach.title}
                      </b>
                      <span>
                        {breach.stage} · {breach.imputability}
                      </span>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

function LegacyDetail({
  rows,
  previous,
  year,
  periodEnd,
  data,
  opened,
  closed,
}: {
  rows: DataRow[];
  previous: DataRow[];
  year: number;
  periodEnd: number;
  data: DataRow[];
  opened: number;
  closed: number;
}) {
  const yearRows = data.filter((row) => row.year === year && row.month <= periodEnd);
  const [catalogFamily, setCatalogFamily] = useState<"Todos" | "ANS" | "OLA" | "KPI">("Todos");
  const [catalogSearch, setCatalogSearch] = useState("");
  const normalizedSearch = catalogSearch.trim().toLocaleLowerCase("es");
  const filteredCatalog = CMIS_CATALOG.filter(
    (indicator) =>
      (catalogFamily === "Todos" || indicator.family === catalogFamily) &&
      (!normalizedSearch ||
        `${indicator.id} ${indicator.name} ${indicator.category} ${indicator.provenance}`
          .toLocaleLowerCase("es")
          .includes(normalizedSearch)),
  );
  return (
    <div className="detail-view">
      <div className="section-intro">
        <div>
          <span>CMIS · ANÁLISIS PORMENORIZADO</span>
          <h2>Detalle de indicadores</h2>
          <p>57 elementos de medición y control conforme a la tabla 27 y el Anexo 06.</p>
        </div>
        <div className="measurement-counts">
          <span>
            <b>{CMIS_CATALOG.filter((item) => item.family === "ANS").length}</b>ANS/SLA
          </span>
          <span>
            <b>{CMIS_CATALOG.filter((item) => item.family === "OLA").length}</b>OLA
          </span>
          <span>
            <b>{CMIS_CATALOG.filter((item) => item.family === "KPI").length}</b>KPI y métricas
          </span>
        </div>
      </div>
      <Panel eyebrow="20 CONTROLES ANS/SLA" title="ANS contractuales">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Indicador</th>
                <th>Objetivo</th>
                <th>Base n / d</th>
                <th>Resultado</th>
                <th>Estado</th>
                <th>Var. anterior</th>
                <th>Acumulado</th>
              </tr>
            </thead>
            <tbody>
              {ans.map((indicator) => {
                const current = value(rows, indicator),
                  prior = value(previous, indicator);
                const [n, d] = pair(rows, indicator.id);
                return (
                  <tr key={indicator.id}>
                    <td>
                      <code>{indicator.catalogId}</code>
                    </td>
                    <th>{indicator.label}</th>
                    <td>
                      {catalogById.get(indicator.catalogId)?.objective ?? objective(indicator)}
                    </td>
                    <td>
                      {indicator.annual
                        ? "Evaluación anual"
                        : `${formatNumber(n)} / ${formatNumber(d)}`}
                    </td>
                    <td>
                      <StatusValue result={current} indicator={indicator} compact />
                    </td>
                    <td>{stateLabel[state(current, indicator)]}</td>
                    <td>
                      {current != null && prior != null
                        ? `${current - prior >= 0 ? "+" : ""}${formatNumber(current - prior, 1)} pp`
                        : "—"}
                    </td>
                    <td>{formatPct(value(yearRows, indicator))}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>
      <div className="detail-split">
        <Panel eyebrow="6 OBJETIVOS OLA" title="Coordinación operativa · OLA">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Indicador</th>
                  <th>Tiempo objetivo</th>
                  <th>En plazo / total</th>
                  <th>Resultado</th>
                </tr>
              </thead>
              <tbody>
                {ola.map((indicator) => {
                  const [n, d] = pair(rows, indicator.id);
                  return (
                    <tr key={indicator.id}>
                      <td>
                        <code>{indicator.catalogId}</code>
                      </td>
                      <th>{indicator.label}</th>
                      <td>{indicator.time}</td>
                      <td>
                        {formatNumber(n)} / {formatNumber(d)}
                      </td>
                      <td>{formatPct(ratio(rows, indicator.id))}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel title="Distribución de la actividad">
          <div className="distribution">
            <MetricList
              items={[
                ["Incidencias", formatNumber(sum(rows, "incidents"))],
                ["Peticiones", formatNumber(sum(rows, "requests"))],
              ]}
            />
            {[
              ["Portal web", "web"],
              ["Correo", "email"],
              ["Teléfono", "phone"],
              ["Presencial", "onsite"],
            ].map(([label, key]) => (
              <div className="bar-row" key={key}>
                <span>{label}</span>
                <div>
                  <i style={{ width: `${opened ? (sum(rows, key) / opened) * 100 : 0}%` }} />
                </div>
                <b>{formatNumber(sum(rows, key))}</b>
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <Panel eyebrow="ANEXO 06 · 57 ELEMENTOS" title="Catálogo integrado de medición y control">
        <div className="catalog-toolbar">
          <div className="catalog-family-tabs">
            {(["Todos", "ANS", "OLA", "KPI"] as const).map((family) => (
              <button
                key={family}
                className={catalogFamily === family ? "active" : ""}
                onClick={() => setCatalogFamily(family)}
              >
                {family}
                <small>
                  {family === "Todos"
                    ? CMIS_CATALOG.length
                    : CMIS_CATALOG.filter((item) => item.family === family).length}
                </small>
              </button>
            ))}
          </div>
          <input
            aria-label="Buscar en el catálogo"
            value={catalogSearch}
            onChange={(event) => setCatalogSearch(event.target.value)}
            placeholder="Buscar por ID, indicador, categoría o procedencia…"
          />
          <span>{filteredCatalog.length} elementos</span>
        </div>
        <div className="table-wrap catalog-table-wrap">
          <table className="catalog-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Denominación</th>
                <th>Familia / categoría</th>
                <th>Procedencia</th>
                <th>Objetivo</th>
                <th>Unidad</th>
                <th>Criterio de cálculo</th>
                <th>Fuente de información</th>
                <th>Periodicidad</th>
                <th>Responsable</th>
                <th>Resultado</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {filteredCatalog.map((indicator) => {
                const measurement = catalogResult(rows, indicator);
                return (
                  <tr key={indicator.id}>
                    <td>
                      <code>{indicator.id}</code>
                    </td>
                    <th>{indicator.name}</th>
                    <td>
                      <b className={`family-badge family-${indicator.family.toLowerCase()}`}>
                        {indicator.family}
                      </b>
                      <span>{indicator.category}</span>
                    </td>
                    <td>
                      <span className={`origin-badge origin-${indicator.origin.toLowerCase()}`}>
                        {indicator.origin}
                      </span>
                      <small>{indicator.provenance}</small>
                    </td>
                    <td>{indicator.objective}</td>
                    <td>{indicator.unit}</td>
                    <td>{indicator.calculation}</td>
                    <td>
                      {indicator.source}
                      <small>{indicator.reference}</small>
                    </td>
                    <td>{indicator.periodicity}</td>
                    <td>{indicator.responsible}</td>
                    <td>
                      <b className="metric-result">{measurement.result}</b>
                    </td>
                    <td>
                      <span
                        className={`catalog-state ${measurement.status.startsWith("Cumple") ? "is-good" : measurement.status === "Incumple" ? "is-bad" : measurement.status === "Medido" ? "is-measured" : "is-pending"}`}
                      >
                        {measurement.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="panel-note">
          Fuente común: Anexo 06. Los ANS son requisitos contractuales del PPT; los OLA son
          desarrollos operativos sujetos a validación durante la transición; los KPI no incorporan
          metas numéricas sin respaldo. N/E indica que los datos simulados actuales no permiten
          aplicar fielmente la fórmula del Anexo.
        </p>
      </Panel>
    </div>
  );
}

type ContractTab = "resumen" | "ppt" | "pcap" | "acciones" | "historico";
const REVIEW_STEPS = [
  "Detección",
  "Revisión de evidencias",
  "Comunicación",
  "Alegaciones",
  "Validación",
  "Resolución",
  "Aplicación económica",
  "Cierre",
];
const recordIndicator = (record: BreachRecord) =>
  record.indicatorId ? catalogById.get(record.indicatorId) : undefined;
const recordClassification = (record: BreachRecord) => {
  const family = recordIndicator(record)?.family;
  if (family === "ANS") return "Incumplimiento contractual ANS/SLA";
  if (family === "OLA") return "Desviación operativa OLA";
  if (family === "KPI") return "Desviación KPI / métrica";
  return "Hecho contractual en evaluación";
};

function ContractHistoryChart({
  records,
  actions,
  metric,
  year,
}: {
  records: BreachRecord[];
  actions: CorrectiveAction[];
  metric: string;
  year: number;
}) {
  const values = MONTHS.map((_, index) => {
    const month = index + 1;
    const monthName = MONTHS[index];
    const monthlyRecords = records.filter((record) => record.period === `${monthName} ${year}`);
    if (metric === "contractuales")
      return monthlyRecords.filter((record) => recordIndicator(record)?.family === "ANS").length;
    if (metric === "operativas")
      return monthlyRecords.filter((record) =>
        ["OLA", "KPI"].includes(recordIndicator(record)?.family ?? ""),
      ).length;
    if (metric === "propuestas")
      return monthlyRecords.reduce((total, record) => total + (record.proposedAmount ?? 0), 0);
    if (metric === "aprobadas")
      return monthlyRecords.reduce((total, record) => total + (record.approvedAmount ?? 0), 0);
    if (metric === "acciones")
      return actions.filter((action) => {
        const date = new Date(`${action.opened}T00:00:00`);
        return date.getFullYear() === year && date.getMonth() + 1 === month;
      }).length;
    const titles = monthlyRecords.map((record) => record.title);
    return titles.filter((title, position) => titles.indexOf(title) !== position).length;
  });
  const max = Math.max(1, ...values);
  return (
    <div className="contract-history-chart">
      {values.map((value, index) => (
        <div key={MONTHS[index]}>
          <span>
            {value
              ? formatNumber(value, metric === "propuestas" || metric === "aprobadas" ? 0 : 0)
              : "0"}
          </span>
          <i style={{ height: `${Math.max(value ? (value / max) * 100 : 2, 2)}%` }} />
          <small>{MONTHS_SHORT[index]}</small>
        </div>
      ))}
    </div>
  );
}

function ContractualManagement({
  periodTitle,
  periodStart,
  periodEnd,
  records,
  onRecordsChange,
  actions,
  onActionsChange,
  rows,
  data,
  year,
  onOpenIndicator,
}: {
  periodTitle: string;
  periodStart: number;
  periodEnd: number;
  records: BreachRecord[];
  onRecordsChange: (records: BreachRecord[]) => void;
  actions: CorrectiveAction[];
  onActionsChange: (actions: CorrectiveAction[]) => void;
  rows: DataRow[];
  data: DataRow[];
  year: number;
  onOpenIndicator: (indicatorId: string) => void;
}) {
  const [tab, setTab] = useState<ContractTab>("resumen");
  const [selectedId, setSelectedId] = useState(
    records.find((record) => record.period === periodTitle)?.id ?? records[0]?.id,
  );
  const [selectedActionId, setSelectedActionId] = useState(actions[0]?.id);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [regimeFilter, setRegimeFilter] = useState("");
  const [stageFilter, setStageFilter] = useState("");
  const [sortAscending, setSortAscending] = useState(true);
  const [contractAmount, setContractAmount] = useState(1200000);
  const [historyMetric, setHistoryMetric] = useState("contractuales");
  const [notice, setNotice] = useState("");
  const importRef = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState({
    title: "",
    indicatorId: "",
    regime: "PPT" as "PPT" | "PCAP",
    observed: "",
  });
  const periodRecords = records.filter((record) => {
    const [monthName, recordYear] = record.period.split(" ");
    const recordMonth = MONTHS.indexOf(monthName) + 1;
    return Number(recordYear) === year && recordMonth >= periodStart && recordMonth <= periodEnd;
  });
  const periodRecordIds = new Set(periodRecords.map((record) => record.id));
  const periodActions = actions.filter((action) => periodRecordIds.has(action.sourceId));
  useEffect(() => {
    setSelectedId(periodRecords[0]?.id);
    setSelectedActionId(periodActions[0]?.id);
  }, [periodTitle]);
  const selected = records.find((record) => record.id === selectedId);
  const selectedAction = actions.find((action) => action.id === selectedActionId);
  const filteredRecords = periodRecords
    .filter(
      (record) =>
        (!search ||
          `${record.id} ${record.title} ${record.indicatorId ?? ""} ${record.cause ?? ""}`
            .toLocaleLowerCase("es")
            .includes(search.toLocaleLowerCase("es"))) &&
        (!regimeFilter || record.regime === regimeFilter) &&
        (!stageFilter || record.stage === stageFilter),
    )
    .sort((a, b) =>
      sortAscending ? a.id.localeCompare(b.id, "es") : b.id.localeCompare(a.id, "es"),
    );
  const contractualCount = periodRecords.filter(
    (record) => recordIndicator(record)?.family === "ANS",
  ).length;
  const olaDeviationCount = periodRecords.filter(
    (record) => recordIndicator(record)?.family === "OLA",
  ).length;
  const kpiDeviationCount = periodRecords.filter(
    (record) => recordIndicator(record)?.family === "KPI",
  ).length;
  const pendingProposals = periodRecords.filter(
    (record) =>
      (record.proposal > 0 || (record.proposedAmount ?? 0) > 0) && record.stage !== "Resuelto",
  ).length;
  const approvedAmount = periodRecords.reduce(
    (total, record) => total + (record.approvedAmount ?? 0),
    0,
  );
  const recordsToDate = records.filter((record) => {
    const [monthName, recordYear] = record.period.split(" ");
    const recordMonth = MONTHS.indexOf(monthName) + 1;
    return Number(recordYear) < year || (Number(recordYear) === year && recordMonth <= periodEnd);
  });
  const pptRecords = periodRecords.filter((record) => record.regime === "PPT");
  const pcapRecords = periodRecords.filter((record) => record.regime === "PCAP");
  const pptApproved = pptRecords.reduce((total, record) => total + (record.approvedAmount ?? 0), 0);
  const pcapApproved = pcapRecords.reduce(
    (total, record) => total + (record.approvedAmount ?? 0),
    0,
  );
  const pcapApprovedAccumulated = recordsToDate
    .filter((record) => record.regime === "PCAP")
    .reduce((total, record) => total + (record.approvedAmount ?? 0), 0);
  const updateRecord = (id: string, patch: Partial<BreachRecord>) =>
    onRecordsChange(records.map((record) => (record.id === id ? { ...record, ...patch } : record)));
  const updateAction = (id: string, patch: Partial<CorrectiveAction>) =>
    onActionsChange(actions.map((action) => (action.id === id ? { ...action, ...patch } : action)));
  const addRecord = () => {
    if (!draft.title.trim()) return;
    const id = `EXP-${year}-${String(records.length + 1).padStart(3, "0")}`;
    const created: BreachRecord = {
      id,
      indicatorId: draft.indicatorId || undefined,
      period: `${MONTHS[periodEnd - 1]} ${year}`,
      title: draft.title,
      regime: draft.regime,
      basis: "Pendiente de clasificación documental.",
      contractualReference: "Pendiente de configuración documental.",
      applicationCondition: "Pendiente de revisión y validación.",
      stage: "Detectado",
      reviewStep: REVIEW_STEPS[0],
      imputability: "Pendiente",
      observed: draft.observed || "Pendiente de documentar.",
      assigned: "No evaluado.",
      cause: "Pendiente de análisis.",
      owner: "CGP",
      evidence: "Pendiente de registro.",
      correction: 1,
      allegation: "No iniciadas.",
      proposal: 0,
      proposedAmount: 0,
      approvedAmount: 0,
      economicBase: 0,
      decision: "Sin decisión.",
      resolved: 0,
    };
    onRecordsChange([...records, created]);
    setSelectedId(id);
    setDraft({ title: "", indicatorId: "", regime: "PPT", observed: "" });
    setShowForm(false);
    setNotice("Expediente simulado creado y guardado localmente.");
  };
  const deleteRecord = (id: string) => {
    if (!window.confirm(`¿Eliminar el expediente ${id} del almacenamiento local?`)) return;
    const remaining = records.filter((record) => record.id !== id);
    onRecordsChange(remaining);
    setSelectedId(remaining[0]?.id);
  };
  const addAction = () => {
    const id = `AC-${year}-${String(actions.length + 1).padStart(3, "0")}`;
    const action: CorrectiveAction = {
      id,
      sourceId: selected?.id ?? "",
      description: "Nueva acción preventiva o correctiva.",
      owner: "CGP",
      opened: `${year}-${String(periodEnd).padStart(2, "0")}-01`,
      due: "",
      status: "Pendiente",
      evidence: "Pendiente.",
      effectiveness: "No evaluada.",
      closed: "",
    };
    onActionsChange([...actions, action]);
    setSelectedActionId(id);
    setTab("acciones");
  };
  const exportJson = () => {
    const content = JSON.stringify(
      { tipo: "seguimiento-contractual-cmis", version: 2, records, actions },
      null,
      2,
    );
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([content], { type: "application/json" }));
    link.download = `cmis_seguimiento_contractual_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  };
  const importJson = async (event: ChangeEvent<HTMLInputElement>) => {
    try {
      const file = event.target.files?.[0];
      if (!file) return;
      const parsed = JSON.parse(await file.text()) as {
        records?: unknown;
        registros?: unknown;
        actions?: unknown;
      };
      const importedRecords = parsed.records ?? parsed.registros;
      if (!Array.isArray(importedRecords) || !importedRecords.every(isBreachRecord))
        throw new Error("El fichero no contiene expedientes válidos.");
      onRecordsChange(importedRecords);
      if (Array.isArray(parsed.actions) && parsed.actions.every(isCorrectiveAction))
        onActionsChange(parsed.actions);
      setSelectedId(importedRecords[0]?.id);
      setNotice("Registros importados y guardados en este navegador.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "No se pudo importar el fichero.");
    } finally {
      event.target.value = "";
    }
  };
  const exportCsv = () => {
    const escape = (value: string | number | undefined) =>
      `"${String(value ?? "").replaceAll('"', '""')}"`;
    const header = [
      "ID",
      "Periodo",
      "Indicador",
      "Tipo",
      "Objetivo",
      "Resultado",
      "Desviación",
      "Causa",
      "Evidencias",
      "Responsable",
      "Estado",
      "Acción",
    ];
    const lines = filteredRecords.map((record) => {
      const indicator = recordIndicator(record);
      const measurement = indicator ? catalogResult(rows, indicator) : null;
      return [
        record.id,
        record.period,
        record.indicatorId,
        recordClassification(record),
        indicator?.objective ?? "Pendiente de configuración",
        measurement?.result ?? record.observed,
        indicator ? catalogDeviation(rows, indicator) : "Pendiente",
        record.cause ?? "Pendiente de análisis",
        record.evidence,
        record.owner ?? "CGP",
        record.stage,
        actions.find((action) => action.sourceId === record.id)?.id ?? "",
      ]
        .map(escape)
        .join(";");
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([`\uFEFF${header.map(escape).join(";")}\n${lines.join("\n")}`], {
        type: "text/csv;charset=utf-8",
      }),
    );
    link.download = `cmis_incumplimientos_${periodTitle.toLowerCase().replaceAll(" ", "_")}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const renderEconomicTable = (regime: "PPT" | "PCAP") => {
    const regimeRecords = periodRecords.filter((record) => record.regime === regime);
    return (
      <div className="table-wrap economic-records">
        <table>
          <thead>
            <tr>
              <th>Referencia contractual</th>
              <th>Condición de aplicación</th>
              <th>Incumplimiento detectado</th>
              <th>Base económica</th>
              <th>Porcentaje / criterio</th>
              <th>Importe propuesto</th>
              <th>Alegaciones</th>
              <th>Importe aprobado</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {regimeRecords.map((record) => {
              const exceedsIndividualPcapLimit =
                regime === "PCAP" &&
                contractAmount > 0 &&
                (record.approvedAmount ?? 0) > contractAmount * 0.1;
              return (
                <tr key={record.id} className={exceedsIndividualPcapLimit ? "limit-warning" : ""}>
                  <td>
                    <input
                      value={record.contractualReference ?? record.basis}
                      onChange={(event) =>
                        updateRecord(record.id, { contractualReference: event.target.value })
                      }
                    />
                  </td>
                  <td>
                    <textarea
                      value={record.applicationCondition ?? "Pendiente de validación."}
                      onChange={(event) =>
                        updateRecord(record.id, { applicationCondition: event.target.value })
                      }
                    />
                  </td>
                  <th>
                    {record.id} · {record.title}
                  </th>
                  <td>
                    <input
                      type="number"
                      min="0"
                      value={record.economicBase ?? 0}
                      onChange={(event) =>
                        updateRecord(record.id, { economicBase: Number(event.target.value) })
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      min="0"
                      max={regime === "PCAP" ? 10 : 100}
                      step=".1"
                      value={record.proposal}
                      onChange={(event) =>
                        updateRecord(record.id, { proposal: Number(event.target.value) })
                      }
                    />
                    <small>% o criterio validado</small>
                  </td>
                  <td>
                    <input
                      type="number"
                      min="0"
                      value={record.proposedAmount ?? 0}
                      onChange={(event) =>
                        updateRecord(record.id, { proposedAmount: Number(event.target.value) })
                      }
                    />
                  </td>
                  <td>
                    <textarea
                      value={record.allegation}
                      onChange={(event) =>
                        updateRecord(record.id, { allegation: event.target.value })
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      min="0"
                      max={regime === "PCAP" ? contractAmount * 0.1 : undefined}
                      aria-invalid={exceedsIndividualPcapLimit}
                      value={record.approvedAmount ?? 0}
                      onChange={(event) =>
                        updateRecord(record.id, { approvedAmount: Number(event.target.value) })
                      }
                    />
                    {exceedsIndividualPcapLimit && (
                      <small>Supera el límite individual del 10 %.</small>
                    )}
                  </td>
                  <td>
                    <select
                      value={record.stage}
                      onChange={(event) =>
                        updateRecord(record.id, {
                          stage: event.target.value as BreachRecord["stage"],
                        })
                      }
                    >
                      <option>Detectado</option>
                      <option>Evaluación pendiente</option>
                      <option>Propuesta</option>
                      <option>Resuelto</option>
                    </select>
                  </td>
                </tr>
              );
            })}
            {!regimeRecords.length && (
              <tr>
                <td colSpan={9} className="filter-empty">
                  Sin expedientes de este régimen.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="contract-view contract-v2">
      <div className="section-intro contract-intro">
        <div>
          <span>CMIS · CONTROL CONTRACTUAL Y OPERATIVO</span>
          <h2>Incumplimientos y penalizaciones</h2>
          <p>Herramienta académica de apoyo; no sustituye la decisión del órgano competente.</p>
        </div>
        <div className="contract-actions">
          <input
            ref={importRef}
            type="file"
            accept=".json,application/json"
            onChange={importJson}
            hidden
          />
          <button onClick={() => importRef.current?.click()}>
            <Icon name="upload" />
            Importar
          </button>
          <button onClick={exportJson}>
            <Icon name="download" />
            Exportar JSON
          </button>
          <button className="primary-action" onClick={() => setShowForm((value) => !value)}>
            <Icon name="plus" />
            Nuevo registro
          </button>
        </div>
      </div>
      <div className="simulation-notice">
        <Icon name="info" />
        <span>
          <b>Datos simulados con finalidad académica.</b> Las desviaciones OLA y KPI no generan
          penalizaciones automáticas. PPT y PCAP se tramitan por separado.
        </span>
      </div>
      {notice && (
        <div className="toast local-toast">
          <Icon name="info" />
          {notice}
          <button onClick={() => setNotice("")}>Cerrar</button>
        </div>
      )}
      <nav className="contract-tabs">
        {[
          ["resumen", "Resumen", "Incumplimientos y desviaciones"],
          ["ppt", "PPT", "Penalizaciones económicas"],
          ["pcap", "PCAP", "Penalidades contractuales"],
          ["acciones", "Acciones", "Preventivas y correctivas"],
          ["historico", "Histórico", "Evolución y seguimiento"],
        ].map(([id, label, description], index) => (
          <button
            key={id}
            className={tab === id ? "active" : ""}
            onClick={() => setTab(id as ContractTab)}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <b>{label}</b>
            <small>{description}</small>
          </button>
        ))}
      </nav>

      {showForm && (
        <section className="breach-form contract-new-form">
          <div>
            <label>Hecho detectado</label>
            <input
              value={draft.title}
              onChange={(event) => setDraft({ ...draft, title: event.target.value })}
            />
          </div>
          <div>
            <label>Régimen a evaluar</label>
            <select
              value={draft.regime}
              onChange={(event) =>
                setDraft({ ...draft, regime: event.target.value as "PPT" | "PCAP" })
              }
            >
              <option>PPT</option>
              <option>PCAP</option>
            </select>
          </div>
          <div className="wide-field">
            <label>Indicador CMIS asociado</label>
            <select
              value={draft.indicatorId}
              onChange={(event) => setDraft({ ...draft, indicatorId: event.target.value })}
            >
              <option value="">Sin indicador concreto</option>
              {CMIS_CATALOG.map((indicator) => (
                <option key={indicator.id} value={indicator.id}>
                  {indicator.id} · {indicator.name}
                </option>
              ))}
            </select>
          </div>
          <div className="wide-field">
            <label>Resultado o hecho observado</label>
            <input
              value={draft.observed}
              onChange={(event) => setDraft({ ...draft, observed: event.target.value })}
            />
          </div>
          <div className="form-actions">
            <button onClick={() => setShowForm(false)}>Cancelar</button>
            <button className="save" onClick={addRecord}>
              Crear expediente
            </button>
          </div>
        </section>
      )}

      {tab === "resumen" && (
        <>
          <section className="breach-summary-cards">
            <article className="contractual">
              <span>Incumplimientos ANS/SLA</span>
              <strong>{contractualCount}</strong>
              <small>Requisitos contractuales</small>
            </article>
            <article className="operational">
              <span>Desviaciones OLA</span>
              <strong>{olaDeviationCount}</strong>
              <small>No penalizables por sí solas</small>
            </article>
            <article className="operational kpi">
              <span>Desviaciones KPI</span>
              <strong>{kpiDeviationCount}</strong>
              <small>Seguimiento operativo</small>
            </article>
            <article>
              <span>Propuestas pendientes</span>
              <strong>{pendingProposals}</strong>
              <small>Pendientes de revisión</small>
            </article>
            <article className="approved">
              <span>Importe aprobado</span>
              <strong>{formatNumber(approvedAmount, 0)} €</strong>
              <small>Resoluciones registradas</small>
            </article>
            <article className="actions">
              <span>Acciones abiertas / cerradas</span>
              <strong>
                {periodActions.filter((action) => action.status !== "Cerrada").length} /{" "}
                {periodActions.filter((action) => action.status === "Cerrada").length}
              </strong>
              <small>Registro local</small>
            </article>
          </section>
          <Panel
            eyebrow={`${filteredRecords.length} REGISTROS SIMULADOS`}
            title="Incumplimientos y desviaciones"
          >
            <div className="breach-table-filters">
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar expediente, indicador o causa…"
              />
              <select
                value={regimeFilter}
                onChange={(event) => setRegimeFilter(event.target.value)}
              >
                <option value="">PPT y PCAP</option>
                <option>PPT</option>
                <option>PCAP</option>
              </select>
              <select value={stageFilter} onChange={(event) => setStageFilter(event.target.value)}>
                <option value="">Todos los estados</option>
                <option>Detectado</option>
                <option>Evaluación pendiente</option>
                <option>Propuesta</option>
                <option>Resuelto</option>
              </select>
              <button onClick={() => setSortAscending((value) => !value)}>
                Orden {sortAscending ? "↑" : "↓"}
              </button>
              <button className="export-filtered" onClick={exportCsv}>
                <Icon name="download" />
                Exportar CSV
              </button>
            </div>
            <div className="table-wrap breach-register-table">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Periodo</th>
                    <th>Indicador</th>
                    <th>Tipo</th>
                    <th>Objetivo</th>
                    <th>Resultado</th>
                    <th>Desviación</th>
                    <th>Causa</th>
                    <th>Evidencias</th>
                    <th>Responsable</th>
                    <th>Estado</th>
                    <th>Acción</th>
                    <th>Detalle</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.map((record) => {
                    const indicator = recordIndicator(record);
                    const measurement = indicator ? catalogResult(rows, indicator) : null;
                    const linkedAction = actions.find((action) => action.sourceId === record.id);
                    return (
                      <tr key={record.id} className={selectedId === record.id ? "selected" : ""}>
                        <td>
                          <code>{record.id}</code>
                        </td>
                        <td>{record.period}</td>
                        <td>
                          {indicator ? (
                            <button
                              className="indicator-reference"
                              onClick={() => onOpenIndicator(indicator.id)}
                            >
                              <code>{indicator.id}</code>
                              <span>{indicator.name}</span>
                            </button>
                          ) : (
                            "Sin indicador"
                          )}
                        </td>
                        <td>
                          <span
                            className={`record-type ${indicator?.family === "ANS" ? "contractual" : "operational"}`}
                          >
                            {recordClassification(record)}
                          </span>
                        </td>
                        <td>{indicator?.objective ?? "Pendiente"}</td>
                        <td>{measurement?.result ?? record.observed}</td>
                        <td>{indicator ? catalogDeviation(rows, indicator) : "Pendiente"}</td>
                        <td>{record.cause ?? "Pendiente de análisis"}</td>
                        <td>{record.evidence}</td>
                        <td>{record.owner ?? "CGP"}</td>
                        <td>
                          <span
                            className={`stage stage-${record.stage.toLowerCase().replaceAll(" ", "-")}`}
                          >
                            {record.stage}
                          </span>
                        </td>
                        <td>{linkedAction?.id ?? "Sin acción"}</td>
                        <td>
                          <button
                            className="open-indicator"
                            onClick={() => setSelectedId(record.id)}
                          >
                            Abrir <Icon name="chevron" size={12} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Panel>
          {selected && (
            <section className="breach-detail-sheet">
              <header>
                <div>
                  <span className={`regime-tag ${selected.regime.toLowerCase()}`}>
                    {selected.regime}
                  </span>
                  <code>{selected.id}</code>
                  <h3>{selected.title}</h3>
                </div>
                <button onClick={() => deleteRecord(selected.id)}>Eliminar registro</button>
              </header>
              <div className="review-flow">
                {REVIEW_STEPS.map((step, index) => {
                  const current = Math.max(
                    0,
                    REVIEW_STEPS.indexOf(selected.reviewStep ?? REVIEW_STEPS[0]),
                  );
                  return (
                    <button
                      key={step}
                      className={index <= current ? "done" : ""}
                      onClick={() => updateRecord(selected.id, { reviewStep: step })}
                    >
                      <i>{index + 1}</i>
                      <span>{step}</span>
                    </button>
                  );
                })}
              </div>
              <div className="breach-detail-fields">
                <label>
                  Indicador
                  <select
                    value={selected.indicatorId ?? ""}
                    onChange={(event) =>
                      updateRecord(selected.id, { indicatorId: event.target.value || undefined })
                    }
                  >
                    <option value="">Sin indicador</option>
                    {CMIS_CATALOG.map((indicator) => (
                      <option key={indicator.id} value={indicator.id}>
                        {indicator.id} · {indicator.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Responsable
                  <input
                    value={selected.owner ?? "CGP"}
                    onChange={(event) => updateRecord(selected.id, { owner: event.target.value })}
                  />
                </label>
                <label>
                  Imputabilidad
                  <select
                    value={selected.imputability}
                    onChange={(event) =>
                      updateRecord(selected.id, {
                        imputability: event.target.value as BreachRecord["imputability"],
                      })
                    }
                  >
                    <option>Pendiente</option>
                    <option>No imputable</option>
                    <option>Imputable</option>
                  </select>
                </label>
                <label>
                  Estado
                  <select
                    value={selected.stage}
                    onChange={(event) =>
                      updateRecord(selected.id, {
                        stage: event.target.value as BreachRecord["stage"],
                      })
                    }
                  >
                    <option>Detectado</option>
                    <option>Evaluación pendiente</option>
                    <option>Propuesta</option>
                    <option>Resuelto</option>
                  </select>
                </label>
                <label className="wide">
                  Causa identificada
                  <textarea
                    value={selected.cause ?? "Pendiente de análisis."}
                    onChange={(event) => updateRecord(selected.id, { cause: event.target.value })}
                  />
                </label>
                <label className="wide">
                  Evidencias
                  <textarea
                    value={selected.evidence}
                    onChange={(event) =>
                      updateRecord(selected.id, { evidence: event.target.value })
                    }
                  />
                </label>
                <label className="wide">
                  Alegaciones
                  <textarea
                    value={selected.allegation}
                    onChange={(event) =>
                      updateRecord(selected.id, { allegation: event.target.value })
                    }
                  />
                </label>
                <label className="wide">
                  Decisión del órgano competente
                  <textarea
                    value={selected.decision}
                    onChange={(event) =>
                      updateRecord(selected.id, { decision: event.target.value })
                    }
                  />
                </label>
              </div>
              <div className="validation-note">
                <Icon name="alert" />
                <span>
                  El registro apoya la tramitación. Ningún cambio de estado aplica automáticamente
                  una penalización ni sustituye la resolución competente.
                </span>
                <button onClick={addAction}>
                  <Icon name="plus" />
                  Crear acción asociada
                </button>
              </div>
            </section>
          )}
        </>
      )}

      {tab === "ppt" && (
        <>
          <div className="regime-hero ppt">
            <span>PPT · PRESTACIÓN DEL SERVICIO</span>
            <h2>Penalizaciones económicas del PPT</h2>
            <p>
              Ajustes vinculados a disponibilidad y calidad, sujetos a causa imputable, evidencias,
              alegaciones y validación.
            </p>
          </div>
          <Panel eyebrow="REGLAS DOCUMENTADAS" title="Condiciones y porcentajes del PPT">
            <div className="rule-list economic-rules">
              <div>
                <b>2,5 %</b>
                <span>
                  por cada día sin prestación de alguno de los servicios contratados por causas
                  imputables al adjudicatario.
                </span>
              </div>
              <div>
                <b>1 %</b>
                <span>
                  por cada incidencia transmitida como P1 no resuelta por N2 por causas imputables
                  al adjudicatario.
                </span>
              </div>
              <div>
                <b>2 %</b>
                <span>
                  por baja calidad: 25 % de solicitudes e incidencias mensuales sin atender por
                  causas imputables.
                </span>
              </div>
              <div>
                <b>1 %</b>
                <span>por incumplimiento de los indicadores de N1.</span>
              </div>
            </div>
            <p className="panel-note">
              Provisión = 100 % − p. Los importes propuestos y aprobados se registran manualmente
              tras la revisión; no se calculan al detectar una desviación.
            </p>
          </Panel>
          <section className="economic-overview">
            <article>
              <span>Expedientes PPT</span>
              <b>{pptRecords.length}</b>
            </article>
            <article>
              <span>Propuesto</span>
              <b>
                {formatNumber(
                  pptRecords.reduce((total, record) => total + (record.proposedAmount ?? 0), 0),
                  2,
                )}{" "}
                €
              </b>
            </article>
            <article>
              <span>Aprobado</span>
              <b>{formatNumber(pptApproved, 2)} €</b>
            </article>
            <article>
              <span>Provisión del periodo</span>
              <b>
                {formatPct(
                  Math.max(
                    0,
                    100 - pptRecords.reduce((total, record) => total + record.resolved, 0),
                  ),
                  1,
                )}
              </b>
            </article>
          </section>
          <Panel title="Registro económico PPT">{renderEconomicTable("PPT")}</Panel>
        </>
      )}

      {tab === "pcap" && (
        <>
          <div className="regime-hero pcap">
            <span>PCAP · RÉGIMEN ADMINISTRATIVO</span>
            <h2>Penalidades contractuales del PCAP</h2>
            <p>
              Régimen independiente de los ajustes del PPT. La propuesta y la resolución
              corresponden a los órganos competentes.
            </p>
          </div>
          <Panel eyebrow="REGLAS DOCUMENTADAS" title="Condiciones y límites del PCAP">
            <div className="rule-list economic-rules pcap">
              <div>
                <b>Hasta 10 %</b>
                <span>
                  por cumplimiento defectuoso cuando el 25 % de peticiones e incidencias mensuales
                  no se atienda en los tiempos del PPT por causa imputable.
                </span>
              </div>
              <div>
                <b>1 %</b>
                <span>
                  por retirada, sustitución o reducción de medios personales comprometidos sin
                  autorización previa.
                </span>
              </div>
              <div>
                <b>10 %</b>
                <span>límite individual sobre el precio del contrato, IVA excluido.</span>
              </div>
              <div>
                <b>50 %</b>
                <span>límite acumulado de penalidades.</span>
              </div>
            </div>
            <p className="panel-note">
              Solo se contabilizan importes aprobados registrados tras resolución. No se acumulan
              automáticamente con ajustes PPT por el mismo hecho.
            </p>
          </Panel>
          <section className="economic-overview">
            <article>
              <span>Expedientes PCAP</span>
              <b>{pcapRecords.length}</b>
            </article>
            <article>
              <span>Aprobado acumulado</span>
              <b>{formatNumber(pcapApprovedAccumulated, 2)} €</b>
              <small>Periodo: {formatNumber(pcapApproved, 2)} €</small>
            </article>
            <article>
              <span>% sobre adjudicación</span>
              <b>
                {formatPct(
                  contractAmount ? (pcapApprovedAccumulated / contractAmount) * 100 : null,
                  2,
                )}
              </b>
            </article>
            <article
              className={
                contractAmount > 0 && pcapApprovedAccumulated > contractAmount * 0.5
                  ? "limit-warning"
                  : ""
              }
            >
              <span>Límite acumulado</span>
              <b>50 %</b>
              {contractAmount > 0 && pcapApprovedAccumulated > contractAmount * 0.5 && (
                <small>Revisión obligatoria: el registro supera el límite.</small>
              )}
            </article>
          </section>
          <div className="economic-settings contract-amount">
            <label>
              Importe de adjudicación simulado, IVA excluido
              <input
                type="number"
                min="0"
                value={contractAmount}
                onChange={(event) => setContractAmount(Number(event.target.value))}
              />
            </label>
            <span>Base académica para seguimiento; no constituye liquidación.</span>
          </div>
          <Panel title="Registro económico PCAP">{renderEconomicTable("PCAP")}</Panel>
        </>
      )}

      {tab === "acciones" && (
        <>
          <div className="action-module-head">
            <div>
              <span>MEJORA CONTINUA</span>
              <h2>Acciones preventivas y correctivas</h2>
              <p>Registro local de ejecución, evidencia y evaluación de eficacia.</p>
            </div>
            <button onClick={addAction}>
              <Icon name="plus" />
              Nueva acción
            </button>
          </div>
          <div className="kanban">
            {(
              ["Pendiente", "En curso", "En validación", "Cerrada"] as CorrectiveAction["status"][]
            ).map((status) => (
              <section
                key={status}
                className={`kanban-column kanban-${status.toLowerCase().replaceAll(" ", "-")}`}
              >
                <header>
                  <b>{status}</b>
                  <span>{periodActions.filter((action) => action.status === status).length}</span>
                </header>
                <div>
                  {periodActions
                    .filter((action) => action.status === status)
                    .map((action) => (
                      <button
                        key={action.id}
                        className={selectedActionId === action.id ? "active" : ""}
                        onClick={() => setSelectedActionId(action.id)}
                      >
                        <code>{action.id}</code>
                        <b>{action.description}</b>
                        <span>{action.owner}</span>
                        <small>Objetivo: {action.due || "Sin fecha"}</small>
                      </button>
                    ))}
                </div>
              </section>
            ))}
          </div>
          {selectedAction && (
            <section className="action-editor">
              <header>
                <div>
                  <span>ACCIÓN LOCAL</span>
                  <h3>{selectedAction.id}</h3>
                </div>
                <button
                  onClick={() => {
                    const remaining = actions.filter((action) => action.id !== selectedAction.id);
                    onActionsChange(remaining);
                    setSelectedActionId(remaining[0]?.id);
                  }}
                >
                  Eliminar
                </button>
              </header>
              <div>
                <label>
                  Incumplimiento o desviación de origen
                  <select
                    value={selectedAction.sourceId}
                    onChange={(event) =>
                      updateAction(selectedAction.id, { sourceId: event.target.value })
                    }
                  >
                    <option value="">Sin origen asociado</option>
                    {records.map((record) => (
                      <option key={record.id} value={record.id}>
                        {record.id} · {record.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Responsable
                  <input
                    value={selectedAction.owner}
                    onChange={(event) =>
                      updateAction(selectedAction.id, { owner: event.target.value })
                    }
                  />
                </label>
                <label>
                  Fecha de apertura
                  <input
                    type="date"
                    value={selectedAction.opened}
                    onChange={(event) =>
                      updateAction(selectedAction.id, { opened: event.target.value })
                    }
                  />
                </label>
                <label>
                  Fecha objetivo
                  <input
                    type="date"
                    value={selectedAction.due}
                    onChange={(event) =>
                      updateAction(selectedAction.id, { due: event.target.value })
                    }
                  />
                </label>
                <label>
                  Estado
                  <select
                    value={selectedAction.status}
                    onChange={(event) =>
                      updateAction(selectedAction.id, {
                        status: event.target.value as CorrectiveAction["status"],
                      })
                    }
                  >
                    <option>Pendiente</option>
                    <option>En curso</option>
                    <option>En validación</option>
                    <option>Cerrada</option>
                  </select>
                </label>
                <label>
                  Fecha de cierre
                  <input
                    type="date"
                    value={selectedAction.closed}
                    onChange={(event) =>
                      updateAction(selectedAction.id, { closed: event.target.value })
                    }
                  />
                </label>
                <label className="wide">
                  Descripción
                  <textarea
                    value={selectedAction.description}
                    onChange={(event) =>
                      updateAction(selectedAction.id, { description: event.target.value })
                    }
                  />
                </label>
                <label className="wide">
                  Evidencias de ejecución
                  <textarea
                    value={selectedAction.evidence}
                    onChange={(event) =>
                      updateAction(selectedAction.id, { evidence: event.target.value })
                    }
                  />
                </label>
                <label className="wide">
                  Evaluación de la eficacia
                  <textarea
                    value={selectedAction.effectiveness}
                    onChange={(event) =>
                      updateAction(selectedAction.id, { effectiveness: event.target.value })
                    }
                  />
                </label>
              </div>
            </section>
          )}
        </>
      )}

      {tab === "historico" && (
        <>
          <div className="history-module-head">
            <div>
              <span>SEGUIMIENTO · {year}</span>
              <h2>Histórico y evolución</h2>
              <p>Lectura temporal según los filtros comunes de CMIS.</p>
            </div>
            <div>
              {[
                ["contractuales", "Incumplimientos"],
                ["operativas", "Desviaciones"],
                ["propuestas", "Propuestas €"],
                ["aprobadas", "Aprobadas €"],
                ["acciones", "Acciones"],
                ["reincidencias", "Reincidencias"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  className={historyMetric === id ? "active" : ""}
                  onClick={() => setHistoryMetric(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <Panel eyebrow="EVOLUCIÓN MENSUAL" title="Serie histórica simulada">
            <ContractHistoryChart
              records={records}
              actions={actions}
              metric={historyMetric}
              year={year}
            />
            <p className="panel-note">
              Los importes se representan únicamente cuando han sido registrados manualmente como
              propuesta o aprobación.
            </p>
          </Panel>
          <div className="contract-bottom">
            <Panel title="Seguimiento económico acumulado">
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Régimen</th>
                      <th>Propuesto</th>
                      <th>Aprobado</th>
                      <th>% adjudicación</th>
                      <th>Límite / alerta</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th>PPT</th>
                      <td>
                        {formatNumber(
                          pptRecords.reduce((t, r) => t + (r.proposedAmount ?? 0), 0),
                          2,
                        )}{" "}
                        €
                      </td>
                      <td>{formatNumber(pptApproved, 2)} €</td>
                      <td>
                        {formatPct(contractAmount ? (pptApproved / contractAmount) * 100 : null, 2)}
                      </td>
                      <td>Escalado de gobernanza &gt;10 %</td>
                    </tr>
                    <tr>
                      <th>PCAP</th>
                      <td>
                        {formatNumber(
                          pcapRecords.reduce((t, r) => t + (r.proposedAmount ?? 0), 0),
                          2,
                        )}{" "}
                        €
                      </td>
                      <td>{formatNumber(pcapApproved, 2)} €</td>
                      <td>
                        {formatPct(
                          contractAmount ? (pcapApproved / contractAmount) * 100 : null,
                          2,
                        )}
                      </td>
                      <td>10 % individual · 50 % acumulado</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Panel>
            <Panel title="Criterios de lectura">
              <div className="history-guidance">
                <p>
                  <b>Contractual:</b> solo ANS/SLA o hechos sujetos a PPT/PCAP con expediente.
                </p>
                <p>
                  <b>Operativo:</b> OLA y KPI se analizan como desviaciones; no generan penalidad
                  automática.
                </p>
                <p>
                  <b>Reincidencia:</b> requiere identificar hechos repetidos y validar su relación
                  causal.
                </p>
              </div>
            </Panel>
          </div>
        </>
      )}
    </div>
  );
}

function LegacyContractualManagement({
  periodTitle,
  records,
  onRecordsChange,
}: {
  periodTitle: string;
  records: BreachRecord[];
  onRecordsChange: (records: BreachRecord[]) => void;
}) {
  const [selectedId, setSelectedId] = useState(
    records.find((item) => item.period === periodTitle)?.id ?? records[0]?.id,
  );
  const [showForm, setShowForm] = useState(false);
  const [contractAmount, setContractAmount] = useState(1200000);
  const [recordNotice, setRecordNotice] = useState("");
  const recordsFileRef = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState({
    title: "",
    regime: "PPT" as "PPT" | "PCAP",
    observed: "",
    indicatorId: "",
  });
  const selected = records.find((item) => item.id === selectedId) ?? records[0];
  const pptResolved = records
    .filter((item) => item.regime === "PPT")
    .reduce((total, item) => total + item.resolved, 0);
  const pcapResolved = records
    .filter((item) => item.regime === "PCAP")
    .reduce((total, item) => total + item.resolved, 0);
  const periodRecords = records.filter((item) => item.period === periodTitle);
  const periodPpt = periodRecords
    .filter((item) => item.regime === "PPT")
    .reduce((total, item) => total + item.resolved, 0);
  const periodPcap = periodRecords
    .filter((item) => item.regime === "PCAP")
    .reduce((total, item) => total + item.resolved, 0);
  const provision = Math.max(0, 100 - periodPpt);
  const update = (id: string, patch: Partial<BreachRecord>) =>
    onRecordsChange(records.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  const addRecord = () => {
    if (!draft.title.trim()) return;
    const id = `EXP-${periodTitle.slice(-4)}-${String(records.length + 1).padStart(3, "0")}`;
    const record: BreachRecord = {
      id,
      indicatorId: draft.indicatorId || undefined,
      period: periodTitle,
      title: draft.title,
      regime: draft.regime,
      basis:
        draft.regime === "PPT"
          ? "Pendiente de clasificación según PPT"
          : "Pendiente de clasificación según PCAP",
      stage: "Detectado",
      imputability: "Pendiente",
      observed: draft.observed || "Pendiente de documentar.",
      assigned: "No evaluado.",
      evidence: "Pendiente de registro.",
      correction: 1,
      allegation: "No iniciadas.",
      proposal: 0,
      decision: "Sin decisión.",
      resolved: 0,
    };
    onRecordsChange([...records, record]);
    setSelectedId(id);
    setDraft({ title: "", regime: "PPT", observed: "", indicatorId: "" });
    setShowForm(false);
    setRecordNotice("Expediente creado y guardado localmente.");
  };
  const deleteRecord = () => {
    if (
      !selected ||
      !window.confirm(
        `¿Eliminar el expediente ${selected.id}? Esta acción solo afecta al almacenamiento local.`,
      )
    )
      return;
    const remaining = records.filter((item) => item.id !== selected.id);
    onRecordsChange(remaining);
    setSelectedId(remaining[0]?.id);
    setRecordNotice("Expediente eliminado del almacenamiento local.");
  };
  const exportRecords = () => {
    const content = JSON.stringify(
      {
        tipo: "incumplimientos-cmis",
        version: 1,
        exportado: new Date().toISOString(),
        registros: records,
      },
      null,
      2,
    );
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([content], { type: "application/json;charset=utf-8" }),
    );
    link.download = `cmis_incumplimientos_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
    setRecordNotice(`${records.length} expedientes exportados.`);
  };
  const importRecords = async (event: ChangeEvent<HTMLInputElement>) => {
    try {
      const file = event.target.files?.[0];
      if (!file) return;
      const parsed: unknown = JSON.parse(await file.text());
      const imported =
        parsed && typeof parsed === "object" && "registros" in parsed
          ? (parsed as { registros: unknown }).registros
          : parsed;
      if (!Array.isArray(imported) || !imported.every(isBreachRecord)) {
        throw new Error("El fichero no contiene expedientes válidos.");
      }
      onRecordsChange(imported);
      setSelectedId(imported[0]?.id);
      setRecordNotice(`${imported.length} expedientes importados y guardados localmente.`);
    } catch (error) {
      setRecordNotice(
        error instanceof Error ? error.message : "No se ha podido importar el fichero.",
      );
    } finally {
      event.target.value = "";
    }
  };

  return (
    <div className="contract-view">
      <div className="section-intro contract-intro">
        <div>
          <span>CONTROL CONTRACTUAL · PROTOTIPO ACADÉMICO</span>
          <h2>Incumplimientos y penalizaciones</h2>
          <p>
            Registro, evaluación contradictoria y seguimiento económico sin aplicación automática.
          </p>
        </div>
        <div className="contract-actions">
          <input
            ref={recordsFileRef}
            type="file"
            accept=".json,application/json"
            onChange={importRecords}
            hidden
          />
          <button onClick={() => recordsFileRef.current?.click()}>
            <Icon name="upload" /> Importar registros
          </button>
          <button onClick={exportRecords}>
            <Icon name="download" /> Exportar registros
          </button>
          <button className="primary-action" onClick={() => setShowForm((current) => !current)}>
            <Icon name="plus" /> Registrar incumplimiento
          </button>
        </div>
      </div>

      {recordNotice && (
        <div className="toast local-toast" role="status">
          <Icon name="info" />
          {recordNotice}
          <button onClick={() => setRecordNotice("")}>Cerrar</button>
        </div>
      )}

      <div className="regime-notice">
        <Icon name="info" />
        <p>
          <b>Regímenes independientes.</b> Un indicador incumplido solo genera una detección. Los
          ajustes del PPT y las penalidades del PCAP requieren análisis de causa, imputabilidad,
          evidencias, propuesta y resolución. No se acumulan automáticamente por un mismo hecho.
        </p>
      </div>

      {showForm && (
        <section className="breach-form">
          <div>
            <label>Hecho detectado</label>
            <input
              value={draft.title}
              onChange={(event) => setDraft({ ...draft, title: event.target.value })}
              placeholder="Descripción breve del posible incumplimiento"
            />
          </div>
          <div>
            <label>Régimen a evaluar</label>
            <select
              value={draft.regime}
              onChange={(event) =>
                setDraft({ ...draft, regime: event.target.value as "PPT" | "PCAP" })
              }
            >
              <option>PPT</option>
              <option>PCAP</option>
            </select>
          </div>
          <div className="wide-field">
            <label>Elemento CMIS asociado (opcional)</label>
            <select
              value={draft.indicatorId}
              onChange={(event) => setDraft({ ...draft, indicatorId: event.target.value })}
            >
              <option value="">Hecho no vinculado a un indicador concreto</option>
              {CMIS_CATALOG.map((indicator) => (
                <option key={indicator.id} value={indicator.id}>
                  {indicator.id} · {indicator.name}
                </option>
              ))}
            </select>
          </div>
          <div className="wide-field">
            <label>Resultado observado</label>
            <input
              value={draft.observed}
              onChange={(event) => setDraft({ ...draft, observed: event.target.value })}
              placeholder="Dato o hecho observado, sin prejuzgar su imputabilidad"
            />
          </div>
          <div className="form-actions">
            <button onClick={() => setShowForm(false)}>Cancelar</button>
            <button className="save" onClick={addRecord}>
              Crear expediente
            </button>
          </div>
        </section>
      )}

      <section className="contract-kpis">
        <article>
          <span>Provisión del servicio</span>
          <strong>{formatPct(provision, 1)}</strong>
          <small>100 % − p · p resuelta en el periodo: {formatPct(periodPpt, 1)}</small>
        </article>
        <article>
          <span>Ajustes PPT acumulados</span>
          <strong>{formatPct(pptResolved, 1)}</strong>
          <small>
            {formatNumber((pptResolved / 100) * contractAmount, 2)} € · resoluciones validadas
          </small>
        </article>
        <article>
          <span>Penalidades PCAP acumuladas</span>
          <strong>{formatPct(pcapResolved, 1)}</strong>
          <small>
            {formatNumber((pcapResolved / 100) * contractAmount, 2)} € · límite acumulado 50 %
          </small>
        </article>
        <article className={pptResolved > 10 ? "escalation active" : "escalation"}>
          <span>Alerta de gobernanza</span>
          <strong>{pptResolved > 10 ? "Escalar" : "Sin alerta"}</strong>
          <small>Escalado si ajustes acumulados PPT &gt;10 % del importe</small>
        </article>
      </section>

      <div className="contract-grid">
        <div className="regime-column">
          <Panel
            eyebrow="PPT · AJUSTES DE DISPONIBILIDAD Y CALIDAD"
            title="Ajustes establecidos en el PPT"
          >
            <div className="rule-list">
              <div>
                <b>2,5 %</b>
                <span>
                  por cada día sin prestación de alguno de los servicios contratados por causa
                  imputable.
                </span>
              </div>
              <div>
                <b>1 %</b>
                <span>
                  por cada incidencia transmitida como P1 no resuelta por N2 por causa imputable.
                </span>
              </div>
              <div>
                <b>2 %</b>
                <span>
                  por baja calidad: 25 % de solicitudes e incidencias mensuales sin atender por
                  causa imputable.
                </span>
              </div>
              <div>
                <b>1 %</b>
                <span>por incumplimiento de los indicadores de N1.</span>
              </div>
            </div>
            <p className="panel-note">
              Provisión = 100 % − p, siendo p el porcentaje acumulado de ajustes validados en el
              periodo de facturación.
            </p>
          </Panel>
        </div>
        <div className="regime-column">
          <Panel
            eyebrow="PCAP · PENALIDADES CONTRACTUALES"
            title="Penalidades establecidas en el PCAP"
          >
            <div className="rule-list pcap">
              <div>
                <b>Hasta 10 %</b>
                <span>
                  por cumplimiento defectuoso cuando concurra el supuesto del 25 % no atendido en
                  los tiempos previstos.
                </span>
              </div>
              <div>
                <b>1 %</b>
                <span>
                  por retirada, sustitución o reducción de medios personales sin autorización
                  previa.
                </span>
              </div>
              <div>
                <b>10 %</b>
                <span>límite individual sobre el precio del contrato, IVA excluido.</span>
              </div>
              <div>
                <b>50 %</b>
                <span>límite acumulado de penalidades.</span>
              </div>
            </div>
            <p className="panel-note">
              La propuesta corresponde al responsable del contrato; la decisión, al órgano de
              contratación.
            </p>
          </Panel>
        </div>
      </div>

      <div className="case-layout">
        <Panel
          eyebrow="EXPEDIENTES SIMULADOS"
          title="Registro y estado de tramitación"
          className="case-list-panel"
        >
          <div className="case-list">
            {records.map((item) => (
              <button
                key={item.id}
                className={selected?.id === item.id ? "active" : ""}
                onClick={() => setSelectedId(item.id)}
              >
                <span className={`regime-tag ${item.regime.toLowerCase()}`}>{item.regime}</span>
                <div>
                  <b>{item.title}</b>
                  <small>
                    {item.id} · {item.period}
                    {item.indicatorId ? ` · ${item.indicatorId}` : ""}
                  </small>
                </div>
                <em className={`stage stage-${item.stage.toLowerCase().replace(" ", "-")}`}>
                  {item.stage}
                </em>
                <Icon name="chevron" />
              </button>
            ))}
          </div>
        </Panel>
        {selected && (
          <Panel
            eyebrow={`${selected.id} · ${selected.regime}`}
            title={selected.title}
            className="case-detail"
          >
            <div className="case-toolbar">
              <span>Guardado automático en este navegador</span>
              <button onClick={deleteRecord} className="ui-action182 ui-danger182">Eliminar expediente</button>
            </div>
            <div className="workflow">
              {["Detectado", "Evaluación pendiente", "Propuesta", "Resuelto"].map(
                (stage, index) => {
                  const current = [
                    "Detectado",
                    "Evaluación pendiente",
                    "Propuesta",
                    "Resuelto",
                  ].indexOf(selected.stage);
                  return (
                    <span key={stage} className={index <= current ? "done" : ""}>
                      <i>{index + 1}</i>
                      {stage}
                    </span>
                  );
                },
              )}
            </div>
            <div className="case-fields">
              <label className="full">
                Elemento CMIS asociado
                <select
                  value={selected.indicatorId ?? ""}
                  onChange={(event) =>
                    update(selected.id, { indicatorId: event.target.value || undefined })
                  }
                >
                  <option value="">Sin indicador asociado</option>
                  {CMIS_CATALOG.map((indicator) => (
                    <option key={indicator.id} value={indicator.id}>
                      {indicator.id} · {indicator.name}
                    </option>
                  ))}
                </select>
              </label>
              {selected.indicatorId && catalogById.get(selected.indicatorId) && (
                <div className="catalog-link-summary full">
                  <b>{catalogById.get(selected.indicatorId)?.objective}</b>
                  <span>{catalogById.get(selected.indicatorId)?.provenance}</span>
                  <small>{catalogById.get(selected.indicatorId)?.calculation}</small>
                </div>
              )}
              <label>
                Fase
                <select
                  value={selected.stage}
                  onChange={(event) =>
                    update(selected.id, { stage: event.target.value as BreachRecord["stage"] })
                  }
                >
                  <option>Detectado</option>
                  <option>Evaluación pendiente</option>
                  <option>Propuesta</option>
                  <option>Resuelto</option>
                </select>
              </label>
              <label>
                Imputabilidad
                <select
                  value={selected.imputability}
                  onChange={(event) =>
                    update(selected.id, {
                      imputability: event.target.value as BreachRecord["imputability"],
                    })
                  }
                >
                  <option>Pendiente</option>
                  <option>No imputable</option>
                  <option>Imputable</option>
                </select>
              </label>
              <label>
                Factor corrector acordado
                <input
                  type="number"
                  min="0"
                  step=".1"
                  value={selected.correction}
                  onChange={(event) =>
                    update(selected.id, { correction: Number(event.target.value) })
                  }
                />
              </label>
              <label>
                Propuesta (%)
                <input
                  type="number"
                  min="0"
                  max={selected.regime === "PCAP" ? 10 : 100}
                  step=".1"
                  value={selected.proposal}
                  onChange={(event) =>
                    update(selected.id, { proposal: Number(event.target.value) })
                  }
                />
              </label>
              <label className="full">
                Fundamento
                <input
                  value={selected.basis}
                  onChange={(event) => update(selected.id, { basis: event.target.value })}
                />
              </label>
              <label className="full">
                Resultado observado
                <textarea
                  value={selected.observed}
                  onChange={(event) => update(selected.id, { observed: event.target.value })}
                />
              </label>
              <label className="full">
                Valor asignado / tratamiento PPT
                <textarea
                  value={selected.assigned}
                  onChange={(event) => update(selected.id, { assigned: event.target.value })}
                />
              </label>
              <label className="full">
                Evidencias
                <textarea
                  value={selected.evidence}
                  onChange={(event) => update(selected.id, { evidence: event.target.value })}
                />
              </label>
              <label className="full">
                Alegaciones
                <textarea
                  value={selected.allegation}
                  onChange={(event) => update(selected.id, { allegation: event.target.value })}
                />
              </label>
              <label className="full">
                Decisión del órgano de contratación
                <textarea
                  value={selected.decision}
                  onChange={(event) => update(selected.id, { decision: event.target.value })}
                />
              </label>
              <label>
                Porcentaje resuelto (%)
                <input
                  type="number"
                  min="0"
                  max={selected.regime === "PCAP" ? 10 : 100}
                  step=".1"
                  value={selected.resolved}
                  onChange={(event) =>
                    update(selected.id, { resolved: Number(event.target.value) })
                  }
                />
              </label>
            </div>
            <div className="validation-note">
              <Icon name="alert" />
              <span>
                El porcentaje resuelto solo debe registrarse tras la decisión competente. Cambiar la
                fase no aplica automáticamente ningún importe.
              </span>
            </div>
          </Panel>
        )}
      </div>

      <div className="contract-bottom">
        <Panel eyebrow="TRATAMIENTO ESPECIAL PPT" title="No medibles, muestras y estabilización">
          <div className="special-treatment">
            <div>
              <span>Indicador no medible o sin muestra significativa</span>
              <b>Asignar el valor objetivo</b>
              <p>Se conserva por separado el resultado observado y la causa de no medición.</p>
            </div>
            <div>
              <span>Indicador nuevo o modificado</span>
              <b>Estabilización: 3 meses</b>
              <p>Sujeta a acuerdo; no exime compromisos contractuales preexistentes.</p>
            </div>
          </div>
        </Panel>
        <Panel eyebrow="SEGUIMIENTO ECONÓMICO" title="Periodo de facturación y acumulado">
          <div className="economic-settings">
            <label>
              Importe de adjudicación simulado, IVA excluido
              <input
                type="number"
                min="0"
                value={contractAmount}
                onChange={(event) => setContractAmount(Number(event.target.value))}
              />
            </label>
            <span>Los importes no constituyen liquidación contractual.</span>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Concepto</th>
                  <th>Periodo</th>
                  <th>Acumulado</th>
                  <th>Importe acumulado</th>
                  <th>Límite</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Ajustes PPT</th>
                  <td>{formatPct(periodPpt, 1)}</td>
                  <td>{formatPct(pptResolved, 1)}</td>
                  <td>{formatNumber((pptResolved / 100) * contractAmount, 2)} €</td>
                  <td>Alerta &gt;10 %</td>
                </tr>
                <tr>
                  <th>Penalidades PCAP</th>
                  <td>{formatPct(periodPcap, 1)}</td>
                  <td>{formatPct(pcapResolved, 1)}</td>
                  <td>{formatNumber((pcapResolved / 100) * contractAmount, 2)} €</td>
                  <td>10 % individual · 50 % acumulado</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    </div>
  );
}

type ReportStatus = "Borrador" | "En revisión" | "Validado";
type SavedReport = {
  key: string;
  identifier: string;
  version: number;
  status: ReportStatus;
  period: string;
  generatedAt: string;
  responsible: string;
  blocks: number[];
  observations: string;
  conclusions: string;
  recommendations: string;
};
const REPORT_STORAGE_KEY = scope156("CMIS-BETA:cmis-informes-v1");
const loadSavedReports = (): SavedReport[] => {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(REPORT_STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? (parsed as SavedReport[]) : [];
  } catch {
    return [];
  }
};

function ReportActivityChart({ data, year }: { data: DataRow[]; year: number }) {
  const points = data.filter((row) => row.year === year).sort((a, b) => a.month - b.month);
  const max = Math.max(1, ...points.flatMap((row) => [row.opened, row.closed]));
  return (
    <div className="report-activity-chart">
      {points.map((row) => (
        <div
          key={row.month}
          aria-label={`${MONTHS[row.month - 1]}: registradas ${formatNumber(row.opened)}, cerradas ${formatNumber(row.closed)}`}
        >
          <div>
            <i className="opened" style={{ height: `${(row.opened / max) * 100}%` }} />
            <i className="closed" style={{ height: `${(row.closed / max) * 100}%` }} />
          </div>
          <span>{MONTHS_SHORT[row.month - 1]}</span>
        </div>
      ))}
    </div>
  );
}

function Report({
  periodTitle,
  rows,
  previousLabel,
  compliant,
  evaluable,
  olaNumerator,
  olaDenominator,
  satisfaction,
  opened,
  closed,
  actions,
  contractActions,
  breaches,
  data,
  year,
  periodEnd,
  frequency,
  previous,
}: {
  periodTitle: string;
  rows: DataRow[];
  previousLabel: string;
  compliant: number;
  evaluable: number;
  olaNumerator: number;
  olaDenominator: number;
  satisfaction: number | null;
  opened: number;
  closed: number;
  actions: ActionItem[];
  contractActions: CorrectiveAction[];
  breaches: BreachRecord[];
  data: DataRow[];
  year: number;
  periodEnd: number;
  frequency: Frequency;
  previous: DataRow[];
}) {
  const periodicity =
    frequency === 1
      ? "Mensual"
      : frequency === 3
        ? "Trimestral"
        : frequency === 6
          ? "Semestral"
          : "Anual";
  const baseIdentifier = `CMIS-INF-${isDefault156?"":activeService156.id+"-"}${year}-${String(periodEnd).padStart(2, "0")}`;
  const [identifier, setIdentifier] = useState(baseIdentifier);
  const [version, setVersion] = useState(1);
  const [reportStatus, setReportStatus] = useState<ReportStatus>("Borrador");
  const [responsible, setResponsible] = useState("CGP, con apoyo de la PMO");
  const [generatedAt, setGeneratedAt] = useState(new Date().toISOString());
  const [includedBlocks, setIncludedBlocks] = useState<number[]>([1, 2, 3, 4, 5, 6, 7]);
  const [observations, setObservations] = useState("");
  const [manualConclusions, setManualConclusions] = useState("");
  const [recommendations, setRecommendations] = useState("");
  const [savedReports, setSavedReports] = useState<SavedReport[]>(loadSavedReports);
  const [reportNotice, setReportNotice] = useState("");
  const previewRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.localStorage.setItem(REPORT_STORAGE_KEY, JSON.stringify(savedReports));
  }, [savedReports]);
  useEffect(() => {
    setIdentifier(baseIdentifier);
    setVersion(1);
    setGeneratedAt(new Date().toISOString());
  }, [baseIdentifier]);

  const failures = ans.filter((indicator) => state(value(rows, indicator), indicator) === "bad");
  const risks = ans.filter((indicator) => state(value(rows, indicator), indicator) === "risk");
  const previousEvaluable = ans.filter(
    (indicator) => state(value(previous, indicator), indicator) !== "na",
  );
  const previousCompliant = previousEvaluable.filter((indicator) =>
    ["good", "risk"].includes(state(value(previous, indicator), indicator)),
  );
  const ansResult = evaluable ? (compliant / evaluable) * 100 : null;
  const previousAns = previousEvaluable.length
    ? (previousCompliant.length / previousEvaluable.length) * 100
    : null;
  const olaResult = olaDenominator ? (olaNumerator / olaDenominator) * 100 : null;
  const periodStart = periodEnd - frequency + 1;
  const relevantBreaches = breaches.filter((record) => {
    const [recordMonthName, recordYear] = record.period.split(" ");
    const recordMonth = MONTHS.indexOf(recordMonthName) + 1;
    return Number(recordYear) === year && recordMonth >= periodStart && recordMonth <= periodEnd;
  });
  const pptRecords = relevantBreaches.filter((record) => record.regime === "PPT");
  const pcapRecords = relevantBreaches.filter((record) => record.regime === "PCAP");
  const approvedPpt = pptRecords.reduce((total, record) => total + (record.approvedAmount ?? 0), 0);
  const approvedPcap = pcapRecords.reduce(
    (total, record) => total + (record.approvedAmount ?? 0),
    0,
  );
  const pendingProposals = relevantBreaches.filter(
    (record) =>
      (record.proposal > 0 || (record.proposedAmount ?? 0) > 0) && record.stage !== "Resuelto",
  );
  const periodActions = contractActions.filter((action) =>
    relevantBreaches.some((record) => record.id === action.sourceId),
  );
  const generatedDate = new Date(generatedAt).toLocaleString("es-ES", {
    dateStyle: "long",
    timeStyle: "short",
  });
  const toggleBlock = (block: number) =>
    setIncludedBlocks((current) =>
      current.includes(block) ? current.filter((item) => item !== block) : [...current, block],
    );
  const generateReport = () => {
    setGeneratedAt(new Date().toISOString());
    setReportNotice(`Informe ${identifier} v${version} actualizado con los datos del periodo.`);
  };
  const saveDraft = () => {
    const report: SavedReport = {
      key: `${identifier}-v${version}`,
      identifier,
      version,
      status: reportStatus,
      period: periodTitle,
      generatedAt,
      responsible,
      blocks: includedBlocks,
      observations,
      conclusions: manualConclusions,
      recommendations,
    };
    setSavedReports((current) => [report, ...current.filter((item) => item.key !== report.key)]);
    setReportNotice(`${report.key} guardado localmente.`);
  };
  const loadDraft = (draft: SavedReport) => {
    setIdentifier(draft.identifier);
    setVersion(draft.version);
    setReportStatus(draft.status);
    setGeneratedAt(draft.generatedAt);
    setResponsible(draft.responsible);
    setIncludedBlocks(draft.blocks);
    setObservations(draft.observations);
    setManualConclusions(draft.conclusions);
    setRecommendations(draft.recommendations);
    setReportNotice(`${draft.key} cargado para consulta.`);
  };
  const newVersion = () => {
    setVersion((current) => current + 1);
    setReportStatus("Borrador");
    setGeneratedAt(new Date().toISOString());
    setReportNotice("Nueva versión preparada. Guarda el borrador para incorporarla al histórico.");
  };
  const printReport = (pdf = false) => {
    setReportNotice(
      pdf
        ? "Selecciona «Guardar como PDF» en el diálogo de impresión del navegador."
        : "Vista de impresión preparada.",
    );
    window.print();
  };
  const exportIndicators = () => {
    const escape = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`;
    const header = [
      "ID",
      "Familia",
      "Indicador",
      "Categoría",
      "Objetivo",
      "Resultado",
      "Desviación",
      "Tendencia",
      "Estado",
      "Periodo",
    ];
    const lines = CMIS_CATALOG.map((indicator) => {
      const measurement = catalogResult(rows, indicator);
      return [
        indicator.id,
        indicator.family,
        indicator.name,
        indicator.category,
        indicator.objective,
        measurement.result,
        catalogDeviation(rows, indicator),
        catalogTrend(rows, previous, indicator).text,
        measurement.status,
        periodTitle,
      ]
        .map(escape)
        .join(";");
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([`\uFEFF${header.map(escape).join(";")}\n${lines.join("\n")}`], {
        type: "text/csv;charset=utf-8",
      }),
    );
    link.download = `${identifier}_v${version}_indicadores.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const reportPresets: Record<string, number[]> = {
    "Integral": [1,2,3,4,5,6,7,8],
    "Ejecutivo": [1,5,6,7],
    "ANS/SLA y OLA": [3,5,8],
    "Calidad y KPI": [2,4,7,8],
    "Desviaciones y acciones": [5,6,7],
    "Calidad de mediciones": [8],
  };
  const exportHtml155 = () => {
    if (!previewRef.current || !includedBlocks.length) return;
    const css = Array.from(document.styleSheets).map(sheet => {
      try { return Array.from(sheet.cssRules).map(rule => rule.cssText).join("\n"); }
      catch { return ""; }
    }).join("\n");
    const doc = document.implementation.createHTMLDocument("CMIS · " + identifier);
    doc.documentElement.lang = "es";
    const meta = doc.createElement("meta"); meta.setAttribute("charset","utf-8"); doc.head.prepend(meta);
    const style = doc.createElement("style");
    style.textContent = css + "\nbody{margin:0;padding:24px;background:#fff;color:#172033}.report{max-width:1100px;margin:auto}.no-print{display:none!important}@media print{body{padding:0}}";
    doc.head.append(style);
    const copy = previewRef.current.cloneNode(true) as HTMLElement;
    copy.querySelectorAll("button,input,select,textarea,script,.no-print").forEach(el=>el.remove());
    doc.body.append(doc.importNode(copy,true));
    const url = URL.createObjectURL(new Blob(["<!doctype html>\n"+doc.documentElement.outerHTML],{type:"text/html;charset=utf-8"}));
    const link=document.createElement("a"); link.href=url; link.download=identifier.replace(/[^a-zA-Z0-9_-]/g,"_")+"_v"+version+".html"; link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    setReportNotice("Informe HTML exportado con los bloques seleccionados.");
  };
  const blockTitles = [
    "Resumen ejecutivo",
    "Actividad del servicio",
    "Cumplimiento de ANS/SLA y OLA",
    "Calidad, experiencia de usuario y eficiencia",
    "Incumplimientos, penalizaciones y penalidades",
    "Acciones correctivas, acuerdos y seguimiento",
    "Conclusiones y mejora continua",
    "Calidad y cobertura de mediciones",
  ];

  return (
    <div className="report-workspace">
      <aside className="report-controls no-print">
        <div className="report-controls-head">
          <span>GENERADOR CMIS</span>
          <h2>Configurar informe</h2>
          <p>
            {periodicity} · {periodTitle}
          </p>
        </div>
        <div className="report-control-fields">
          <label>
            Identificador
            <input value={identifier} onChange={(event) => setIdentifier(event.target.value)} />
          </label>
          <label>
            Versión
            <input
              type="number"
              min="1"
              value={version}
              onChange={(event) => setVersion(Number(event.target.value))}
            />
          </label>
          <label>
            Estado
            <select
              value={reportStatus}
              onChange={(event) => setReportStatus(event.target.value as ReportStatus)}
            >
              <option>Borrador</option>
              <option>En revisión</option>
              <option>Validado</option>
            </select>
          </label>
          <label>
            Responsable
            <input value={responsible} onChange={(event) => setResponsible(event.target.value)} />
          </label>
        </div>
        <div className="block-selector">
          <b>Plantillas de informe · CAM-155</b>
          <div className="report-control-fields"><select aria-label="Plantilla de informe" value={Object.keys(reportPresets).find(k=>reportPresets[k].length===includedBlocks.length&&reportPresets[k].every(b=>includedBlocks.includes(b)))??"Personalizado"} onChange={e=>{if(reportPresets[e.target.value])setIncludedBlocks([...reportPresets[e.target.value]]);}}>
            <option disabled>Personalizado</option>
            {Object.keys(reportPresets).map(k=><option key={k}>{k}</option>)}
          </select></div>
          <b>Bloques incluidos</b>
          {blockTitles.map((title, index) => (
            <label key={title}>
              <input
                type="checkbox"
                checked={includedBlocks.includes(index + 1)}
                onChange={() => toggleBlock(index + 1)}
              />
              <span>{index + 1}</span>
              {title}
            </label>
          ))}
        </div>
        <div className="report-manual-fields">
          <label>
            Observaciones manuales
            <textarea
              value={observations}
              onChange={(event) => setObservations(event.target.value)}
              placeholder="Observaciones para el periodo…"
            />
          </label>
          <label>
            Conclusiones manuales
            <textarea
              value={manualConclusions}
              onChange={(event) => setManualConclusions(event.target.value)}
              placeholder="Conclusiones validadas…"
            />
          </label>
          <label>
            Recomendaciones
            <textarea
              value={recommendations}
              onChange={(event) => setRecommendations(event.target.value)}
              placeholder="Propuestas de mejora y optimización…"
            />
          </label>
        </div>
        <div className="report-control-actions">
          <button onClick={generateReport}>
            <Icon name="file" />
            Generar informe
          </button>
          <button onClick={saveDraft}>
            <Icon name="download" />
            Guardar borrador
          </button>
          <button onClick={newVersion}>
            <Icon name="plus" />
            Nueva versión
          </button>
          <button onClick={() => previewRef.current?.scrollIntoView({ behavior: "smooth" })}>
            <Icon name="grid" />
            Vista previa
          </button>
          <button onClick={() => printReport()}>
            <Icon name="print" />
            Imprimir
          </button>
          <button onClick={() => printReport(true)}>
            <Icon name="file" />
            Exportar PDF
          </button>
          <button onClick={exportHtml155} disabled={!includedBlocks.length}><Icon name="download" /> Exportar HTML</button>
          <button onClick={exportIndicators}>
            <Icon name="download" />
            Exportar CSV
          </button>
        </div>
        {reportNotice && <div className="report-notice">{reportNotice}</div>}
        <div className="report-history">
          <b>Histórico local</b>
          {savedReports
            .filter((item) => item.period === periodTitle)
            .map((draft) => (
              <button key={draft.key} onClick={() => loadDraft(draft)}>
                <span>
                  {draft.identifier} · v{draft.version}
                </span>
                <small>
                  {draft.status} · {new Date(draft.generatedAt).toLocaleDateString("es-ES")}
                </small>
              </button>
            ))}
          {!savedReports.some((item) => item.period === periodTitle) && (
            <p>Sin borradores guardados para este periodo.</p>
          )}
        </div>
      </aside>

      <article className="report report-v2" ref={previewRef}>
        <header className="report-institutional-header">
          <div className="report-brand">
            <span>CMIS</span>
            <div>
              <b>Cuadro de Mando Integral del Servicio</b>
              <small>Informe de seguimiento · {activeService156.name}</small>
            </div>
          </div>
          <div className="report-header-period">
            <small>Periodo de referencia</small>
            <b>{periodTitle}</b>
            <span>{periodicity}</span>
          </div>
        </header>
        <section className="report-identification">
          <div>
            <span>Identificador</span>
            <b>{identifier}</b>
          </div>
          <div>
            <span>Versión</span>
            <b>{version}</b>
          </div>
          <div>
            <span>Fecha de generación</span>
            <b>{generatedDate}</b>
          </div>
          <div>
            <span>Responsable</span>
            <b>{responsible}</b>
          </div>
          <div>
            <span>Estado</span>
            <b
              className={`report-status report-status-${reportStatus.toLowerCase().replace(" ", "-")}`}
            >
              {reportStatus}
            </b>
          </div>
          <div>
            <span>Destinatario principal</span>
            <b>Comité de Seguimiento</b>
          </div>
        </section>
        <div className="report-academic-note">
          <Icon name="info" />
          <span>
            <b>Prototipo académico.</b> Datos, resultados, expedientes y acuerdos simulados. Este
            informe no acredita la prestación real ni sustituye decisiones contractuales.
          </span>
        </div>

        {includedBlocks.includes(8) && (
          <section className="report-block">
            <div className="report-block-title"><span>08</span><div><small>BLOQUE 8</small><h2>Calidad y cobertura de mediciones</h2></div></div>
            <p>Meses disponibles: {new Set(rows.map(r=>r.month)).size} de {frequency}. {rows.length<frequency?"Periodo incompleto; interpretar resultados con cautela.":"Consultar la validez de cada indicador."}</p>
            <div className="table-wrap"><table><thead><tr><th>Familia</th><th>Indicadores con resultado</th><th>Sin resultado numérico</th></tr></thead><tbody>
              {(["ANS","OLA","KPI"] as const).map(f=>{const entries=CMIS_CATALOG.filter(i=>i.family===f);const measured=entries.filter(i=>{const n=catalogResult(rows,i).numeric;return n!==null&&Number.isFinite(n);}).length;return <tr key={f}><th>{f}</th><td>{measured} / {entries.length}</td><td>{entries.length-measured}</td></tr>;})}
            </tbody></table></div>
            <p>La cobertura no acredita cumplimiento. Los indicadores anuales pueden no ser aplicables a periodos parciales. Datos simulados.</p>
          </section>
        )}
        {includedBlocks.includes(1) && (
          <section className="report-block">
            <div className="report-block-title">
              <span>01</span>
              <div>
                <small>BLOQUE 1</small>
                <h2>Resumen ejecutivo</h2>
              </div>
            </div>
            <div className="report-summary-grid">
              <article>
                <span>Cumplimiento ANS/SLA</span>
                <b>{formatPct(ansResult)}</b>
                <small>
                  {compliant}/{evaluable} evaluables
                </small>
              </article>
              <article className="ola">
                <span>OLA en plazo</span>
                <b>{formatPct(olaResult)}</b>
                <small>Sin umbral agregado</small>
              </article>
              <article className="kpi">
                <span>Satisfacción</span>
                <b>{formatPct(satisfaction, 0)}</b>
                <small>ANS-SAT · objetivo &gt;80 %</small>
              </article>
              <article className="activity">
                <span>Actividad</span>
                <b>{formatNumber(opened)}</b>
                <small>{formatNumber(closed)} cerradas</small>
              </article>
              <article className="bad">
                <span>Incumplimientos</span>
                <b>{failures.length}</b>
                <small>{risks.length} en riesgo</small>
              </article>
            </div>
            <div className="executive-narrative">
              <p>
                El cumplimiento de ANS/SLA es {formatPct(ansResult)}. Frente a {previousLabel}, la
                variación es{" "}
                {ansResult != null && previousAns != null
                  ? `${ansResult - previousAns >= 0 ? "+" : ""}${formatNumber(ansResult - previousAns, 1)} pp`
                  : "no evaluable"}
                . Se han registrado {formatNumber(opened)} solicitudes y quedan{" "}
                {formatNumber(rows.at(-1)?.backlog ?? null)} incidencias pendientes.
              </p>
              <p>
                <b>Atención requerida:</b>{" "}
                {failures.length
                  ? `${failures.length} controles ANS incumplidos requieren análisis de causa.`
                  : "No se detectan incumplimientos ANS en el periodo."}{" "}
                Los OLA y KPI sin umbral se analizan como desviaciones operativas.
              </p>
              {observations && (
                <p>
                  <b>Observaciones:</b> {observations}
                </p>
              )}
            </div>
          </section>
        )}

        {includedBlocks.includes(2) && (
          <section className="report-block">
            <div className="report-block-title">
              <span>02</span>
              <div>
                <small>BLOQUE 2</small>
                <h2>Actividad del servicio</h2>
              </div>
            </div>
            <div className="report-two-columns">
              <div>
                <h3>Volumen y situación</h3>
                <table>
                  <tbody>
                    <tr>
                      <th>Incidencias registradas</th>
                      <td>{formatNumber(sum(rows, "incidents"))}</td>
                    </tr>
                    <tr>
                      <th>Peticiones registradas</th>
                      <td>{formatNumber(sum(rows, "requests"))}</td>
                    </tr>
                    <tr>
                      <th>Solicitudes cerradas</th>
                      <td>{formatNumber(closed)}</td>
                    </tr>
                    <tr>
                      <th>Backlog de incidencias</th>
                      <td>{formatNumber(rows.at(-1)?.backlog ?? null)}</td>
                    </tr>
                    <tr>
                      <th>Incidencias P1</th>
                      <td>{formatNumber(sum(rows, "p1count"))}</td>
                    </tr>
                    <tr>
                      <th>P2 / P3 por volumen</th>
                      <td>Pendiente de configuración</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div>
                <h3>Canales de entrada</h3>
                {[
                  ["Portal web", "web"],
                  ["Correo", "email"],
                  ["Teléfono", "phone"],
                  ["Presencial", "onsite"],
                ].map(([label, key]) => (
                  <div className="report-bar" key={key}>
                    <span>{label}</span>
                    <div>
                      <i style={{ width: `${opened ? (sum(rows, key) / opened) * 100 : 0}%` }} />
                    </div>
                    <b>{formatNumber(sum(rows, key))}</b>
                  </div>
                ))}
                <h3>Niveles de soporte</h3>
                <p>
                  N1: {formatPct(ratio(rows, "n1"))} · N2: {formatPct(ratio(rows, "n2"))} · Otros
                  niveles: {formatPct(ratio(rows, "other"))} · Proveedor externo:{" "}
                  {formatPct(ratio(rows, "external"))}.
                </p>
              </div>
            </div>
            <h3>Evolución de solicitudes registradas y cerradas</h3>
            <ReportActivityChart data={data} year={year} />
            <div className="report-chart-legend">
              <span>
                <i className="opened" />
                Registradas
              </span>
              <span>
                <i className="closed" />
                Cerradas
              </span>
            </div>
          </section>
        )}

        {includedBlocks.includes(3) && (
          <section className="report-block">
            <div className="report-block-title">
              <span>03</span>
              <div>
                <small>BLOQUE 3</small>
                <h2>Cumplimiento de ANS/SLA y OLA</h2>
              </div>
            </div>
            <div className="report-catalog-summary">
              <span>
                <b>20</b> controles ANS/SLA
              </span>
              <span className="ola">
                <b>6</b> objetivos OLA
              </span>
              <span>
                <b>
                  {
                    CMIS_CATALOG.filter(
                      (indicator) =>
                        ["ANS", "OLA"].includes(indicator.family) &&
                        catalogResult(rows, indicator).numeric == null,
                    ).length
                  }
                </b>{" "}
                sin medición
              </span>
            </div>
            <div className="table-wrap">
              <table className="report-results-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Indicador</th>
                    <th>Objetivo</th>
                    <th>Resultado</th>
                    <th>Desviación</th>
                    <th>Tendencia</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {CMIS_CATALOG.filter((indicator) =>
                    ["ANS", "OLA"].includes(indicator.family),
                  ).map((indicator) => {
                    const measurement = catalogResult(rows, indicator);
                    return (
                      <tr key={indicator.id}>
                        <td>
                          <code>{indicator.id}</code>
                        </td>
                        <th>{indicator.name}</th>
                        <td>{indicator.objective}</td>
                        <td>{measurement.result}</td>
                        <td>{catalogDeviation(rows, indicator)}</td>
                        <td>{catalogTrend(rows, previous, indicator).text}</td>
                        <td>
                          <span
                            className={`detail-state state-${catalogStateGroup(measurement.status).toLowerCase()}`}
                          >
                            <i />
                            {measurement.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {includedBlocks.includes(4) && (
          <section className="report-block">
            <div className="report-block-title">
              <span>04</span>
              <div>
                <small>BLOQUE 4</small>
                <h2>Calidad, experiencia de usuario y eficiencia</h2>
              </div>
            </div>
            <div className="report-summary-grid compact">
              <article className="kpi">
                <span>Satisfacción</span>
                <b>{formatPct(satisfaction, 0)}</b>
              </article>
              <article className="kpi">
                <span>FCR</span>
                <b>{catalogResult(rows, catalogById.get("KPI-12")!).result}</b>
              </article>
              <article className="kpi">
                <span>Ocupación</span>
                <b>{catalogResult(rows, catalogById.get("KPI-28")!).result}</b>
              </article>
              <article className="kpi">
                <span>Conocimiento</span>
                <b>{catalogResult(rows, catalogById.get("KPI-23")!).result}</b>
              </article>
            </div>
            {[
              ...new Set(
                CMIS_CATALOG.filter((indicator) => indicator.family === "KPI").map(
                  (indicator) => indicator.category,
                ),
              ),
            ].map((category) => (
              <div className="report-kpi-group" key={category}>
                <h3>{category}</h3>
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Indicador</th>
                      <th>Resultado</th>
                      <th>Tendencia</th>
                      <th>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CMIS_CATALOG.filter(
                      (indicator) => indicator.family === "KPI" && indicator.category === category,
                    ).map((indicator) => {
                      const measurement = catalogResult(rows, indicator);
                      return (
                        <tr key={indicator.id}>
                          <td>
                            <code>{indicator.id}</code>
                          </td>
                          <th>{indicator.name}</th>
                          <td>{measurement.result}</td>
                          <td>{catalogTrend(rows, previous, indicator).text}</td>
                          <td>{measurement.status}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ))}
            <h3>Evolución de ANS y satisfacción</h3>
            <EvolutionChart
              data={data.filter((row) => row.year === year)}
              activeMonth={periodEnd}
            />
          </section>
        )}

        {includedBlocks.includes(5) && (
          <section className="report-block">
            <div className="report-block-title">
              <span>05</span>
              <div>
                <small>BLOQUE 5</small>
                <h2>Incumplimientos, penalizaciones y penalidades</h2>
              </div>
            </div>
            <div className="report-summary-grid compact">
              <article className="bad">
                <span>Expedientes</span>
                <b>{relevantBreaches.length}</b>
              </article>
              <article>
                <span>PPT</span>
                <b>{pptRecords.length}</b>
                <small>Aprobado: {formatNumber(approvedPpt, 2)} €</small>
              </article>
              <article>
                <span>PCAP</span>
                <b>{pcapRecords.length}</b>
                <small>Aprobado: {formatNumber(approvedPcap, 2)} €</small>
              </article>
              <article className="activity">
                <span>Propuestas pendientes</span>
                <b>{pendingProposals.length}</b>
              </article>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Expediente</th>
                    <th>Tipo</th>
                    <th>Indicador</th>
                    <th>Imputabilidad</th>
                    <th>Propuesto</th>
                    <th>Aprobado</th>
                    <th>Tramitación</th>
                  </tr>
                </thead>
                <tbody>
                  {relevantBreaches.map((record) => (
                    <tr key={record.id}>
                      <th>
                        {record.id} · {record.title}
                      </th>
                      <td>{record.regime}</td>
                      <td>{record.indicatorId ?? "Sin indicador"}</td>
                      <td>{record.imputability}</td>
                      <td>{formatNumber(record.proposedAmount ?? 0, 2)} €</td>
                      <td>{formatNumber(record.approvedAmount ?? 0, 2)} €</td>
                      <td>{record.reviewStep ?? record.stage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="report-caution">
              Las desviaciones OLA y KPI no generan penalizaciones automáticas. Los importes solo
              reflejan registros simulados introducidos en el módulo contractual.
            </p>
          </section>
        )}

        {includedBlocks.includes(6) && (
          <section className="report-block">
            <div className="report-block-title">
              <span>06</span>
              <div>
                <small>BLOQUE 6</small>
                <h2>Acciones correctivas, acuerdos y seguimiento</h2>
              </div>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Acción</th>
                    <th>Origen</th>
                    <th>Descripción</th>
                    <th>Responsable</th>
                    <th>Fecha objetivo</th>
                    <th>Estado</th>
                    <th>Eficacia</th>
                  </tr>
                </thead>
                <tbody>
                  {periodActions.map((action) => (
                    <tr key={action.id}>
                      <td>
                        <code>{action.id}</code>
                      </td>
                      <td>{action.sourceId}</td>
                      <th>{action.description}</th>
                      <td>{action.owner}</td>
                      <td>{action.due || "Sin fecha"}</td>
                      <td>{action.status}</td>
                      <td>{action.effectiveness}</td>
                    </tr>
                  ))}
                  {!periodActions.length && (
                    <tr>
                      <td colSpan={7}>Sin acciones contractuales asociadas al periodo.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <h3>Acciones operativas del cuadro de mando</h3>
            <ActionsTable items={actions} />
            <div className="report-governance">
              <b>Acuerdos y compromisos:</b> consultar las decisiones y evidencias registradas en
              cada expediente. No se incorporan acuerdos reales; los ejemplos del prototipo son
              simulados. El Comité de Seguimiento revisa mensualmente resultados y acciones; el
              Comité Estratégico revisa trimestralmente tendencias e impacto.
            </div>
          </section>
        )}

        {includedBlocks.includes(7) && (
          <section className="report-block">
            <div className="report-block-title">
              <span>07</span>
              <div>
                <small>BLOQUE 7</small>
                <h2>Conclusiones y mejora continua</h2>
              </div>
            </div>
            <div className="conclusion-grid">
              <div>
                <h3>Valoración global</h3>
                <p>
                  {manualConclusions ||
                    `El periodo presenta un cumplimiento ANS/SLA de ${formatPct(ansResult)} y ${failures.length} incumplimientos evaluables. La valoración definitiva requiere revisión del CGP y validación en los órganos de gobernanza.`}
                </p>
              </div>
              <div>
                <h3>Riesgos y oportunidades</h3>
                <p>
                  {failures.length
                    ? "Analizar las causas de los controles incumplidos y verificar su imputabilidad."
                    : "Mantener la vigilancia de los indicadores en riesgo y de las tendencias operativas."}{" "}
                  La disponibilidad del catálogo integrado permite reforzar la trazabilidad y la
                  calidad de la medición.
                </p>
              </div>
              <div>
                <h3>Recomendaciones y optimización</h3>
                <p>
                  {recommendations ||
                    "Completar las mediciones pendientes, validar los OLA durante la transición y revisar la eficacia de las acciones abiertas sin crear nuevos compromisos contractuales."}
                </p>
              </div>
              <div>
                <h3>Prioridades del siguiente periodo</h3>
                <p>
                  Seguimiento de{" "}
                  {contractActions.filter((action) => action.status !== "Cerrada").length} acciones
                  abiertas, revisión de evidencias y actualización del histórico. Las prioridades se
                  someterán al Comité de Seguimiento.
                </p>
              </div>
            </div>
          </section>
        )}

        <footer className="report-print-footer">
          <span>
            {identifier} · v{version} · {reportStatus}
          </span>
          <span>CMIS · Datos simulados con finalidad académica</span>
          <span className="page-counter">Página</span>
        </footer>
      </article>
    </div>
  );
}

function LegacyReport(props: {
  periodTitle: string;
  rows: DataRow[];
  previousLabel: string;
  compliant: number;
  evaluable: number;
  olaNumerator: number;
  olaDenominator: number;
  satisfaction: number | null;
  opened: number;
  closed: number;
  actions: ActionItem[];
}) {
  const failures = ans.filter(
    (indicator) => state(value(props.rows, indicator), indicator) === "bad",
  );
  const risks = ans.filter(
    (indicator) => state(value(props.rows, indicator), indicator) === "risk",
  );
  return (
    <article className="report">
      <div className="report-cover">
        <span>BORRADOR AUTOMÁTICO</span>
        <h2>Informe mensual de seguimiento CMIS</h2>
        <p>{props.periodTitle}</p>
        <div>
          <small>Responsable de elaboración</small>
          <b>CGP con apoyo de la PMO</b>
          <small>Destinatario principal</small>
          <b>Comité de Seguimiento</b>
        </div>
      </div>
      <section>
        <span className="report-number">01</span>
        <div>
          <h3>Resumen ejecutivo</h3>
          <p>
            Durante el periodo se han cumplido{" "}
            <b>
              {props.compliant} de {props.evaluable} mediciones evaluables
            </b>
            , incluyendo los indicadores clasificados en riesgo. Se registraron{" "}
            {formatNumber(props.opened)} solicitudes y se cerraron {formatNumber(props.closed)}. La
            comparación de referencia corresponde a {props.previousLabel}.
          </p>
          <div className="report-highlights">
            <span>
              <b>{failures.length}</b> incumplimientos
            </span>
            <span>
              <b>{risks.length}</b> indicadores en riesgo
            </span>
            <span>
              <b>{formatPct(props.satisfaction, 0)}</b> satisfacción
            </span>
          </div>
        </div>
      </section>
      <section>
        <span className="report-number">02</span>
        <div>
          <h3>Cumplimiento de los ANS</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Indicador</th>
                  <th>Objetivo</th>
                  <th>Resultado</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {ans.map((indicator) => (
                  <tr key={indicator.id}>
                    <th>{indicator.label}</th>
                    <td>{objective(indicator)}</td>
                    <td>{formatPct(value(props.rows, indicator))}</td>
                    <td>{stateLabel[state(value(props.rows, indicator), indicator)]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section>
        <span className="report-number">03</span>
        <div>
          <h3>Indicadores adicionales de calidad y eficiencia</h3>
          <p>
            La satisfacción de usuarios alcanza el {formatPct(props.satisfaction)}. El cumplimiento
            operativo de OLA es del{" "}
            {formatPct(
              props.olaDenominator ? (props.olaNumerator / props.olaDenominator) * 100 : null,
            )}
            , equivalente a {formatNumber(props.olaNumerator)} de{" "}
            {formatNumber(props.olaDenominator)} actuaciones en plazo.
          </p>
          <div className="table-wrap report-data-table">
            <table>
              <thead>
                <tr>
                  <th>Indicador adicional</th>
                  <th>Resultado</th>
                  <th>Consideración</th>
                </tr>
              </thead>
              <tbody>
                {["KPI-12", "KPI-18", "KPI-30", "KPI-28"].map((id) => {
                  const indicator = catalogById.get(id);
                  if (!indicator) return null;
                  const measurement = catalogResult(props.rows, indicator);
                  return (
                    <tr key={id}>
                      <th>
                        <code>{id}</code> · {indicator.name}
                      </th>
                      <td>{measurement.result}</td>
                      <td>{indicator.objective}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section>
        <span className="report-number">04</span>
        <div>
          <h3>Análisis de volumen y tipologías</h3>
          <p>
            Se han registrado {formatNumber(props.opened)} solicitudes:{" "}
            {formatNumber(sum(props.rows, "incidents"))} incidencias y{" "}
            {formatNumber(sum(props.rows, "requests"))} peticiones. Durante el periodo se cerraron{" "}
            {formatNumber(props.closed)} registros.
          </p>
          <div className="report-volume">
            {[
              ["Portal web", "web"],
              ["Correo", "email"],
              ["Teléfono", "phone"],
              ["Presencial", "onsite"],
            ].map(([label, key]) => (
              <div key={key}>
                <span>{label}</span>
                <b>{formatNumber(sum(props.rows, key))}</b>
                <i>
                  {formatPct(props.opened ? (sum(props.rows, key) / props.opened) * 100 : null, 0)}
                </i>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section>
        <span className="report-number">05</span>
        <div>
          <h3>Incidencias relevantes y gestión operativa</h3>
          <p>
            Se registraron {formatNumber(sum(props.rows, "p1count"))} incidencias P1,{" "}
            {formatNumber(sum(props.rows, "complaints"))} quejas o reclamaciones y{" "}
            {formatNumber(sum(props.rows, "recurring"))} incidencias recurrentes. Los casos
            relevantes deben analizarse individualmente con su trazabilidad operativa, sin inferir
            automáticamente imputabilidad ni consecuencias contractuales.
          </p>
          <div className="report-callout">
            <Icon name="info" />
            <span>
              Las desviaciones detectadas se revisan mensualmente junto con sus causas, evidencias y
              medidas de contención.
            </span>
          </div>
        </div>
      </section>
      <section>
        <span className="report-number">06</span>
        <div>
          <h3>Plan de acción y mejora continua</h3>
          <ActionsTable items={props.actions} />
          <p className="report-after-table">
            El Comité de Seguimiento realiza la revisión mensual de resultados, desviaciones y
            acciones correctivas, incluyendo responsables, fechas objetivo y estado de ejecución.
          </p>
        </div>
      </section>
      <section>
        <span className="report-number">07</span>
        <div>
          <h3>Seguimiento de acuerdos anteriores</h3>
          <div className="table-wrap report-data-table">
            <table>
              <thead>
                <tr>
                  <th>Acuerdo simulado</th>
                  <th>Responsable</th>
                  <th>Situación</th>
                  <th>Próxima revisión</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Ajuste de cobertura en franjas de mayor demanda</th>
                  <td>CGP</td>
                  <td>En seguimiento</td>
                  <td>Comité de Seguimiento</td>
                </tr>
                <tr>
                  <th>Revisión del circuito de registro no web</th>
                  <td>CGP / PMO</td>
                  <td>Abierto</td>
                  <td>Próxima sesión mensual</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="report-governance">
            <b>Gobernanza:</b> el Comité de Seguimiento revisa mensualmente resultados,
            desviaciones, acciones correctivas y acuerdos pendientes. El Comité Estratégico revisa
            trimestralmente las tendencias, el impacto de las mejoras implantadas y las propuestas
            de optimización del servicio.
          </p>
        </div>
      </section>
      <div className="report-disclaimer">
        <Icon name="info" />
        <p>
          <b>Documento para revisión.</b> Este borrador no sustituye la validación del informe, la
          evaluación de imputabilidad ni el tratamiento contractual de penalidades. Todos los datos
          son simulados. Elaborado por el CGP con apoyo de la PMO para su presentación al Comité de
          Seguimiento.
        </p>
      </div>
    </article>
  );
}

const areas74 = [
  { id: "resumen", title: "Resumen", text: "Estado general, alertas y evolución", icon: "▦", views: [["resumen", "Vista resumen"]] },
  { id: "medicion", title: "Medición", text: "Indicadores e incumplimientos", icon: "✓", views: [["detalle", "Detalle de indicadores"], ["incumplimientos", "Incumplimientos y penalizaciones"]] },
  { id: "documentar", title: "Documentar", text: "Informe de seguimiento e intercambio ETP / SCSP", icon: "▧", views: [["informe", "Informe de seguimiento"], ["intercambio", "Intercambio ETP / SCSP"]] },
] as const;

function Bar74(props: { home: boolean; view: View; periodTitle: string; onGo: (v: View) => void; onHome: () => void }) {
  const area = props.home ? undefined : areas74.find((a) => a.views.some((v) => v[0] === props.view));
  return (
    <div id="bar74" className="bar74 no-print">
      <div className="b74-main">
        <button type="button" className="b74-home" aria-current={props.home ? "page" : undefined} onClick={props.onHome}>
          <span aria-hidden="true">←</span>
          <span className="b74-lbl"> Inicio</span>
        </button>
        {areas74.map((a) => (
          <button type="button" key={a.id} className="b74-area" aria-current={area?.id === a.id ? "true" : undefined} onClick={() => props.onGo(a.views[0][0] as View)}>
            {a.title}
          </button>
        ))}
        <span className="b74-proj">{props.periodTitle}</span>
      </div>
      {area && area.views.length > 1 && (
        <div className="b74-tabs" role="group" aria-label={"Secciones de " + area.title}>
          {area.views.map((v) => (
            <button type="button" key={v[0]} className="b74-tab" aria-current={props.view === v[0] ? "page" : undefined} onClick={() => props.onGo(v[0] as View)}>
              {v[1]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Home74(props: {
  rows: DataRow[];
  previous: DataRow[];
  periodTitle: string;
  previousLabel: string;
  evaluable: number;
  compliant: number;
  olaNumerator: number;
  olaDenominator: number;
  satisfaction: number | null;
  opened: number;
  backlog: number;
  onGo: (v: View) => void;
}) {
  const { rows, previous } = props;
  const ansNow = props.evaluable ? (props.compliant / props.evaluable) * 100 : null;
  const prevEval = ans.filter((i) => state(value(previous, i), i) !== "na");
  const prevOk = prevEval.filter((i) => ["good", "risk"].includes(state(value(previous, i), i)));
  const ansPrev = prevEval.length ? (prevOk.length / prevEval.length) * 100 : null;
  const olaNow = props.olaDenominator ? (props.olaNumerator / props.olaDenominator) * 100 : null;
  const deviations = ans.filter((i) => state(value(rows, i), i) === "bad").length;
  const cmp = metricComparison(ansNow, ansPrev, "pp", "higher");
  const hasRows = rows.length > 0;
  return (
    <section className="home74" aria-label="Inicio del cuadro de mando">
      <div className="h74-ban">
        <div>
          <p className="h74-eyebrow">Estado del servicio · {props.periodTitle}</p>
          <h2 className="h74-title" tabIndex={-1}>CMIS · Cuadro de Mando Integral del Servicio</h2>
          {hasRows ? (
            <div className="h74-win">
              <strong>{formatPct(ansNow)}</strong>
              <span>cumplimiento de ANS/SLA · {props.compliant} de {props.evaluable} mediciones evaluables</span>
              <span>{cmp.text} frente a {props.previousLabel} · {deviations} {deviations === 1 ? "desviación" : "desviaciones"}</span>
            </div>
          ) : (
            <div className="h74-win">
              <strong>Sin mediciones</strong>
              <span>No hay datos para {props.periodTitle}. Importa mediciones simuladas o elige otro periodo.</span>
            </div>
          )}
          <div className="h74-acts">
            <button type="button" className="h74-btn1" onClick={() => props.onGo("resumen")}>Ver resumen</button>
            <button type="button" className="h74-btn2" onClick={() => props.onGo("incumplimientos")}>Ver incumplimientos</button>
          </div>
        </div>
        <div className="h74-ban-side">
          <h3>Indicadores clave</h3>
          <dl className="h74-kpis">
            <div><dt>OLA en plazo</dt><dd>{formatPct(olaNow)}</dd></div>
            <div><dt>Satisfacción</dt><dd>{formatPct(props.satisfaction, 0)}</dd></div>
            <div><dt>Actividad</dt><dd>{hasRows ? formatNumber(props.opened) : "N/E"}</dd></div>
            <div><dt>Pendientes</dt><dd>{hasRows ? formatNumber(props.backlog) : "N/E"}</dd></div>
          </dl>
        </div>
      </div>
      <h3 className="h74-h">¿Qué quieres hacer?</h3>
      <div className="h74-grid">
        {areas74.map((a) => (
          <button type="button" key={a.id} className="h74-card" onClick={() => props.onGo(a.views[0][0] as View)}>
            <span className="h74-ico" aria-hidden="true">{a.icon}</span>
            <span>
              <b>{a.title}</b>
              <small>{a.text}</small>
            </span>
          </button>
        ))}
      </div>
      <p className="h74-foot">
        Prototipo funcional académico. Todos los datos son simulados y no constituyen certificación contractual.
        <br />
        Otras aplicaciones: <a href="../ETP-BETA/">ETP</a><a href="../SCSP-BETA/">SCSP</a><a href="../EVA-BETA/">EVA</a><a href="../GTC-BETA/">GTC</a>
      </p>
    </section>
  );
}

export default App;
