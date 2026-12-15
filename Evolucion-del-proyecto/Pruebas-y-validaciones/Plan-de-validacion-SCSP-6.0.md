# Plan de validación SCSP · 6.0 · propuesta

14/12/2026. Continuación de VAL-04 y VAL-06 del Anexo 10. Todos los casos siguientes están pendientes de ejecución real; no constituyen un acta de resultados. Preparar copia integral de cartera, navegador/perfil aislado y datos ficticios. No probar sobre datos de producción compartidos.

| ID | Ámbito | Prueba | Criterio de aceptación | Estado | Evidencia |
| --- | --- | --- | --- | --- | --- |
| VAL-SCSP-01 | Acceso y navegación | Abrir las 14 vistas y probar filtros, búsqueda y botones. | Sin errores de consola ni navegación rota; datos coherentes. | Pendiente | Por registrar |
| VAL-SCSP-02 | Controles y transferencia | Crear CTL recurrente, criterios, evidencias, acción bloqueante y hito. | No valida sin requisitos; instancia y aceptación independientes. | Pendiente | Por registrar |
| VAL-SCSP-03 | Planificación | Importar XML/POD compatible y revisar Gantt, dependencias, vínculos. | Sin duplicados ni pérdida de relaciones; tareas coherentes. | Pendiente | Por registrar |
| VAL-SCSP-04 | Gobernanza y entregables | Crear entregable, revisión, aprobación, reunión y acuerdo. | Histórico y decisiones independientes; plazos visibles. | Pendiente | Por registrar |
| VAL-SCSP-05 | Riesgos y NC | Cargar catálogo, valorar riesgo y registrar desviación/NC. | Matriz coherente; no declara incumplimiento automáticamente. | Pendiente | Por registrar |
| VAL-SCSP-06 | Competencias | Evaluar C0/C2, autorizar, sustituir técnico y recuperar histórico. | Competencia separada de permisos; sustituto sin herencia. | Pendiente | Por registrar |
| VAL-SCSP-07 | Medición | Probar >95 exacto, muestra no medible, ajuste, KPI por canal y OLA. | Resultados observados/aplicables separados; no penalización automática. | Pendiente | Por registrar |
| VAL-SCSP-08 | Cartera | Crear genérico, plantilla, duplicar, archivar y recargar. | Datos por proyecto independientes; sin catálogos fijos en genérico. | Pendiente | Por registrar |
| VAL-SCSP-09 | Copias | Exportar y restaurar proyecto; importar cartera, copia ajena y corrupta. | Validación previa, no sobrescritura ajena, recuperación comprobada. | Pendiente | Por registrar |
| VAL-SCSP-10 | GTC/CMIS | Importar JSON GTC real de demo y plantilla CMIS, conflictos y salida. | Resumen reproduce origen; CMIS pendiente, no sobrescribe. | Pendiente | Por registrar |
| VAL-SCSP-11 | Entornos | Con copia previa, registrar dato ficticio en beta y comprobar producción. | Bloqueado hasta CAM-63; beta no altera datos de producción. | Bloqueada | Por registrar |
| VAL-SCSP-12 | Persistencia | Recargar y cambiar navegador/equipo; recuperar desde JSON. | Mismo navegador conserva; restauración explícita recupera datos. | Pendiente | Por registrar |
| VAL-SCSP-13 | Calidad visual | Navegar en Edge/Chrome y tamaños de pantalla; teclado y contraste. | Sin recortes, elementos inaccesibles ni fallos críticos. | Pendiente | Por registrar |
| VAL-SCSP-14 | Piloto SharePoint | Probar permisos, dos equipos, concurrencia, reversión y versionado. | Bloqueado hasta CAM-62 y autorización; datos ficticios únicamente. | Bloqueada | Por registrar |

Para cada ejecución, registrar fecha, versión/commit, entorno, datos de prueba, resultado real, evidencia, incidencia y revisor. Criterio de salida: casos críticos superados, incidencias críticas cerradas, restauración probada y aprobación expresa. Las comprobaciones simuladas comunicadas (22, 26, 37, 28, 29, 28 y 18 en dev.4–9 y publicación respectivamente) se documentan como antecedentes declarados, no suman pruebas reales únicas ni sustituyen estos casos.

## Nota de vigencia — CAM-196.6.2 (15/12/2026)
[Memoria SCSP](../Aplicaciones/SCSP/README.md) referencia este plan histórico. CAM-99 introduce prefijos BETA separados en código; no dar por superada VAL-SCSP-11 sin prueba real. Las 14 vistas y bloqueos históricos corresponden a 6.0; consultar plan SCSP 7 y ficha vigente para alcance actual. No se han ejecutado casos nuevos.
