# SCSP 7.0 RC1 — Plan de pruebas y acta parcial
Fecha: 14/12/2026. Entorno: SCSP-BETA. Código: [a81d9de](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/a81d9de7f2742a111daba8b63a3fc134d6786917).

## Evidencia técnica
Sintaxis JavaScript comprobada mediante compilación sin ejecutar DOM. 201 IDs estáticos sin duplicados. Diez comprobaciones aisladas de funciones correctas (claves, economía, transiciones, dependencias, fechas y rechazo de aceptación sin revisor), con auxiliares reproducidos en entorno aislado. Una comprobación HTTPS pendiente porque URL no está disponible en dicho entorno. No se acredita ejecución integral del navegador ni despliegue. Producción sin cambios.

## Casos funcionales pendientes
| ID | Actuación | Criterio de aceptación |
|---|---|---|
| P01 | Navegación y consola | Todas las vistas abren sin excepción |
| P02 | Aislamiento | Guardar datos ficticios beta no modifica claves de producción; exportar copia previa |
| P03 | Cartera | Crear dos proyectos, filtrar, exportar; ausencias no son cero |
| P04 | Economía | Guardar periodo y modificación; comprobar importes y recuperar copia |
| P05 | Cambios | Recorrer estados; rechazar aprobación incompleta y verificar cierre |
| P06 | Cronograma | Importar XML, comprobar dependencias, guardar fechas reales sin cambiar línea base |
| P07 | Alertas | Comparar alertas y navegar al origen |
| P08 | Evidencias | Asociar registros, revisar, verificar URL segura y recuperar vínculos |
| P09 | EVA/GTC/CMIS | Importar muestras válidas e inválidas, comprobar destino, duplicidad y no sobrescritura; CMIS solo adaptador |
| P10 | Informes | Generar los nueve HTML, revisar datos y formato de impresión |
| P11 | Copias | Exportar, importar como proyecto nuevo y restaurar esquema 1; comprobar referencias a proyecto origen y destino, especialmente intercambios |
| P12 | Persistencia | Recarga, cambio de proyecto, error de cuota y datos corruptos |
| P13 | Accesibilidad | Teclado, tamaño móvil, lectura de tablas |
| P14 | Despliegue | Verificar workflow Pages y versión servida |
| P15 | Promoción | Confirmar estrategia de migración de producción, archivo y reversión antes de publicar |

## Acta parcial
Estado: candidata en validación. No constituye aceptación ni autorización para promover. Datos exclusivamente ficticios. El usuario debe verificar la funcionalidad o aportar evidencias. No se han modificado los documentos académicos originales. No se conectan SharePoint ni Entra ID. CMIS Figma permanece intacto.

## CAM-109 — Promoción SCSP 7.0 BETA (14/12/2026)
Código de producción: https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/6b10ffc70f5b6da2cbd168c9889aa5211e0ef5b6. Archivo histórico exacto SCSP 6.0: https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/673910cd5fcce580e0cb65cc794128947d6fdf9e. Se conservan las claves anteriores de producción; no se copian datos de beta. El archivo histórico comparte las claves de producción y solo debe consultarse, no editarse. Beta conserva su código RC1 y sus claves independientes. Los nuevos adaptadores identificados exigen environment=production; los emisores ampliados EVA/GTC en producción quedan pendientes de promoción; CMIS nativo sigue pendiente. Los importadores nativos anteriores se conservan. Sintaxis JS de producción compilada correctamente; pruebas funcionales P01–P15 no acreditadas, despliegue Pages #198 en curso en la última consulta. Publicación de código autorizada mediante continuación del usuario; no equivale a aceptación formal. Se recomienda exportar copia integral antes de editar. La recuperación de datos depende de las claves y navegador originales; no se ha verificado con datos reales.

## Nota de continuidad — CAM-196.6.2 (15/12/2026)
[Memoria específica SCSP](Aplicaciones/SCSP/README.md) referencia este plan. Los resultados históricos no acreditan P01–P15 para 7.2.1/7.2-dev.2. La lectura actual encuentra validadores EVA/GTC que comprueban beta también en PRO, discrepancia con adenda CAM-109; verificar flujo efectivo. Añadir comprobación de histórico CMIS adicional y copia/restauración. No se ejecutan nuevas pruebas ni se modifican los resultados anteriores.
