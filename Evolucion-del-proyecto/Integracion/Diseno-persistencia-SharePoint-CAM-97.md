# CAM-97 — Diseño de persistencia SharePoint Online

Propuesta académica; no existe conexión al tenant ni autorización administrativa. Sitio aislado ETP-LAB, datos ficticios. Bibliotecas ETP-Produccion y ETP-Preproduccion con permisos separados. Carpetas por proyecto y aplicación (ETP, EVA, GTC, SCSP, CMIS), Intercambio y Copias. Registro central de proyectos pendiente de creación. No almacenar credenciales, tokens ni datos reales en GitHub Pages.

## Primera fase manual
Exportar copia JSON nativa de la aplicación, revisar contenido, subir a biblioteca correspondiente, descargar desde otro equipo e importar con la herramienta nativa. No renombrar una copia de beta como producción. Conservar instantáneas de nombre único; no sobrescribir. El asistente ETP-BETA solo genera nombre y ruta orientativa, y abre una URL SharePoint introducida por el usuario; no autentica, sube, descarga ni sincroniza. No lee otras claves de almacenamiento.

## Fase automatizada pendiente
Aplicación Entra de tenant único, SPA con Authorization Code + PKCE, permisos delegados mínimos aprobados por administrador y restringidos al sitio de laboratorio cuando sea técnicamente viable. Sin secretos de cliente en navegador. Microsoft Graph v1.0 driveItems; control de concurrencia mediante ETag y operación compatible con precondiciones, gestionar HTTP 412; preferir instantáneas nuevas antes que sobrescritura. Validar permisos, origen, destino, esquema, tamaño y entorno. No implementar guardado automático hasta superar pruebas. CMIS requiere adaptación nativa; SCSP beta comparte claves con producción y exige perfil separado.

## Pruebas pendientes
Aislamiento de permisos y entornos; exportación/importación entre dos equipos; restauración; conflicto concurrente; token caducado; denegación de acceso; pérdida de red; archivos inválidos; conservación de versiones; reversión a almacenamiento local.

## Referencias
https://learn.microsoft.com/graph/api/driveitem-put-content
https://learn.microsoft.com/en-us/graph/api/driveitem-get-content
https://learn.microsoft.com/en-us/graph/api/driveitem-createuploadsession
https://learn.microsoft.com/en-us/sharepoint/version-overview
https://learn.microsoft.com/sharepoint/document-library-version-history-limits

## Nota de vigencia — CAM-196.4 (15/12/2026)
El diseño original se conserva como propuesta. En main 5383cf54 LAB sigue en proveedor local, config.connected=false, autenticación y Graph no configurados. La referencia histórica a claves SCSP compartidas requiere contextualización: el código SCSP-BETA vigente genera scsp-beta-v7:project:<id>:<base>, con registro y preferencias propios; no se acredita aislamiento funcional completo. Ver [DATA_MODEL](../DATA_MODEL.md) y [ARCHITECTURE](../ARCHITECTURE.md). No se ha conectado tenant, modificado permisos ni migrado datos.
