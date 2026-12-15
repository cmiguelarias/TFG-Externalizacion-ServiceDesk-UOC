# Acta de cierre técnico y documental — CAM-198 · CMIS
15/12/2026 · Prototipo académico. Cierre del incremento de desarrollo y publicación, no aceptación funcional integral.

## Evidencias
| Control | Resultado | Evidencia |
| --- | --- | --- |
| Riesgo de sobrescritura original | Reproducido con almacenamiento ficticio, no pérdida real acreditada | CAM-198.1 |
| CI BETA | 34/34 | [49579453512](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49579453512) |
| Preparación BETA | Correcta; primer intento detenido por hash HTML, segundo correcto | [49580860201](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49580860201) |
| Pages BETA 1.1-dev.14 | Correcto | [49581644611](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49581644611) |
| Aceptación BETA | Propietario confirma funcionamiento en comprobaciones realizadas; recuperación específica pendiente | CAM-198.6 |
| CI PRO | 43/43 (34 protección + 9 aislamiento) | [49583957576](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49583957576) |
| Transferencia PRO | 43/43 repetidas, hashes correctos, ocho rutas | [49584595717](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49584595717) |
| Pages PRO 1.2 | Correcto; tres jobs confirmados | [49585350320](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49585350320) |
| Aceptación PRO en navegador | Pendiente | Sin prueba independiente ni confirmación del propietario |

## Controles funcionales pendientes
Todos pendientes salvo evidencia posterior individual. Usar perfil de navegador aislado, datos ficticios y no compartir copias privadas. No alterar almacenamiento del perfil habitual. Las pruebas nativas ya realizadas no sustituyen estas.
| ID | Control | Criterio de aceptación |
| --- | --- | --- |
| CMIS-Q01 | Cabecera, logo, versión, navegación y estilos | Entorno correcto, sin regresión visual |
| CMIS-Q02 | Consulta y edición de medición ficticia, recarga | Valor guardado y recuperado |
| CMIS-Q03 | Descarga original y copia preventiva | JSON válido, ámbito correcto |
| CMIS-Q04 | Restauración explícita de copia válida | Previsualización, confirmación y recarga correcta |
| CMIS-Q05 | Copia inválida o de otro servicio/entorno | Rechazo sin sobrescritura |
| CMIS-Q06 | JSON corrupto, histórico inválido o marcador pendiente | Bloqueo, original descargable, no sustitución silenciosa |
| CMIS-Q07 | Cuarentena y recuperación | Copia válida preservada, original corrupto conservado |
| CMIS-Q08 | Cuota y fallo de escritura | Aviso, reversión o bloqueo, sin afirmar atomicidad |
| CMIS-Q09 | Dos pestañas y selector de servicio | Detectar conflictos cuando sea posible; documentar fallback heredado |
| CMIS-Q10 | Informes, exportación, móvil y accesibilidad | Funciones habituales conservadas, restricciones PRO respetadas |

## Riesgos y límites
Persistencia local, sin copia central ni conexión real a GLPI/M365. Concurrencia optimista no atómica; cuota dependiente del navegador; cuarentena distinta ocupada bloquea recuperación hasta gestión explícita, sin borrado automático. Selector de servicio inválido retorna al predeterminado: futura evolución BETA. No existe validation.mjs en PRO. No se acredita WCAG ni conservación de datos reales. La autorización de publicación PRO deja expresamente pendientes las pruebas de recuperación.

## Reversión
Solo con autorización: recuperar HTML y fuente anteriores desde ee0e06b70754ac43c8366d8dd2e8212fdaf40ad0 (PRO) o 2af418e31f75ec5671857cbf4941bdff5ea8889f (BETA), preservar recursos históricos y revisar marcadores/copias antes de abrir versión anterior; no borrar almacenamiento. La reversión de código no restaura automáticamente datos.

## Cierre
PRO 1.2 y BETA 1.1-dev.14 publicadas; LAB 0.1-dev.2 sin cambio. Cierre técnico/documental de T-CMIS-03/AUD-23 para este incremento; QA específica abierta en T-QA-01. Integración académica T-TFG-01 pendiente de revisión de la memoria real y aprobación. No sustituir entregables originales.
