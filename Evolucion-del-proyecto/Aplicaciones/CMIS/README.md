# CMIS — Memoria técnica, funcional y continuidad específica

**Corte:** 15/12/2026 · CAM-196.6.4 · [main 5383cf54](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/5383cf54eee7c218f5c4e369cacaf503662b8a8b). Ficha operativa común PRO/BETA/LAB; lectura estática de fuentes y recursos publicados, no prueba de ejecución ni validación contractual.

## 1. Entrada y fuentes de referencia
Consultar [AGENTS.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/AGENTS.md), [STATUS](../../STATUS.md), [HANDOFF global](../../HANDOFF.md), [DECISIONS](../../DECISIONS.md), [hoja de ruta](../../Hoja-de-ruta.md), [maestro CAM](../../Registro-maestro-de-cambios.csv) y [CHANGELOG](../../CHANGELOG.md). Reutilizar [README PRO](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS-src/README.md), [README BETA](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS-BETA-src/README.md), [DEPLOYMENT](../../DEPLOYMENT.md), [DATA_MODEL](../../DATA_MODEL.md) y [ARCHITECTURE](../../ARCHITECTURE.md). Los README técnicos describen etapas históricas CAM-144 y cuatro claves iniciales, no el inventario actual. No modificar esos archivos de main en esta fase. El manual académico específico se mantiene pendiente en CAM-196.7; numeración provisional Anexo 17, no definitiva. No se localizó un plan de pruebas CMIS independiente en el árbol documental inspeccionado.

## 2. Alcance y entornos
Cuadro de Mando Integral del Servicio: medición operativa, análisis ANS/OLA/KPI, revisión de desviaciones y seguimiento documental. SCSP conserva supervisión del proyecto; CMIS no aprueba controles ni impone penalizaciones automáticamente. Datos iniciales simulados; no conexión real acreditada a GLPI, SharePoint o Entra/Graph.

| Entorno | Versión visible | Fuente y salida | Acceso |
| --- | --- | --- | --- |
| PRO | 1.1 | [CMIS-src](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS-src/src/App.tsx) / [CMIS](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS/index.html) | [Abrir](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/CMIS/) |
| BETA | 1.1-dev.13 | [CMIS-BETA-src](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS-BETA-src/src/App.tsx) / [CMIS-BETA](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS-BETA/index.html) | [Abrir](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/CMIS-BETA/) |
| LAB | 0.1-dev.2 | [CMIS-LAB](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS-LAB/index.html) | [Abrir](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/CMIS-LAB/) |

PRO/BETA React/TypeScript/Vite/Tailwind, salida estática en Pages. App.tsx concentra componentes, lógica y almacenamiento; catalog.ts define catálogo; data.ts define CSV inicial y parser; index.css estilos; main.tsx arranque; vite.config.ts configuración de build. Figma Make original se conserva como antecedente. LAB es banco de pruebas de almacenamiento ficticio, no réplica de medición.

## 3. Inventario funcional contrastado
| Vista principal | Funciones compartidas en fuente PRO/BETA |
| --- | --- |
| Vista resumen | Panel ejecutivo, actividad, cobertura de medición, prioridades, alertas, comparación acumulada |
| Detalle de indicadores | Catálogo, análisis ANS/SLA, seis OLA, KPI, histórico y evolución, edición mensual y asistente CSV |
| Incumplimientos y penalizaciones | Resumen, PPT, PCAP, acciones preventivas/correctivas, histórico y gestión de evidencias |
| Informe de seguimiento | Configuración, bloques, observaciones, conclusiones, recomendaciones, versiones y exportación HTML/CSV/impresión |
| Intercambio ETP / SCSP | PRO informativo; BETA exportación mensual consolidada |
 
Las cinco etiquetas de views146 son navegación principal, no cinco aplicaciones independientes. Selector de servicios y preferencias comunes; servicio inicial Service Desk y otros servicios locales. No confundir estados técnicos con decisiones del responsable del contrato. Conservar distinción entre observación, imputabilidad, propuesta, alegaciones, decisión, importe propuesto/aprobado y verificación de acción. No deducir penalizaciones ni criterios legales por el nombre de una vista.

