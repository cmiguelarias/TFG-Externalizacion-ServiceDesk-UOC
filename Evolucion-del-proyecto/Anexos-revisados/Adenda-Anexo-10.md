# Adenda propuesta al Anexo 10 · revisión 0.1

14/12/2026 · Borrador de evolución. No modifica el PDF entregado. Se propone actualizar las siguientes secciones al consolidar la documentación.

| Sección original | Revisión propuesta | Trazabilidad |
| --- | --- | --- |
| 1. Arquitectura | Mantener cinco aplicaciones independientes; añadir intercambio por fichero, sin integración automática. | CAM-58,59 |
| 3. GTC | Importación de copia JSON en SCSP para revisión semanal; GTC permanece sin cambios. | CAM-58 |
| 4. CMIS | Formato SCSP preparado; no se acredita lectura/escritura nativa CMIS. | CAM-59 |
| 5 y 5.1. SCSP | Conservar alcance base de 99 CTL/74 elementos; añadir catorce vistas, catálogo, control, informes y cartera; remitir al Anexo 13 propuesto. | CAM-48–59 |
| 6. ETP | Mantener ETP intacto; revisar etiqueta/versión y accesos en futura actualización autorizada. | CAM-60 |
| 7 y 8. Repositorio y versiones | Añadir las nueve versiones dev. y 6.0 publicada; registrar archivo 5.1 y rama de preproducción. | CAM-47,60,61 |
| 9. Validación y seguridad | Conservar distinción entre simulación y prueba real; añadir copias por proyecto/cartera, riesgo de claves compartidas y aceptación pendiente. | CAM-56,63,64 |
| 10. Accesos | Producción /SCSP/, beta /SCSP-BETA/, original /SCSP-5.1/. | CAM-60 |

El piloto SharePoint/Entra ID es una propuesta de evolución, no una arquitectura desplegada. Referencias: Anexo 10 original §§1, 3–10, CHANGELOG y Anexo 13 propuesto.

## CAM-192.8 — Actualización documental del ecosistema (14/12/2026)
Borrador complementario; prevalece sobre referencias históricas de versión de este documento, sin sustituir el PDF original. Las versiones corresponden al código contrastado. Se mantienen los entornos académicos diferenciados y sus mecanismos de persistencia propios. Los estilos comunes, logotipos, etiquetas de entorno y navegación no representan cambios en las reglas contractuales ni sincronización automática. La aceptación visual y funcional en navegador sigue pendiente; no se acredita conformidad WCAG. El último despliegue de consolidación ETP estaba en curso al consultar Actions.

### Arquitectura y control de versiones actualizados
| Aplicación | Producción | Preproducción |
| --- | --- | --- |
| ETP | 3.1.1 | 3.1-dev.6 |
| SCSP | 7.2.1 | 7.2-dev.2 |
| CMIS | 1.1 | 1.1-dev.13 |
| EVA | 3.1 | 3.1-dev.9 |
| GTC | 3.1 | 3.1-dev.12 |

Las cinco aplicaciones se distribuyen en GitHub Pages; ETP centraliza accesos y documentación, no los datos de las otras aplicaciones. CMIS dispone de código y recursos propios en GitHub; la referencia original de Figma se conserva como antecedente. La homogeneización usa UI-Common para cabeceras, navegación, controles y accesibilidad, con conservación de los estados semánticos. Los entornos LAB, cuando proceda, no equivalen a producción académica ni corporativa. El registro CSV se consulta desde GitHub con instantánea de respaldo. La integración por ficheros y la eventual persistencia centralizada no constituyen una implantación corporativa ni una conexión desplegada a GLPI o SharePoint.

[CAM-194](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/e753cf16de7ecc9e794ab62cf0478934bbc28312) · [CAM-192.2](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/faf9552f88acf1d665fcebbe96a17d66a7584e95) · [CI de producción](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400137892) · [Pages de producción](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400266279) · [ETP-BETA anterior](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400917913) · [Consolidación ETP](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/25268725f64ac377bcaaeaaff0b4e6b42bd96634).

Revisión propuesta de memoria: herramientas y metodología en 1.5, modelo de medición en 5.6 y seguimiento/mejora en 5.9, así como conclusiones; comprobar numeración definitiva antes de incorporar.

## CAM-196.7 — Consolidación de conocimiento y documentación (15/12/2026)
Borrador complementario. Las versiones PRO/BETA de la tabla anterior permanecen vigentes en el corte main 5383cf54; las cinco LAB son 0.1-dev.2. ETP actúa como portal, las aplicaciones conservan datos locales, y las claves de entorno no constituyen una frontera de seguridad. UI-Common contiene 11 hojas de estilo; LAB-Common ofrece proveedor local, validación y recuperación de una versión anterior, sin Microsoft 365 conectado. CMIS dispone de fuentes React/TypeScript/Vite y salidas diferenciadas. Ver [arquitectura](../ARCHITECTURE.md), [modelo de datos](../DATA_MODEL.md), [infraestructura común](../Infraestructura-comun/README.md), [publicación](../DEPLOYMENT.md) y [seguridad](../SECURITY.md).

El protocolo común AGENTS/CLAUDE se guarda en rama de trabajo, con documentación operativa, decisiones, estado y continuidad en desarrollo-scsp-6.0. No se ha publicado el protocolo en main. La memoria específica de cada aplicación enlaza su manual y pruebas. Los cinco manuales propuestos (13–16 y 17 provisional) se relacionan en [revisión de memoria y referencias](../Revision-memoria-CAM-192.8.md). No se duplican los documentos técnicos ni se sustituyen los anexos originales.

Pages de consolidación ETP [49401215969](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49401215969) y último Pages [49402113419](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49402113419) constan correctos. La corrección de cabecera CMIS tiene conformidad visual comunicada, no aceptación funcional completa. La CI histórica, la lectura de código, la publicación y la aceptación son evidencias distintas. Mantener pendientes de recuperación, integración y accesibilidad según [STATUS](../STATUS.md). La matriz académica AC-01–12 y enlaces/ScreenTips se conservan en la propuesta de revisión, sin cambiar memoria ni PDF originales.

## CAM-198.8 — Cierre técnico/documental CMIS
CAM-198.8 (15/12/2026): cierre técnico/documental del incremento T-CMIS-03 / AUD-23, PRO 1.2 y BETA 1.1-dev.14 publicadas, LAB intacto. Pages PRO 49585350320 confirmado nuevamente, tres jobs correctos. CI BETA 34/34 y PRO 43/43; aceptación parcial BETA comunicada, aceptación PRO y recuperación en navegador pendientes. [Acta de cierre](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/desarrollo-scsp-6.0/Evolucion-del-proyecto/Pruebas-y-validaciones/Acta-cierre-CAM-198-CMIS.md) con diez controles pendientes y riesgos; actualizados manual CMIS provisional, adendas 10/12 y propuesta PEC4. Sin cambios en main, aplicaciones, workflows, datos ni entregables originales. Maestro 187 al cierre.
Siguiente: priorizar T-TFG-01 (PEC4), contrastar memoria real, consolidar anexos y enlaces; T-QA-01 conserva pruebas pendientes. Otras correcciones técnicas según prioridad y autorización, sin regenerar instantáneas ETP por cada CAM.

Propuesta para secciones 4, 7–9: distinguir protección local de mediciones, copias por entorno y servicio, trazabilidad CI/Pages y aceptación funcional. No cambiar arquitectura de integración ni presentar sincronización centralizada.
