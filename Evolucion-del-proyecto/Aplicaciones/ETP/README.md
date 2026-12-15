# ETP — Memoria técnica, funcional y continuidad específica

**Corte:** 15/12/2026 · CAM-196.6.1 · [main 5383cf54](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/5383cf54eee7c218f5c4e369cacaf503662b8a8b). Esta ficha operativa cubre PRO, BETA y LAB. No sustituye el manual académico ni duplica el registro CAM. Estado contrastado mediante lectura estática, no aceptación funcional.

## 1. Entrada y fuentes de referencia
Antes de intervenir, leer [AGENTS.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/AGENTS.md), [STATUS](../../STATUS.md), [HANDOFF global](../../HANDOFF.md), [DECISIONS](../../DECISIONS.md), [hoja de ruta](../../Hoja-de-ruta.md). Consultar [manual propuesto Anexo 14](../../Anexos-revisados/Anexo-14-Diseno-funcional-manual-y-evolucion-ETP.md), [plan y acta parcial](../../Plan-de-pruebas-y-acta-validacion-ETP.md), [hoja ETP histórica](../../Hoja-de-ruta-ETP.md), [registro CAM](../../Registro-maestro-de-cambios.csv) y [CHANGELOG](../../CHANGELOG.md). Esta ficha actúa como README, instrucciones específicas, estado, diseño, tareas y HANDOFF de ETP; referencias globales cubren arquitectura, datos, seguridad y publicación.

## 2. Alcance y entornos
ETP = Ecosistema Tecnológico del Proyecto. Portal estático de acceso a aplicaciones, entregables, versiones y evolución académica; no motor de valoración, turnos, medición o seguimiento, ni base de datos común.

| Entorno | Versión de cabecera | Fuente | Acceso |
| --- | --- | --- | --- |
| PRO | 3.1.1 | [ETP/index.html](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/ETP/index.html) | [Abrir](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/ETP/) |
| BETA | 3.1-dev.6 | [ETP-BETA/index.html](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/ETP-BETA/index.html) | [Abrir](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/ETP-BETA/) |
| LAB | 0.1-dev.2 | [ETP-LAB/index.html](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/ETP-LAB/index.html) | [Abrir](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/ETP-LAB/) |

PRO/BETA usan HTML/CSS/JavaScript, sin compilación específica acreditada. LAB usa módulos y estilo LAB-Common y no es una réplica del portal completo. Mantener rutas históricas y referencias archivadas, sin borrar ni restaurar automáticamente.

## 3. Inventario funcional contrastado
| Módulo / responsabilidad | PRO | BETA | LAB |
| --- | --- | --- | --- |
| Inicio y accesos rápidos | Sí | Sí | Portal de laboratorio |
| Aplicaciones y mapa interactivo del ecosistema | Sí | Sí | Enlaces LAB, sin mapa completo |
| Versiones y evolución | Sí | Sí | No consta catálogo equivalente |
| Biblioteca documental, fichas, filtros y acciones visor/descarga/ScreenTip | Sí | Sí | No consta biblioteca equivalente |
| Consulta del maestro, filtros, ficha CAM, exportación y revisión local | Sí | Sí | No |
| Correspondencias de proyectos | No consta sección | Sí | No consta módulo equivalente |
| Validador de intercambio JSON | No consta sección | Sí | Validación de registros LAB, distinta |
| Asistente de persistencia SharePoint | No consta sección | Sí, orientativo/manual | Consola tecnológica sin conexión |
| Almacenamiento experimental y recuperación | No es su función | No es su función | Proveedor LAB local |

Identificadores de secciones compartidas: aplicaciones, ecosistema, entornos, documentacion; BETA añade integracion-proyectos, validador-intercambio, persistencia-sharepoint. No promover esos módulos a PRO automáticamente. ETP no debe leer carteras de otras aplicaciones ni escribir su almacenamiento. Las fichas y el catálogo deben distinguir función y destino por entorno.

