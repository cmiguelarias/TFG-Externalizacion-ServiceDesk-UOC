# Planificación y gestión de la externalización de un Service Desk
## ANEXO 17 (provisional) — Diseño funcional, manual de usuario y evolución de CMIS

**Revisión 0.2 · 15/12/2026 · Borrador para PEC4.** Numeración pendiente del orden de referencia definitivo de la memoria. No sustituye Anexo 06, Anexo 10 ni el prototipo original. Fuente de implementación: [main 5383cf54](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/5383cf54eee7c218f5c4e369cacaf503662b8a8b). El contenido describe diseño y funcionamiento previsto del prototipo académico, contrastado mediante lectura de código; no es un acta de aceptación ni un nuevo análisis contractual.

## 1. Objeto y alcance
CMIS materializa el modelo de medición y seguimiento del Service Desk mediante un cuadro de mando interactivo. Facilita la consulta de actividad, resultados, desviaciones e informes y el registro de actuaciones asociadas. Conserva Figma Make como antecedente del diseño y amplía su uso mediante una publicación estática en GitHub Pages. GLPI sigue siendo la herramienta ITSM de referencia del proyecto; no hay conexión real acreditada a GLPI ni fuentes corporativas. Los datos iniciales 2027–2028 son simulados. El prototipo no determina penalidades ni aprueba decisiones contractuales de forma automática.

## 2. Arquitectura y versiones
| Entorno | Versión | Acceso |
| --- | --- | --- |
| Producción académica | 1.2 | [CMIS](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/CMIS/) |
| Preproducción académica | 1.1-dev.14 | [CMIS-BETA](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/CMIS-BETA/) |
| Laboratorio | 0.1-dev.2 | [CMIS-LAB](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/CMIS-LAB/) |

PRO y BETA utilizan React, TypeScript, Vite y Tailwind, con árboles fuente y salidas compiladas independientes. LAB es un banco de almacenamiento ficticio, no una réplica funcional. ETP organiza el acceso, SCSP controla el proyecto y CMIS conserva su función especializada. La arquitectura, claves y procedimientos técnicos se desarrollan en [memoria CMIS](../Aplicaciones/CMIS/README.md), [arquitectura](../ARCHITECTURE.md), [modelo de datos](../DATA_MODEL.md) y [publicación](../DEPLOYMENT.md).

## 3. Modelo funcional y trazabilidad
| Vista | Finalidad | Referencia académica orientativa |
| --- | --- | --- |
| Vista resumen | Lectura ejecutiva de actividad, cobertura, alertas y prioridades | 5.6, informe de seguimiento |
| Detalle de indicadores | Catálogo, análisis ANS/SLA, OLA y KPI, evolución temporal, mediciones | 5.6, Anexo 06 |
| Incumplimientos y penalizaciones | Registrar y revisar circunstancias, evidencias, propuestas y acciones | 5.6, revisión contractual |
| Informe de seguimiento | Configurar, preparar y exportar documentación del periodo | 5.5–5.6 |
| Intercambio ETP / SCSP | Información consolidada para seguimiento; exportación reservada a BETA | 5.9, Anexo 10 |

El catálogo de código contiene 57 elementos: 20 ANS, 6 OLA y 31 KPI/métricas. El índice del Anexo 06 documenta la misma distribución; no se ha contrastado la matriz XLSX campo a campo ni se incorporan nuevos objetivos. Los OLA requieren validación durante la transición; no equiparar incumplimientos de OLA a penalidades. El prototipo contiene 24 periodos mensuales iniciales simulados (2027 y 2028). La consulta admite agregación mensual, trimestral, semestral y anual. Las tasas se agregan mediante numeradores y denominadores, no promediando porcentajes sin ponderación. Muestras sin denominador se distinguen de resultados cero; objetivos, cobertura y estados deben interpretarse según cada indicador y su procedencia. No modificar criterios, operadores, fórmulas ni responsabilidades sin contraste PPT, PCAP y oferta.

