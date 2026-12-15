# ETP — Plan de pruebas y acta de validación parcial
14/12/2026 · CAM-72 · 2.1-RC1 en preproducción · Carlos Miguel Arias · TFG UOC

## Evidencias obtenidas
| Caso | Resultado | Evidencia |
|---|---|---|
| P01 Conservación del inventario | Conforme por inspección | 12 anexos, 34 figuras, 12 tablas, 11 recursos y 1 diagrama web = 70 |
| P02 Borradores y logotipos | Conforme por inspección | 2 borradores diferenciados, 5 imágenes PNG únicas |
| P03 CSV oficial | Conforme en comprobación estructural | 25 registros hasta CAM-71, 16 campos por fila, identificadores únicos |
| P04 Respaldo | Actualizado y comprobado por contenido | Hasta CAM-71 |
| P05 Identificadores HTML | Conforme por inspección | Sin duplicados estáticos; evoCopy se genera dinámicamente |
| P06 Producción | Conforme | Blob ef266cd4fe9dc2e3b6cd64d4b2fe628335a4d2 sin modificación |
| P07 Validación general | Favorable comunicada por el usuario | “ESTA BIEN FUNCIONA”, referida a dev.5, no a cada prueba RC1 |

## Casos funcionales pendientes
| Caso | Procedimiento | Criterio de aceptación |
|---|---|---|
| P08 | Abrir RC1 y navegar por secciones y siete fases | Sin errores, selección y enlaces correctos |
| P09 | Buscar, combinar filtros, alternar tarjetas/lista y abrir fichas | Resultados coherentes con catálogo |
| P10 | Copiar visor, descarga y ScreenTip; abrir y descargar recursos | Texto correcto y archivos accesibles; comprobar todos los enlaces |
| P11 | Guardar favoritos y marcas de revisión, recargar y cambiar filtros | Persistencia local sin modificar registro oficial |
| P12 | Consultar registro remoto, actualizar y simular desconexión | Registro actualizado o respaldo claramente identificado |
| P13 | Exportar ambas selecciones CSV y abrirlas | Columnas, caracteres y filas correctos |
| P14 | Navegar con teclado, comprobar foco, contraste y móvil | Controles accesibles, sin desbordamientos |
| P15 | Revisar enlaces de aplicaciones y versiones | Destinos correctos; no operar sobre datos reales SCSP beta |
| P16 | Comprobar consola y restauración en entorno de prueba | Sin errores bloqueantes; recuperación documentada |

## Acta parcial
Resultado: revisión técnica parcial favorable y valoración general favorable del usuario sobre dev.5. RC1 desplegada únicamente para validación; no hay aceptación integral ni autorización de promoción a producción. Pendiente completar P08–P16 y registrar evidencias reales. La propuesta de producción es ETP 3.0 BETA, sujeta a aprobación. No se modifican los anexos originales.
Desarrollo: https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/f00d0d997dcb877a62557056cb461c7dbad61a4b
Publicación beta: https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/b19dc68f9a1e948a53c982f16e92221e3009d84a
Reversión: recuperar el blob previo 5b4265ace6b6a5dfd8d9361fae5eb6771f27c33a de ETP-BETA, previa autorización.

## Adenda de publicación — CAM-73
El usuario autoriza continuar y publicar. Código 3.0 BETA actualizado en main: https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/7f731038f59bf6753891cc7abf36efc9874a76e7. Se archiva la producción 2.1 en ETP-2.1/index.html. No se declaran superados P08–P16 sin evidencias individuales; el acta sigue siendo parcial. Verificación efectiva de GitHub Pages pendiente. Reversión: recuperar ETP/index.html desde ETP-2.1/index.html.

## Nota de continuidad — CAM-196.6.1 (15/12/2026)
[Memoria específica ETP](Aplicaciones/ETP/README.md) referencia este plan. Los resultados P01–P07 corresponden a su versión histórica y P08–P16 siguen sin evidencias individuales completas. Pages CAM-192.7 confirmado; no sustituye pruebas funcionales. Añadir regresión de módulos exclusivos BETA y almacenamiento LAB cuando se autoricen pruebas. No se ha ejecutado ningún caso nuevo en esta actuación.