### Catálogo y medición
[Catalog.ts](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS-BETA-src/src/catalog.ts) contiene 57 IDs: 20 ANS, 6 OLA y 31 KPI (mismo blob en PRO/BETA, 5f0e63c7f8a0027c87b3e9f96e0dc2fc49444cf4). Campos: id, family, name, category, provenance, origin, objective, unit, calculation, source, periodicity, responsible, reference, notes. Es inventario del código, no nuevo contraste PPT/PCAP/oferta. No inventar objetivos para KPI sin umbral ni equiparar OLA a penalización contractual.
[Data.ts](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS-BETA-src/src/data.ts) comparte blob 48ef2189aac91860e64378fab70f05b2541a3d08: datos mensuales de 2027 y generación determinista de 2028 (24 periodos iniciales, datos simulados). Filtros mensual/trimestral/semestral/anual. ratio agrega numeradores/denominadores antes de dividir; denominador cero resulta null. value calcula indicador anual solo con 12 filas y denominador positivo (fórmula específica de código). state conserva operadores estrictos y no estrictos; resultado no finito/nulo no evaluable; alerta preventiva cuando supera el criterio pero se encuentra a distancia <=2.000001 del objetivo. Es comportamiento implementado, no margen contractual validado. OLA medido permanece pendiente de validación según catalogResult. KPI distingue resultado, cobertura y objetivo. No modificar fórmulas, muestras, umbrales, referencias ni estados sin contraste y autorización.

## 4. Identidad visual y compilación
Paleta verificada previamente en CSS compilado: #69479c primario, #49316d oscuro, #eee8f6 suave (DEC-016). Conservar cmis-logo.svg, cabecera CAM-195 con identificador a la derecha, menú Ecosistema, preferencias, accesibilidad y semáforos. HTML PRO y BETA referencian recursos propios con ?cam=195; las hojas UI-Common externas no son idénticas entre entornos, revisar importaciones al cambiar comunes.
- PRO: assets/index-BJ-m-FI4.js y index-yPhgd_mL.css.
- BETA: assets/index-B6M1OgAH.js y index-B5JRiNAz.css.
- Lectura de bundles confirma etiqueta de entorno/versión y diferencia de vista de intercambio. No certifica equivalencia completa con fuentes.
- Node 22 (BETA README 22.12+), pnpm 10.34.3, dependencias congeladas; compilar en árbol correspondiente con procedimiento [DEPLOYMENT](../../DEPLOYMENT.md), verificar dist y promover solo con autorización. CAM-195 modificó fuentes y recursos compilados; no se ejecutó nueva compilación en esta actuación. Mantener Figma como histórico, no como destino principal actualizado.

## 5. Datos e integraciones
[DATA_MODEL](../../DATA_MODEL.md) contiene las siete claves por entorno: registro de servicios, preferencias y cinco bloques por servicio (incumplimientos, acciones, mediciones, log e informes). CMIS-PROD: y CMIS-BETA: separados; servicio por defecto usa clave base, otros usan sufijo :service:<id>. No cambiar claves ni considerar rutas una frontera de seguridad.
- Edición mensual e importación CSV: año 2027/2028, mes entero válido en importación, mapeo de columnas, comprobación de duplicados, valores finitos/no negativos, numeradores/denominadores con excepciones específicas, advertencias de coherencia y muestras cero. Seleccionar filas, motivo y confirmación; guardar mediciones e histórico de cambios con intento de reversión ante fallo. No afirmar atomicidad ni recuperación probada. CSV exportado por periodo no es una copia completa de todos los servicios y datos.
- BreachRecord y CorrectiveAction separados, informes SavedReport con identificador, versión, estado, periodo, responsable, bloques y texto. Exportación de seguimiento contractual JSON/CSV e informes HTML/CSV; verificar alcance por tipo. No se ha acreditado un exportador integral de las siete claves con restauración completa.
- AUD-23: loadLocalMeasurements retorna datos iniciales del servicio por defecto cuando no encuentra array válido/no vacío o falla lectura; para otros servicios retorna []. useEffect persiste data. Riesgo potencial de sustituir un estado inválido por datos iniciales al cargar; no se ha probado ni observado pérdida real. Revisar manejo de estado inválido, aviso, copia/recuperación y errores de cuota antes de modificar.
- BETA renderiza Exchange157: exporta etp-cmis-input schema 1, environment beta, 57 filas, solo servicio por defecto, frecuencia mensual y una fila de periodo, correspondencia CESUS válida. No modifica SCSP. SCSP-BETA recibe resumen para seguimiento, clave adicional (AUD-21). Consultar [CAM-96](../../Integracion/Estándar-intercambio-ETP-v1.md) y [memoria SCSP](../SCSP/README.md).
- PRO conserva definición de Exchange157 con environment beta, pero App no renderiza el componente; la vista y bundle publicado informan que el intercambio queda en preproducción. AUD-15 es código residual y riesgo de futura activación, no exportación PRO actualmente acreditada. No activar ni cambiar etiqueta aislada sin autorización y receptores compatibles.
- No se acredita importación nativa completa SCSP → CMIS ni sincronización entre equipos. [CAM-97](../../Integracion/Diseno-persistencia-SharePoint-CAM-97.md) permanece propuesta.