## 4. Manual de usuario: ciclo de trabajo
### 4.1 Acceso y selección del ámbito
Abrir CMIS desde ETP o el enlace de entorno. Comprobar cabecera y versión antes de trabajar. Seleccionar el servicio monitorizado y el periodo de consulta. La plantilla Service Desk incluye datos simulados; un servicio nuevo puede no contener mediciones. No introducir datos reales ni utilizar el mismo perfil de navegador para experimentar con datos que se deban conservar.

### 4.2 Consultar y revisar indicadores
En Vista resumen, revisar actividad, cobertura y prioridades. En Detalle de indicadores, seleccionar familia, indicador y periodo; consultar objetivo, fuente, resultado, tendencia y desviaciones. Distinguir resultados no evaluables, alertas preventivas y criterios de cumplimiento. Las alertas sirven para orientar la revisión, no son decisiones contractuales. Si falta información, comprobar registro y procedencia antes de interpretar el resultado.

### 4.3 Registrar mediciones
Acceder a Registro mensual y control de cambios. Seleccionar año y mes, revisar campos y muestras, introducir o modificar datos ficticios, justificar el cambio y confirmar según controles disponibles. Revisar histórico de modificaciones. El asistente CSV permite seleccionar archivo, mapear columnas y revisar duplicados, valores inválidos y advertencias antes de confirmar las filas. Mantener copia compatible; no sustituir un periodo sin revisar datos existentes. El CSV de un periodo no es una copia integral de todos los servicios. Ante error de almacenamiento, no restablecer ni borrar claves.

### 4.4 Revisar incumplimientos y acciones
Acceder a Incumplimientos y penalizaciones; distinguir ajustes de provisión del PPT y penalidades del PCAP. Revisar evidencia, circunstancia, imputabilidad, propuesta, alegaciones y decisión cuando procedan. Registrar acciones preventivas o correctivas con responsable, vencimiento, estado y evidencia de verificación. La aplicación no sustituye el procedimiento contractual ni a las autoridades competentes. No introducir importes ni porcentajes nuevos a partir del prototipo. Referenciar Anexo 06 y matriz de incumplimientos de la memoria.

### 4.5 Preparar el informe
En Informe de seguimiento, configurar periodo, servicio, bloques y observaciones; incorporar conclusiones y recomendaciones. Revisar resultados, cobertura y ausencia de muestra, así como coherencia con desviaciones y acciones. Guardar la versión del informe y utilizar exportación HTML/CSV o impresión según disponibilidad. El bloque de calidad y cobertura de mediciones complementa el informe funcional; la versión del prototipo no modifica la estructura contractual del informe prevista en la memoria. La remisión y revisión por los órganos de gobernanza se mantienen en el procedimiento académico, no se automatizan ni se acreditan desde CMIS.

### 4.6 Intercambio y recuperación
En BETA, seleccionar Service Desk, una medición mensual y correspondencia CESUS válida en Intercambio ETP / SCSP. Exportar etp-cmis-input v1 y validar su recepción en SCSP-BETA mediante procedimiento previsto; no constituye prueba extremo a extremo. PRO muestra información y mantiene deshabilitada la exportación ampliada. No cambiar etiquetas ni habilitar funciones residuales. El almacenamiento es local por entorno/servicio y no se sincroniza entre equipos. Las copias, validadores y limitaciones están en [memoria CMIS](../Aplicaciones/CMIS/README.md). No se acredita una restauración integral de las siete claves.

## 5. Evolución y control de cambios
| CAM | Aportación |
| --- | --- |
| 144 | Migración a GitHub, conservación de Figma como antecedente |
| 145–146 | Navegación y preferencias |
| 147–150 | Cobertura y análisis de ANS, OLA y KPI |
| 151–154 | Registro mensual, histórico, alertas e importación CSV |
| 155–156 | Informes y servicios |
| 157–159 | Intercambio, regresión y promoción selectiva 1.1 |
| 178–195 (según maestro) | Navegación transversal, estilos, entorno y corrección de cabecera |
| 196.6.4 / 196.7 | Memoria técnica y manual académico provisional |

Consultar [registro maestro CAM](../Registro-maestro-de-cambios.csv) y [CHANGELOG](../CHANGELOG.md) para detalle y evidencia, no duplicar historia. La promoción no incluye automáticamente las funciones de BETA.

