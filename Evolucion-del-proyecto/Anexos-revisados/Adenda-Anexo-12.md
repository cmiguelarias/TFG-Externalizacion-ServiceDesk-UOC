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

## CAM-196.7 — Consolidación y trazabilidad de la evolución (15/12/2026)
Se conserva la línea base original de 46 CAM (01–46) según esta adenda histórica. El maestro posterior contiene 159 filas de evolución al cierre de CAM-196.7 (16 campos, IDs únicos), no 159 cambios aceptados ni un recuento de funcionalidades. Los CAM-192.9 y 195 se reconciliaron retrospectivamente mediante CAM-196.2, sin renumerar ni completar saltos sin evidencia. Las instantáneas ETP siguen con 143 filas; diferencia 16. No se ha actualizado main.

| Grupo | Aportación documental | Situación |
| --- | --- | --- |
| CAM-192.9 / 195 | Cierre técnico y cabecera CMIS | Pages confirmado y conformidad visual de cabecera; aceptación global pendiente |
| CAM-196.0–196.5 | Auditoría, protocolo, estado, decisiones, arquitectura, datos, publicación y seguridad | Documentación guardada; protocolo en rama de trabajo |
| CAM-196.6.1–196.6.5 | Memorias específicas de las cinco aplicaciones | Creadas; no nuevas pruebas funcionales |
| CAM-196.6.6 | Infraestructura común | Dependencias y riesgos documentados |
| CAM-196.7 | Manual CMIS provisional y propuesta de incorporación académica | Borradores, no sustituyen entrega original |

[Maestro editable](../Registro-maestro-de-cambios.csv) · [Archivo directo](https://raw.githubusercontent.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/desarrollo-scsp-6.0/Evolucion-del-proyecto/Registro-maestro-de-cambios.csv) · [STATUS](../STATUS.md) · [Matriz de incorporación AC-01–12](../Revision-memoria-CAM-192.8.md). La matriz de impacto anterior queda como antecedente; la propuesta actual incluye evolución EVA, GTC, ETP, SCSP y CMIS. El maestro sigue siendo fuente única para el detalle de CAM y sus referencias. No sumar recuentos como si fueran actuaciones aprobadas ni modificar el PDF original. La integración final en PEC4 y la numeración de nuevos anexos se mantienen pendientes.

## CAM-198.8 — Cierre técnico/documental CMIS
CAM-198.8 (15/12/2026): cierre técnico/documental del incremento T-CMIS-03 / AUD-23, PRO 1.2 y BETA 1.1-dev.14 publicadas, LAB intacto. Pages PRO 49585350320 confirmado nuevamente, tres jobs correctos. CI BETA 34/34 y PRO 43/43; aceptación parcial BETA comunicada, aceptación PRO y recuperación en navegador pendientes. [Acta de cierre](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/desarrollo-scsp-6.0/Evolucion-del-proyecto/Pruebas-y-validaciones/Acta-cierre-CAM-198-CMIS.md) con diez controles pendientes y riesgos; actualizados manual CMIS provisional, adendas 10/12 y propuesta PEC4. Sin cambios en main, aplicaciones, workflows, datos ni entregables originales. Maestro 187 al cierre.
Siguiente: priorizar T-TFG-01 (PEC4), contrastar memoria real, consolidar anexos y enlaces; T-QA-01 conserva pruebas pendientes. Otras correcciones técnicas según prioridad y autorización, sin regenerar instantáneas ETP por cada CAM.

Añadir grupo CAM-198.1–198.8 al consolidar la evolución; maestro 187 registros posteriores a línea base. No sumar pruebas repetidas como pruebas distintas ni alterar CAM-01–46.