## 4. Diseño propio del portal
CSS :root de ambos HTML principales coincide al corte. Variables: navy #132e49; navy2 #1d4665; ink #172e42; muted #526678; paper #f3f6f9; line #dce4eb; white #ffffff; teal #087b78; radio 15 px. Mantener estructura propia del portal y logotipo PNG embebido; los demás logos se resuelven desde appLogos. No recolorear otras aplicaciones por usar estos tokens. Referencia común [UI-Common/README](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/UI-Common/README.md); ambos HTML cargan environment, header, buttons, tables, indicators, dialogs, data-actions y accessibility CSS. LAB usa LAB-Common/style.css y environment.css. La adaptación y accesibilidad requieren pruebas reales.

## 5. Datos e integraciones
Fuente única de detalle: [DATA_MODEL](../../DATA_MODEL.md), apartado ETP; [ARCHITECTURE](../../ARCHITECTURE.md).
- PRO/BETA comparten favoritos y marcas de revisión locales (etp-library-favorites-v1, etp-evolution-reviewed-v1); no son aprobaciones. Conservar claves hasta decisión de segregación autorizada.
- BETA mantiene ETP-BETA-INTEGRACION-v1, correspondencias locales, no integridad referencial automática entre aplicaciones.
- Maestro remoto CSV en rama desarrollo-scsp-6.0 y respaldo embebido (143 filas al corte en ambos HTML). La diferencia respecto al maestro se consulta en STATUS. El portal no escribe el maestro en GitHub. Ante error de red, distinguir respaldo de consulta remota.
- [Intercambio ETP v1](../../Integracion/Estándar-intercambio-ETP-v1.md) y [diseño SharePoint](../../Integracion/Diseno-persistencia-SharePoint-CAM-97.md). El validador BETA inspecciona formatos de intercambio, no reemplaza validaciones de los receptores. El asistente manual genera referencias orientativas, no autentica ni sincroniza. LAB config.connected=false; sin Graph/Entra conectado.
- No subir copias del navegador ni información real al repositorio público.

## 6. Evolución y decisiones específicas
Consultar el maestro por producto ETP. Hitos: CAM-66–73 (portal, biblioteca, mapa, registro, RC1, promoción); CAM-90–92 (catálogo y correspondencias); CAM-96/97 (prevalidación y asistente manual); CAM-120–122 (fichas homogéneas y separación CMIS-SCSP); CAM-192.5/7 (catálogo de diez entornos y respaldo de registro). La última consolidación ETP se verificó en Pages [49401215969](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49401215969); último despliegue conjunto observado [49402113419](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49402113419). Criterios DEC-004/005/006/008/009/016/017/020/021. No confundir historial de versiones con estado actual.

## 7. Pruebas y recuperación
Reutilizar [acta ETP](../../Plan-de-pruebas-y-acta-validacion-ETP.md). P01–P07 documentados históricamente, P08–P16 sin evidencia individual completa; no trasladar una validación de 2.1-RC1 como aceptación de 3.1.1. Repetir según alcance: navegación, filtros, enlaces y descargas/ScreenTip, favoritos y revisión, remoto/respaldo, CSV, móvil/teclado, consola y recuperación. En BETA añadir pruebas de correspondencias, validación de cuatro formatos y asistente manual; en LAB pruebas de almacenamiento local con datos ficticios. No ejecutadas en esta actuación.
Publicación/reversión: [DEPLOYMENT](../../DEPLOYMENT.md), [SECURITY](../../SECURITY.md). Revisar diff y versión/entorno, preservar datos, mantener PRO intacto, no sustituir toda la rama histórica; reversión selectiva autorizada desde commit válido, no confundir con recuperación de datos locales.