## 6. Evolución y decisiones específicas
CAM-144 migración Figma/GitHub; CAM-145/146 navegación y preferencias; CAM-147–150 cobertura y análisis ANS/OLA/KPI; CAM-151–154 registro, histórico, alertas e importación; CAM-155 informes; CAM-156 servicios; CAM-157/158 intercambio y regresión; CAM-159 promoción 1.1 reservando intercambio a BETA; CAM-178.3/178.4 acceso ecosistema y vista de intercambio; CAM-192.2/194/195 identidad y cabecera. Criterios DEC-004/005/007/013/014/016–020/022/023. Conservar histórico y consultar CAM para evidencia por actuación.

## 7. Pruebas y recuperación
Antecedentes: [CI CAM-192.2](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400137892), [Pages CAM-195](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49402113419), conformidad visual comunicada por propietario para cabecera. No equivalen a nueva regresión funcional. Workflows históricos en DEPLOYMENT; no ejecutar el de escritura sin revisión. Los siguientes casos son propuesta pendiente, no acta.

| Caso | Comprobación pendiente con datos ficticios |
| --- | --- |
| CMIS-P01 | Recompilar ambas fuentes y contrastar salida, 57 IDs/24 periodos, logo, cabecera, versión, rutas y consola |
| CMIS-P02 | Ratios, operadores, límites, muestra cero, anual incompleto, alertas, OLA sin validar y KPI sin objetivo |
| CMIS-P03 | Registro mensual, motivo, importación CSV válida/inválida, duplicados, mapeo, advertencias y trazabilidad |
| CMIS-P04 | Aislamiento servicio/entorno, recarga, estado inválido y errores de almacenamiento; AUD-23 |
| CMIS-P05 | Incumplimientos PPT/PCAP, propuestas, acciones, histórico y recuperación JSON sin aprobación automática |
| CMIS-P06 | Informes, versiones, bloques, HTML/CSV/impresión, contenido y cobertura |
| CMIS-P07 | Exportación BETA, correspondencia ETP y recepción SCSP-BETA; PRO conserva restricción, AUD-15/21 |
| CMIS-P08 | Inventario y restauración de copias por clave, navegador aislado, LAB y accesibilidad/móvil |

Registrar fecha, versión, entorno, datos, resultado, evidencia y revisor. No ejecutar sobre datos del usuario. [SECURITY](../../SECURITY.md) y [DEPLOYMENT](../../DEPLOYMENT.md) rigen recuperación y publicación. Manual específico académico pendiente; no alterar Anexo 06 ni originales.

## 8. Incidencias y tareas abiertas
- AUD-15 / T-CMIS-01: función exportadora residual PRO no renderizada; mantener bloqueo, analizar antes de promoción.
- AUD-17 / T-CMIS-02: nueva compilación y regresión CAM-195 pendientes.
- AUD-23 / T-CMIS-03: revisar recuperación ante almacenamiento inválido y riesgo de persistencia del valor inicial; sin pérdida acreditada.
- AUD-21 / T-SCSP-03: comprobar respaldo del histórico consolidado receptor.
- T-QA-01: ejecutar casos CMIS-P01–08; no acreditar WCAG ni integración sin pruebas.
- T-TFG-01: manual académico CMIS provisional y revisión de memoria/anexos, contraste documental de indicadores y condiciones contractuales.