## 6. Validación, seguridad y limitaciones
Evidencia disponible: [CI CAM-192.2](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400137892), [Pages CAM-195](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49402113419), conformidad visual comunicada para cabecera. No se han ejecutado nuevas pruebas funcionales, compilaciones ni contraste contractual directo en esta actuación. Los ocho casos CMIS-P01–08 de la memoria específica quedan pendientes, incluidos recuperación ante datos inválidos, paridad de estilos y recepción de intercambio. No se acredita pérdida real ni cumplimiento WCAG. GitHub público: no almacenar información confidencial. La integración con SharePoint/Entra/Graph se mantiene como propuesta.

## 7. Referencias y acceso
- [Anexo 06 (matriz, consulta)](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fraw.githubusercontent.com%2Fcmiguelarias%2FTFG-Externalizacion-ServiceDesk-UOC%2Fmain%2FAnexos%2FAnexo-06-Matriz-integrada-ANS-SLA-OLA-KPI.xlsx) · [Archivo directo](https://raw.githubusercontent.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/main/Anexos/Anexo-06-Matriz-integrada-ANS-SLA-OLA-KPI.xlsx).
- [Figura 31 (representación funcional)](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/visor.html?archivo=Figuras/5.6.1.4-Figura-31-Representacion-funcional-CMIS.svg) · [SVG directo](https://raw.githubusercontent.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/main/Figuras/5.6.1.4-Figura-31-Representacion-funcional-CMIS.svg). Numeración según repositorio, comprobar memoria final.
- [Catálogo de código](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS-BETA-src/src/catalog.ts) · [Datos iniciales simulados](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS-BETA-src/src/data.ts) · [Fuentes PRO](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS-src/src/App.tsx) · [Fuentes BETA](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS-BETA-src/src/App.tsx).
- [Adenda Anexo 10](Adenda-Anexo-10.md) · [Adenda Anexo 12](Adenda-Anexo-12.md) · [Propuesta de actualización PEC4](../Revision-memoria-CAM-192.8.md).

**Estado documental:** borrador Markdown, no PDF definitivo ni documento entregado. Revisar coherencia, referencias, capturas, numeración, fuente contractual y extensión antes de incorporar a PEC4. La memoria debe conservar una explicación autónoma del modelo y sus aportaciones, sin trasladar todo el contenido esencial a este anexo.

## CAM-198.8 — Cierre técnico/documental CMIS
CAM-198.8 (15/12/2026): cierre técnico/documental del incremento T-CMIS-03 / AUD-23, PRO 1.2 y BETA 1.1-dev.14 publicadas, LAB intacto. Pages PRO 49585350320 confirmado nuevamente, tres jobs correctos. CI BETA 34/34 y PRO 43/43; aceptación parcial BETA comunicada, aceptación PRO y recuperación en navegador pendientes. [Acta de cierre](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/desarrollo-scsp-6.0/Evolucion-del-proyecto/Pruebas-y-validaciones/Acta-cierre-CAM-198-CMIS.md) con diez controles pendientes y riesgos; actualizados manual CMIS provisional, adendas 10/12 y propuesta PEC4. Sin cambios en main, aplicaciones, workflows, datos ni entregables originales. Maestro 187 al cierre.
Siguiente: priorizar T-TFG-01 (PEC4), contrastar memoria real, consolidar anexos y enlaces; T-QA-01 conserva pruebas pendientes. Otras correcciones técnicas según prioridad y autorización, sin regenerar instantáneas ETP por cada CAM.

### Copias y recuperación de mediciones (PRO 1.2 / BETA 1.1-dev.14)
En el servicio activo, abrir «Copias y recuperación de mediciones». Descargar el original o copia anterior; conservar fuera del navegador. Seleccionar JSON de copia válido del mismo servicio y entorno, revisar previsualización, confirmar restauración y recargar. Si hay bloqueo, no borrar almacenamiento; descargar original y cuarentena si disponibles. La copia solo incluye mediciones e histórico, no informes, expedientes ni preferencias. El límite de copia/importación es 12 MiB, sujeto a cuota del navegador. No es copia central. No realizar pruebas destructivas con datos habituales. Consultar el acta para límites y resultados.
