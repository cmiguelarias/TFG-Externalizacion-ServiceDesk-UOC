# CAM-96 — Estándar de intercambio ETP, versión 1.0

Propuesta académica. Transporte manual JSON UTF-8; máximo 1 MB por fichero. No es una API, firma digital ni evidencia de cumplimiento. Solo datos ficticios en beta. La correspondencia común se comprueba manualmente contra ETP. El receptor conserva sus validaciones de negocio.

## Cabecera común de los formatos existentes

- type: etp-eva-summary, etp-gtc-summary, etp-cmis-input o etp-cmis-results.
- schema: 1 (entero); environment: beta.
- projectId: identificador común de 3–40 caracteres, mayúsculas ASCII, números y guiones; primer carácter alfanumérico.
- targetScspId: CESUS o PRJ- seguido de 1–80 caracteres alfanuméricos/guiones. En resultados CMIS identifica el proyecto SCSP de origen, no el receptor CMIS.
- generated: fecha ISO 8601 UTC.
- sourceId/sourceName: obligatorios en EVA/GTC, identificador local y nombre. No globales.
- week: lunes ISO YYYY-MM-DD en GTC; period: YYYY-MM en CMIS.
- notice: aviso informativo, no confiable como validación.

## Cargas específicas

| Tipo | Dirección | Contenido |
|---|---|---|
| etp-eva-summary | EVA → SCSP | model, offers, evidence |
| etp-gtc-summary | GTC → SCSP | ruleMode, resources, targets, bands, daily, guards, alerts, approved12 |
| etp-cmis-input | CMIS → SCSP | catalog, project, rows con datos originales |
| etp-cmis-results | SCSP → CMIS | catalog, project, rows con resultados y estados |

## Reglas de recepción
Validar JSON, tipo, versión, entorno, cabecera, correspondencia, estructura de carga y reglas de negocio. Mostrar vista previa y confirmar expresamente. No sobrescribir mediciones ni validar controles automáticamente. EVA recalcula puntuaciones económicas y clasificación; GTC ampliado valida estructura sin recalcular turnos; CMIS utiliza catálogo CESUS. Las referencias pueden contener información sensible: revisar antes de exportar. No se garantiza autenticidad ni integridad criptográfica. Los formatos antiguos nativos GTC/CMIS se conservan en sus adaptadores específicos.

## Alcance CAM-96
Normalización documental de formatos existentes y prevalidación local ETP-BETA. No se introduce una envoltura incompatible ni se cambian los emisores. El validador ETP no sustituye al receptor ni guarda el fichero. Pruebas funcionales pendientes. CMIS nativo, persistencia SharePoint e identidad Entra ID pendientes.

## Nota de vigencia — CAM-196.4 (15/12/2026)
Se conserva la especificación original. Consultar [ARCHITECTURE](../ARCHITECTURE.md) y [DATA_MODEL](../DATA_MODEL.md) para el inventario de código actual. La presencia de emisores, validadores o formatos no acredita funcionamiento extremo a extremo ni autorización en PRO. CMIS-PRO contiene etp-cmis-input con environment beta (AUD-15); revisar contrato y alcance antes de cambiarlo. No se modifica la especificación ni los formatos en esta actuación.