## 8. Incidencias y tareas abiertas
- T-ETP-01 / AUD-04: respaldo de 143 filas desactualizado frente al maestro; actualizar catálogo y referencias a nuevos documentos solo con autorización.
- T-ETP-02 / AUD-16: claves compartidas; analizar compatibilidad antes de separación.
- AUD-18: title HTML de PRO dice «ETP 3.1.1 BETA · Ecosistema Tecnológico del Proyecto · Producción académica», mientras cabecera visible dice «Producción académica · 3.1.1». Posible incoherencia de identificación en pestaña; revisar con autorización, sin cambio en esta fase.
- T-QA-01: aceptación manual pendiente. Ver STATUS y hoja de ruta. No asumir que las notas históricas sobre SharePoint, SCSP o versiones siguen vigentes.

## 9. HANDOFF específico ETP
Fecha 15/12/2026; última tarea CAM-196.6.1: creación de memoria específica y contextualización de Anexo 14, plan y hoja histórica. Versiones sin cambios. Evidencia: fuentes fijadas a main 5383cf54, blobs PRO 619d4cd4cb4dd60a906b716564c26731b8c3da43, BETA 32172cf2c3ea59a287c4d2ccd441272864dcf801, LAB 71b138f8d79d1bb0326cecd369363321d61109ec. Comprobaciones de código y estructura documental, no ejecución funcional ni datos privados. Próximo trabajo ETP: T-ETP-01/02, AUD-18 y pruebas cuando el propietario autorice. Próximo paso global: CAM-196.6.2 memoria SCSP. Actualizar este apartado tras cada intervención ETP significativa y enlazar nuevo CAM, commit y evidencias; no duplicar historia.

## Actualización de continuidad específica — CAM-197.1
CAM-197.1 (15/12/2026): T-ETP-01 preparado en rama cam-197-etp-snapshot, [commit candidato](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/09208ff6e03b617de8b3b3f92af2f39af3f75740). Fuente fijada al [maestro de 165 registros](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/16ed0dc1b3532c6fb6bec5b2cec117ad36eb01c8/Evolucion-del-proyecto/Registro-maestro-de-cambios.csv). Ambos HTML publicados contienen 143 filas idénticas a las correspondientes del maestro; 22 ausentes, ninguna eliminada o alterada. LAB no tiene registro equivalente. Candidato BETA: solo constante EVO_SNAPSHOT y mensaje inicial (165 registros, corte CAM-196.9.4); decodificación JSON idéntica al maestro y resto del HTML idéntico. Sin cambio de versión, almacenamiento, consulta remota o catálogo. Sin publicación ni pruebas de navegador/CI. Maestro ahora 166; candidato 165 (diferencia 1 por trazabilidad de esta actuación); publicados 143 (diferencia 23).
Siguiente: validar candidato aislado y solicitar autorización específica para incorporar exclusivamente ETP-BETA/index.html a main (puede activar Pages). Mantener PRO y LAB intactos; no fusionar documentación histórica. Actualizar respaldo PRO solo con autorización posterior. PEC4 y QA siguen prioritarias.

## Actualización de continuidad específica — CAM-197.2
CAM-197.2 (15/12/2026): autorizada la actuación BETA mediante conformidad del propietario al siguiente paso. [Commit main](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/e7f7f2f244c2daa0369e0e6e82471656e4446f99) idéntico al candidato 09208ff6e03b617de8b3b3f92af2f39af3f75740; diff exclusivamente ETP-BETA/index.html, dos líneas modificadas. El parser ejecutado coincide textualmente con evoParse del HTML: 165 filas, 16 campos, IDs únicos, coincidencia con maestro y rechazo de CSV incorrecto; 143 registros previos conservados. Consulta remota, almacenamiento, diseño y versión funcional sin cambios. Pages 49572990613 observado in_progress; conclusión pendiente. No se acredita aún despliegue satisfactorio. [Evidencia Pages](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49572990613). No se ha realizado prueba de navegador, red o aceptación funcional. Maestro 167 registros al cierre; respaldo BETA en main 165 (diferencia 2), PRO 143 (diferencia 24); LAB sin registro equivalente.
Siguiente: comprobar Pages si aún pendiente y realizar aceptación manual ETP-BETA (consulta remota y respaldo ante fallo de red, filtros y revisión personal). CAM-197.3: preparar actualización PRO y promover únicamente con autorización expresa. PEC4 y QA siguen prioritarias.

