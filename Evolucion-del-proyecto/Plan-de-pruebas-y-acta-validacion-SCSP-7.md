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