## Confirmación posterior — CAM-197.2.1
CAM-197.2.1 (15/12/2026): confirmación posterior de [Pages 49572990613](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49572990613), ejecución completed/success; build, report-build-status y deploy completed/success. main sigue en e7f7f2f244c2daa0369e0e6e82471656e4446f99. Intento de acceso directo desde entorno de prueba sin resolución DNS (curl código 6); no se pudo abrir la aplicación real ni ejecutar pruebas de navegador. No atribuir el fallo de acceso a Pages. P11–P13 y aceptación funcional siguen pendientes; comprobar desde sesión privada del propietario o navegador con acceso. Sin cambios en aplicaciones ni nueva publicación. Maestro 168 tras registrar esta comprobación; respaldo BETA 165, PRO 143.
Siguiente: aceptación manual ETP-BETA: abrir página, confirmar consulta remota, buscar CAM-196.9.4, probar filtro, marcar/revertir revisión de prueba y simular fallo bloqueando solo solicitud del CSV remoto en sesión privada. Criterio: respaldo inicial de 165 registros y mensaje de contingencia. No promover PRO sin aceptación y autorización expresa CAM-197.3.

## CAM-197.4 — Publicación autorizada PRO
CAM-197.4 (15/12/2026): el propietario comunica «BETA funciona correctamente y autorizo el pase a producción». Aceptación general BETA comunicada, no evidencia individual de P11–P13 ni de desconexión. [Commit PRO](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/2af418e31f75ec5671857cbf4941bdff5ea8889f) idéntico al candidato 9693b5279b4b24107cdde672aac40035f2a4ac6f; solo ETP/index.html, constante EVO_SNAPSHOT y mensaje de corte; resto HTML idéntico. 168 registros, 16 campos, IDs únicos; los 143 previos conservados. Versiones, almacenamiento, diseño, BETA, LAB y restantes aplicaciones intactos. Pages 49574743099: queued; conclusión pendiente. Verificación final pendiente. [Evidencia Pages](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49574743099). No se realiza aceptación funcional independiente en navegador. Maestro 170 registros al cierre; respaldo PRO 168 (diferencia 2), BETA 165 (diferencia 5); instantáneas de contingencia, maestro remoto vigente.
Siguiente: confirmar conclusión final de Pages 49574743099 y cerrar T-ETP-01 técnicamente; mantener aceptación manual detallada pendiente en T-QA-01. Después abordar incidencias técnicas según prioridad, sin desplazar T-TFG-01 (PEC4). No regenerar respaldo por cada registro de trazabilidad.

## CAM-197.5 — Cierre de instantáneas ETP
CAM-197.5 (15/12/2026): cierre técnico/documental de la actualización de instantáneas T-ETP-01 / AUD-04. [Pages PRO 49574743099](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49574743099) completed/success; build, report-build-status y deploy correctos; main permanece en 2af418e31f75ec5671857cbf4941bdff5ea8889f. PRO 168, BETA 165, maestro 171 al cierre (diferencias 3 y 6); el maestro remoto sigue siendo fuente principal. Aceptación general BETA comunicada por el propietario en CAM-197.4; P11–P13, desconexión y aceptación detallada pendientes en T-QA-01. No se regeneran instantáneas por cada CAM; futuras actualizaciones y revisión de catálogo/referencias quedan como mantenimiento separado sujeto a autorización. Sin cambios en aplicaciones, datos ni main.
Siguiente actuación propuesta: CAM-198, análisis T-CMIS-03 / AUD-23 de persistencia y recuperación de mediciones inválidas, inicialmente BETA y datos ficticios. Contrastar fuentes, reproducir riesgo y definir pruebas antes de implementar; no afirmar pérdida real ni promover PRO sin autorización. Mantener T-TFG-01 (PEC4) y T-QA-01 prioritarias.