## Confirmación posterior — CAM-197.2.1
CAM-197.2.1 (15/12/2026): confirmación posterior de [Pages 49572990613](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49572990613), ejecución completed/success; build, report-build-status y deploy completed/success. main sigue en e7f7f2f244c2daa0369e0e6e82471656e4446f99. Intento de acceso directo desde entorno de prueba sin resolución DNS (curl código 6); no se pudo abrir la aplicación real ni ejecutar pruebas de navegador. No atribuir el fallo de acceso a Pages. P11–P13 y aceptación funcional siguen pendientes; comprobar desde sesión privada del propietario o navegador con acceso. Sin cambios en aplicaciones ni nueva publicación. Maestro 168 tras registrar esta comprobación; respaldo BETA 165, PRO 143.
Siguiente: aceptación manual ETP-BETA: abrir página, confirmar consulta remota, buscar CAM-196.9.4, probar filtro, marcar/revertir revisión de prueba y simular fallo bloqueando solo solicitud del CSV remoto en sesión privada. Criterio: respaldo inicial de 165 registros y mensaje de contingencia. No promover PRO sin aceptación y autorización expresa CAM-197.3.

## CAM-197.3 — Preparación respaldo PRO
CAM-197.3 (15/12/2026): candidato PRO preparado en rama cam-197-3-etp-pro-snapshot, [commit](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/9693b5279b4b24107cdde672aac40035f2a4ac6f). Instantánea de 168 registros fijada al [maestro](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/baf6dabfda788cd1649e1a6d55a8121f1a658180/Evolucion-del-proyecto/Registro-maestro-de-cambios.csv). 16 campos, IDs únicos, todos los 143 registros PRO y 165 BETA conservados. Decodificación JSON idéntica al maestro de corte. Diff exclusivamente ETP/index.html, constante EVO_SNAPSHOT y mensaje de corte; resto HTML idéntico. Sin cambio de versión, datos locales, diseño o lógica. main permanece en e7f7f2f244c2daa0369e0e6e82471656e4446f99; no se ha publicado PRO ni ejecutado CI o pruebas de navegador. Aceptación BETA no confirmada por el propietario; no se presume superada. Maestro 169 al cierre, candidato 168, PRO publicado 143, BETA 165.
Siguiente: completar aceptación manual BETA (P11–P13 y respaldo ante fallo de red), obtener autorización expresa de publicación PRO y solo entonces incorporar el candidato exclusivamente ETP/index.html a main; comprobar alcance y Pages. No promover por conformidad genérica con el siguiente paso. PEC4 y QA siguen prioritarias.

## CAM-197.4 — Publicación autorizada PRO
CAM-197.4 (15/12/2026): el propietario comunica «BETA funciona correctamente y autorizo el pase a producción». Aceptación general BETA comunicada, no evidencia individual de P11–P13 ni de desconexión. [Commit PRO](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/2af418e31f75ec5671857cbf4941bdff5ea8889f) idéntico al candidato 9693b5279b4b24107cdde672aac40035f2a4ac6f; solo ETP/index.html, constante EVO_SNAPSHOT y mensaje de corte; resto HTML idéntico. 168 registros, 16 campos, IDs únicos; los 143 previos conservados. Versiones, almacenamiento, diseño, BETA, LAB y restantes aplicaciones intactos. Pages 49574743099: queued; conclusión pendiente. Verificación final pendiente. [Evidencia Pages](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49574743099). No se realiza aceptación funcional independiente en navegador. Maestro 170 registros al cierre; respaldo PRO 168 (diferencia 2), BETA 165 (diferencia 5); instantáneas de contingencia, maestro remoto vigente.
Siguiente: confirmar conclusión final de Pages 49574743099 y cerrar T-ETP-01 técnicamente; mantener aceptación manual detallada pendiente en T-QA-01. Después abordar incidencias técnicas según prioridad, sin desplazar T-TFG-01 (PEC4). No regenerar respaldo por cada registro de trazabilidad.
