# CAM-192.9 · Informe de cierre técnico de homogeneización
14/12/2026 · Borrador de evolución académica. Cierre técnico y documental de esta actuación; aceptación visual y funcional pendiente.

## Línea base resultante
| Aplicación | Producción académica | Preproducción académica |
| --- | --- | --- |
| ETP | 3.1.1 | 3.1-dev.6 |
| SCSP | 7.2.1 | 7.2-dev.2 |
| CMIS | 1.1 | 1.1-dev.13 |
| EVA | 3.1 | 3.1-dev.9 |
| GTC | 3.1 | 3.1-dev.12 |

## Evidencias
- [CAM-194: identificación de entornos, Pages correcto](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49398897079).
- [CAM-192.2: regresión automatizada correcta](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400137892). Comprueba alcance, estilos, sintaxis, instalación, compilación y salida CMIS. No sustituye una regresión funcional completa.
- [CAM-192.2: Pages correcto](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400266279).
- CAM-192.3: inspección de etiquetas de versión en diez entornos y coincidencia de blob del logo CMIS (40a3a7ac23fd9b1e3080e45aab34ffafdda682b1).
- [CAM-192.5: Pages correcto](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400917913).
- [CAM-192.7: última compilación y despliegue Pages correctos](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49401215969), commit 25268725f64ac377bcaaeaaff0b4e6b42bd96634. La ejecución intermedia de beta fue cancelada; el despliegue posterior de main finalizó correctamente.
- CAM-192.8: seis documentos revisados y [propuesta de revisión de memoria](../Revision-memoria-CAM-192.8.md).

## Resultado y límites
Se cierran las actuaciones de homogeneización en código, promoción selectiva, verificación técnica, actualización del catálogo de versiones y documentación de evolución. No se declara aceptación visual o funcional, conformidad WCAG, disponibilidad continua ni conservación comprobada de datos reales del usuario. No se modifican los PDF originales ni la memoria. Las aplicaciones conservan sus propios mecanismos de persistencia y no existe sincronización automática acreditada. No se incrementan versiones funcionales por este cierre.

## Acta de aceptación pendiente
| Prueba manual | Estado |
| --- | --- |
| Logotipos, paleta y cabeceras en diez entornos | Pendiente |
| Menús, accesos cruzados y adaptación móvil | Pendiente |
| Ubicación de intercambio en CMIS | Pendiente |
| Consulta del maestro y respaldo sin red en ETP | Pendiente |
| Guardado y recuperación con datos ficticios | Pendiente |
| Importación/exportación y regresión de funciones propias | Pendiente |
| Teclado, zoom, contraste y accesibilidad | Pendiente |

Registrar fecha, aplicación, entorno, resultado, evidencia y observaciones de cada prueba. No declarar aceptación hasta contar con resultados. No usar datos operativos reales para las pruebas.

## Continuación PEC4
1. Completar la aceptación manual sin alterar datos existentes.
2. Redactar manual específico de CMIS (numeración provisional).
3. Contrastar memoria y anexos originales; consolidar adendas, referencias y paginación.
4. Actualizar instantáneas de ETP cuando se autorice una nueva revisión documental. El maestro remoto es la fuente de referencia; la última instantánea publicada contiene 143 registros, mientras el maestro continúa evolucionando.
