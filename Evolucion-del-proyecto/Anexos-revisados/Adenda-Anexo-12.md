# Adenda propuesta al Anexo 12 · revisión 0.1

14/12/2026 · Borrador de evolución. El Anexo 12 original tiene 46 registros, CAM-01 a CAM-46, consolidación de 13/12/2026. Se conserva íntegro. El registro maestro posterior continúa la secuencia, sin incorporar retroactivamente modificaciones en la entrega original.

| ID | Cambio | Estado | Impacto documental propuesto |
| --- | --- | --- | --- |
| CAM-47 | Entorno independiente de preproducción | Publicado 6.0 | 10; 12 |
| CAM-48 | Controles recurrentes | Publicado 6.0 | 01; 10; 12 |
| CAM-49 | Catálogo opcional de controles | Publicado 6.0 | 10; 12 |
| CAM-50 | Registro de entregables y aprobaciones | Publicado 6.0 | 01; 08; 10; 12 |
| CAM-51 | Comités, reuniones, actas y acuerdos | Publicado 6.0 | 05; 10; 12 |
| CAM-52 | Registro integrado de riesgos y no conformidades | Publicado 6.0 | 09; 10; 12 |
| CAM-53 | Competencias, cobertura y transferencia | Publicado 6.0 | 04; 10; 12 |
| CAM-54 | Obligaciones, ANS, OLA y KPI | Publicado 6.0 | 06; 10; 12 |
| CAM-55 | Panel integrado, agenda, informes y búsqueda | Publicado 6.0 | 10; 12 |
| CAM-56 | Copia y restauración integral | Publicado 6.0 | 08; 10; 12 |
| CAM-57 | Gestión de múltiples proyectos y contratos | Publicado 6.0 | 10; 12 |
| CAM-58 | Importación nativa JSON de GTC | Publicado 6.0 | 04; 10; 12 |
| CAM-59 | Formato normalizado SCSP–CMIS | Parcial: SCSP preparado | 06; 10; 12 |
| CAM-60 | Promoción a SCSP 6.0 | Publicado 6.0 | 10; 12 |
| CAM-61 | Registro de evolución y Anexo 13 | En revisión documental | 10; 12; 13 |
| CAM-62 | Piloto SharePoint Online y Entra ID | Pendiente | 07; 10; 12; 13 |
| CAM-63 | Separar almacenamiento de producción y beta | Pendiente | 10; 12; 13 |
| CAM-64 | Pruebas funcionales y estabilización | Pendiente | 10; 12; 13 |
| CAM-65 | Corrección gráfica del README en GitHub Pages | Publicado en rama main | 10; 12 |
| CAM-66 | ETP-BETA y actualización del catálogo de versiones y documentos | Publicado solo en preproducción | 10; 12 |
| CAM-67 | Rediseño visual y navegación de ETP-BETA | Publicado solo en preproducción | 10; 12 |

## Matriz de impacto por anexo
| Anexo | Entregable | CAM vinculados | Actuación propuesta |
| --- | --- | --- | --- |
| 01 | Planificación maestra | CAM-48,50 | Añadir nota de trazabilidad y controles recurrentes; no alterar cronograma contractual. |
| 02 | Diagnóstico AS-IS | — | Sin cambio de alcance. |
| 03 | EVA | — | Sin modificaciones en EVA. |
| 04 | Competencias y polivalencia | CAM-53,58 | Describir integración, evaluación y separación de autorizaciones; conservar matriz original. |
| 05 | Reuniones y acuerdos | CAM-51 | Referenciar seguimiento de reuniones, actas y acuerdos en SCSP. |
| 06 | ANS, SLA, OLA, KPI | CAM-54,59 | Incorporar medición por periodo y formato normalizado; mantener limitaciones y P3 provisional. |
| 07 | Innovación y automatización | CAM-62 | Añadir propuesta de piloto, no compromiso del contrato. |
| 08 | Devolución y reversión | CAM-50,56 | Relacionar evidencias, exportación y restauración como apoyo; no modificar aceptación contractual. |
| 09 | Registro de riesgos | CAM-52 | Describir catálogo y revisiones; no sustituir valoraciones de la línea base. |
| 10 | Ecosistema tecnológico | CAM-47–67 | Revisar §§5,8,9,10; alcance, versiones, arquitectura, accesos, seguridad y limitaciones. |
| 11 | Glosario | CAM-57,62,63 | Añadir conceptos cuando se apruebe la revisión: cartera, SPFx, ETag, segregación de entornos. |
| 12 | Registro consolidado | CAM-47–67 | Continuar 46 registros; no reemplazar ni renumerar el original. |
| 13 | Diseño funcional y manual SCSP | CAM-61 | Nuevo anexo propuesto, revisión 0.1, no pertenece a la entrega original. |

La situación documental de estas adendas es borrador pendiente de revisión; no equivale a anexo incorporado a la memoria.

## CAM-192.8 — Actualización documental del ecosistema (14/12/2026)
Borrador complementario; prevalece sobre referencias históricas de versión de este documento, sin sustituir el PDF original. Las versiones corresponden al código contrastado. Se mantienen los entornos académicos diferenciados y sus mecanismos de persistencia propios. Los estilos comunes, logotipos, etiquetas de entorno y navegación no representan cambios en las reglas contractuales ni sincronización automática. La aceptación visual y funcional en navegador sigue pendiente; no se acredita conformidad WCAG. El último despliegue de consolidación ETP estaba en curso al consultar Actions.

### Consolidación de actuaciones de interfaz y publicación
No se renumeran los 46 registros originales. El maestro de evolución posterior a la línea base es la referencia editable; su instantánea en ambos ETP contenía 143 registros tras CAM-192.7 (no equivalen a 143 cambios aceptados ni a 143 registros totales del Anexo 12 original).

| CAM | Actuación | Estado acreditado |
| --- | --- | --- |
| 180–190 | Homogeneización visual y regresión | Integración y CI contrastadas parcialmente; aceptación manual pendiente |
| 191 | Registro e historial | Documentación de evolución |
| 194 | Identificación de entornos y versiones | Pages correcto |
| 192.2 | Promoción selectiva de estilos | CI y Pages correctos |
| 192.3 | Verificación de diez entornos y logo CMIS | Inspección de código |
| 192.4 | Actualización del maestro | Commit confirmado |
| 192.5 | Catálogo e instantánea ETP-BETA | Pages correcto |
| 192.6 | Validación técnica | CI y despliegues anteriores correctos |
| 192.7 | Consolidación documental ETP | Commits confirmados; último Pages pendiente |
| 192.8 | Revisión documental | Borrador, no sustitución de anexos |

[CAM-194](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/e753cf16de7ecc9e794ab62cf0478934bbc28312) · [CAM-192.2](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/faf9552f88acf1d665fcebbe96a17d66a7584e95) · [CI de producción](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400137892) · [Pages de producción](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400266279) · [ETP-BETA anterior](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400917913) · [Consolidación ETP](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/25268725f64ac377bcaaeaaff0b4e6b42bd96634).

[Registro maestro editable](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/desarrollo-scsp-6.0/Evolucion-del-proyecto/Registro-maestro-de-cambios.csv).