## 9. HANDOFF específico CMIS
Fecha 15/12/2026; última tarea CAM-196.6.4: ficha específica, contraste fuentes/catálogo/datos/HTML/bundles; aclaración AUD-15 y registro AUD-23. Versiones sin cambios. Fuentes fijadas a main 5383cf54: App PRO 99ebb06ebd2cdb4397de07190fbc041889402ce8, BETA 8f6b8252887e17439e056f4d842a12c8b8965e35, LAB d4243bc0dce72a654a2366bed62fbf80ec143806; bundles PRO f3e8e12174e6a3807e80927ceefd763d152ca212 / BETA 332fd707cfd84b423e8a55fe3f0b5071284f7819. No nueva compilación, ejecución funcional, acceso a datos privados ni contraste directo de pliegos. Próxima actuación global CAM-196.6.5 memoria GTC; trabajo CMIS pendiente según sección 8. Actualizar HANDOFF específico después de intervención significativa y referenciar CAM, commits y pruebas.

## Complemento académico y continuidad — CAM-196.7 (15/12/2026)
Creado [manual académico CMIS (Anexo 17 provisional)](../../Anexos-revisados/Anexo-17-Diseno-funcional-manual-y-evolucion-CMIS.md) con alcance, arquitectura, ciclo de uso, evolución, limitaciones y referencias. Sustituye la indicación de «manual pendiente» únicamente en cuanto a borrador preparado; aprobación, contraste de pliegos y numeración final pendientes. No se modifican funciones, datos ni versiones ni se realizan pruebas nuevas. Ver [matriz académica](../../Revision-memoria-CAM-192.8.md). Próximo trabajo CMIS: incidencias y pruebas de la sección 8 cuando se autoricen; siguiente global CAM-196.8.

## CAM-198.1 — Análisis de protección CMIS
CAM-198.1 (15/12/2026): análisis T-CMIS-03 / AUD-23 sobre [App.tsx BETA](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/2af418e31f75ec5671857cbf4941bdff5ea8889f/CMIS-BETA-src/src/App.tsx), blob 8f6b8252887e17439e056f4d842a12c8b8965e35. Reproducción JS de loadLocalMeasurements contrastada textualmente tras retirar anotaciones TS; almacenamiento ficticio y cabecera reducida year/month/test. Simulado efecto de escritura de montaje. 11 casos: ausencia inicializa; válido conserva; JSON roto, objeto incorrecto, array vacío del servicio principal y fallo transitorio de lectura sustituyen por ejemplos; JSON roto de servicio secundario sustituye por []; vacío secundario conserva; mes decimal y duplicados aceptados; error de cuota lanza excepción sin cambiar valor. Riesgo reproducido en aislamiento, no pérdida real ni ejecución de React/navegador. Vías de escritura: efecto data, saveMeasurement151, applyImport154; lectura previa a try en guardado mensual y reversión de mejor esfuerzo. No se modifica código ni main; maestro 172 al cierre.
Diseño propuesto CAM-198.2: distinguir ausencia de clave, array vacío válido, datos válidos, inválidos y lectura inaccesible; no escribir en montaje ni sustituir contenido inválido; mostrar estado y bloquear las dos operaciones explícitas de escritura mientras exista bloqueo; ofrecer descarga local del original y recuperación voluntaria validada, sin enviar datos al repositorio. Conservar claves/servicio y formato; copia previa con comprobación de cuota, detectar cambios concurrentes antes de guardar, controlar errores y reversión de mediciones/log. Validar cabeceras, números finitos, año, mes entero y unicidad de periodo sin introducir nuevas reglas contractuales ni eliminar filas automáticamente. No mostrar datos de ejemplo como mediciones reales durante bloqueo. Pruebas propuestas: 11 casos reproducidos más recuperación válida/inválida, fallo de copia, fallo de escritura de log, concurrencia, aislamiento PRO/BETA y servicio, recarga y exportación. Compilar fuente BETA y verificar dist antes de publicación; QA visual pendiente. Otras claves no incluidas en esta corrección.
Siguiente: CAM-198.2 implementar protección de mediciones en rama aislada BETA, añadir pruebas reproducibles con datos ficticios, sin modificar PRO, workflows ni datos reales. T-TFG-01 y T-QA-01 siguen prioritarias.
