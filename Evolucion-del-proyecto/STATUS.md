# STATUS — Estado global vigente del ecosistema

**Corte:** 15/12/2026 · CAM-198.2. **Fuente técnica de referencia (corte histórico; ETP-BETA actualizado posteriormente en CAM-197.2):** [main 5383cf5](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/5383cf54eee7c218f5c4e369cacaf503662b8a8b). Esta ficha describe el estado a ese corte; comprobar de nuevo rama, archivos y despliegues antes de intervenir. No sustituye código, CAM ni evidencia de pruebas. Consultar [HANDOFF](HANDOFF.md), [índice](README.md) y [hoja de ruta](Hoja-de-ruta.md).

## 1. Aplicaciones y entornos

| Aplicación | PRO (ruta y versión) | BETA (ruta y versión) | LAB (ruta y versión) |
| --- | --- | --- | --- |
| ETP | ETP/ · 3.1.1 | ETP-BETA/ · 3.1-dev.6 | ETP-LAB/ · 0.1-dev.2 |
| SCSP | SCSP/ · 7.2.1 | SCSP-BETA/ · 7.2-dev.2 | SCSP-LAB/ · 0.1-dev.2 |
| EVA | EVA/ · 3.1 | EVA-BETA/ · 3.1-dev.9 | EVA-LAB/ · 0.1-dev.2 |
| CMIS | CMIS/ · 1.1 | CMIS-BETA/ · 1.1-dev.13 | CMIS-LAB/ · 0.1-dev.2 |
| GTC | GTC/ · 3.1 | GTC-BETA/ · 3.1-dev.12 | GTC-LAB/ · 0.1-dev.2 |

Los identificadores se contrastaron en los 15 entornos leyendo index.html o App.tsx (CMIS PRO/BETA) en el commit indicado. No son resultados de pruebas funcionales en navegador. Base de acceso: https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/ ; añadir la ruta correspondiente. No se modifican versiones funcionales en CAM-196.9.1.

- ETP: portal de acceso, catálogo y centro documental; el registro remoto es fuente principal. Respaldo integrado en main de 168 filas PRO y 165 BETA; LAB no usa el registro.
- SCSP: control/seguimiento de proyecto; manual propuesto Anexo 13.
- EVA: evaluación y valoración académica de ofertas; manual propuesto Anexo 15.
- CMIS: medición y seguimiento; fuentes CMIS-src y CMIS-BETA-src, salidas estáticas separadas. [Manual específico provisional](Anexos-revisados/Anexo-17-Diseno-funcional-manual-y-evolucion-CMIS.md) creado como borrador.
- GTC: turnos y cobertura; manual propuesto Anexo 16.
- LAB: bancos de prueba locales; Entra ID y Graph no configurados en la auditoría. No acredita persistencia centralizada. Referencias [LAB-Common](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/main/LAB-Common/README.md) e [Integracion/](Integracion/).

## 2. Publicación y validación

| Evidencia | Resultado acreditado |
| --- | --- |
| [CI CAM-192.2](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400137892) | Correcta; alcance, sintaxis y compilación en rama específica |
| [Pages CAM-192.7](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49401215969) | Correcto, commit 25268725 |
| [Pages CAM-195](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49402113419) | Correcto, commit 5383cf54 |
| [Pages CAM-196.9.1](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49485044794) | Correcto, commit 6b121a73; ejecución completa exitosa. Solo documentación, sin promoción funcional. |
| CAM-195: conformidad visual comunicada por el propietario | Favorable para corrección de cabecera CMIS; sin acta individual adjunta |
| Aceptación manual global | Pendiente; consultar [informe de cierre](Informes-de-version/Cierre-homogeneizacion-CAM-192.9.md) |

No se acredita disponibilidad continua, conformidad WCAG, conservación comprobada de datos de navegador ni validación extremo a extremo. La última CI citada es anterior a CAM-195. No se ha ejecutado nueva compilación de CMIS en esta actuación. No publicar PRO ni modificar workflows sin autorización expresa.

## 3. Estado del conocimiento

- Protocolo vigente [AGENTS.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/main/AGENTS.md), [CLAUDE.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/main/CLAUDE.md), [README](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/main/README.md) incorporado con autorización expresa en [main 6b121a73](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/6b121a739f906fd60a82c767edb015055023709f). Rama histórica cam-196-knowledge-protocol 48ad8ba6 conservada con validador informativo; no es punto de entrada vigente.
- Documentación operativa: rama desarrollo-scsp-6.0, carpeta Evolucion-del-proyecto/. No fusionarla íntegramente con main.
- Maestro CAM: 173 registros de evolución al cierre de CAM-198.2, 16 campos, IDs únicos; preservados los registros previos y CAM-01–46 de línea base. CAM-192.9 y CAM-195 reconciliados; no se rellenan otros saltos sin evidencia.
- Estado de instantáneas ETP: 168 filas PRO (diferencia 5) y 165 BETA (diferencia 8) respecto al maestro; no actualizar main sin autorización. El acceso remoto apunta al maestro de la rama documental.
- [DECISIONS](DECISIONS.md) creado; [ARCHITECTURE](ARCHITECTURE.md) y [DATA_MODEL](DATA_MODEL.md) creados; [DEPLOYMENT](DEPLOYMENT.md) y [SECURITY](SECURITY.md) creados; memorias [ETP](Aplicaciones/ETP/README.md), [SCSP](Aplicaciones/SCSP/README.md), [EVA](Aplicaciones/EVA/README.md), [CMIS](Aplicaciones/CMIS/README.md) y [GTC](Aplicaciones/GTC/README.md) creadas; [memoria de infraestructura común](Infraestructura-comun/README.md) creada; trazabilidad académica y manual CMIS provisional preparados; incorporación final PEC4 pendiente; validador documental informativo creado y ejecutado en rama de protocolo; consultar hoja de ruta. Reutilizar manuales, pruebas y documentación existentes.

## 4. Incidencias y riesgos abiertos (equivalente a KNOWN_ISSUES)

Prioridades orientativas de auditoría, no resultados contractuales. Cada corrección funcional o administrativa requiere alcance autorizado.

| ID auditoría | Estado al corte / acción pendiente | Prioridad |
| --- | --- | --- |
| AUD-01 / 14 | Punto de entrada en main autorizado, incorporado y verificado; memorias específicas y comunes disponibles. Descubribilidad resuelta; Claude y recuperación cruzada ChatGPT verificadas documentalmente; Codex/Gemini pendientes no bloqueantes. | Parcialmente resuelto |
| AUD-02 | README principal aún referencia Figma como acceso principal CMIS. Revisar referencia sin eliminar antecedente. | Media |
| AUD-03 | Contador histórico de 21 filas conservado; entrada vigente priorizada al principio del índice. No usar cifra histórica como actual. | Media |
| AUD-04 | Actualización de instantáneas cerrada técnicamente CAM-197.5; mantener consulta remota y mantenimiento periódico autorizado. | Cerrada para este incremento |
| AUD-05 | CAM-192.9 y CAM-195 reconciliados en maestro; cierre documental de este hallazgo. | Resuelto |
| AUD-06 | Saltos CAM restantes: investigar ramas y commits; no inventar ni renumerar. | Media |
| AUD-07 | 52 ramas al corte (51 antes de crear rama del protocolo). Inventariar función e histórico sin borrar. | Media |
| AUD-08 | PR abiertas #16–21: revisar si están superadas o pendientes; no cerrar automáticamente. | Media |
| AUD-09 | Workflows antiguos limitados a ramas específicas; revisar cobertura y generalización antes de proponer cambios. | Alta |
| AUD-10 | main figura como no protegida; rulesets del repositorio devuelve lista vacía; protección detallada 403, reglas heredadas no verificadas. Ver SECURITY; no modificar permisos. | Alta |
| AUD-11 | Commits en main han desencadenado Pages; separar documentación y exigir autorización. Configuración de Pages no accesible en auditoría. | Alta |
| AUD-12 | Referencias técnicas/históricas desactualizadas; contrastar manuales con versiones vigentes. | Media |
| AUD-13 | Dos PDF Anexo 11 distintos por hash; registro consolidado en Anexo 12 y Recursos-de-consulta. Identificar referencia vigente sin eliminar. | Media |
| AUD-15 | CMIS-PRO conserva función Exchange157 con environment beta, no renderizada; fuente y bundle muestran intercambio reservado a BETA. Riesgo de futura activación, no exportación PRO acreditada. Revisar antes de promover. | Media |
| AUD-16 | ETP PRO y BETA comparten claves de favoritos y revisión documental; no implica por sí solo pérdida de datos. Analizar segregación y compatibilidad. | Media |
| AUD-17 | CAM-195 editó fuentes y recursos compilados; no localizada CI de compilación específica posterior. Verificar correspondencia y regresión. | Media |
| AUD-18 | ETP-PRO: title HTML contiene BETA y Producción académica simultáneamente; cabecera visible indica PRO. Revisar metadatos cuando se autorice. | Baja |
| AUD-19 | SCSP-PRO: title HTML conserva BETA junto a Producción académica; revisar metadatos. | Baja |
| AUD-20 | SCSP-PRO: validadores EVA/GTC comprueban beta, frente a acta histórica CAM-109; enlace CMIS todavía Figma. Verificar flujo efectivo y compatibilidad. | Media |
| AUD-21 | SCSP-BETA: histórico CMIS en clave adicional fuera de siete bloques fullKeys66; verificar cobertura de exportación/restauración sin inferir pérdida de datos. | Media |
| AUD-22 | EVA-PRO: title HTML conserva BETA, cabecera visible indica PRO. Revisar metadatos con autorización. | Baja |
| AUD-23 | CMIS: riesgo de sustitución reproducido en simulación CAM-198.1; corrección y pruebas de recuperación pendientes; sin pérdida real acreditada. | Alta |
| AUD-24 | GTC-PRO: title HTML conserva BETA, cabecera visible indica PRO. Revisar metadatos con autorización. | Baja |
| AUD-25 | CMIS-BETA enlaza 7 CSS comunes frente a 11 PRO; comprobar estilos específicos/compilados y paridad, no inferir defecto visual. | Media |
| AUD-26 | LAB: restore valida estado actual; puede fallar ante corrupción aunque exista anterior válido; previsualización puede exceder límite final. Probar recuperación y cuota. | Media |

## 5. Trabajo pendiente y alcance académico

Implantación documental y continuidad ChatGPT–Claude cerradas mediante CAM-196.9.4; Codex/Gemini pendientes no bloqueantes. Consultar [Hoja de ruta](Hoja-de-ruta.md) y [HANDOFF](HANDOFF.md). Correcciones de aplicaciones, aceptación global, consolidación final PEC4 y aprobación de manual CMIS siguen pendientes; la memoria y PDF originales no se han modificado. [Propuesta de revisión académica](Revision-memoria-CAM-192.8.md).

Actualizar este documento tras intervenciones significativas, únicamente con hechos comprobados y referencias. El historial completo permanece en CAM y Git; no duplicarlo aquí.

## Evidencia de automatización CAM-196.8
[Workflow informativo](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/.github/workflows/documentation-validation.yml) · [ejecución correcta](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49483931757): 6 autopruebas, 159 registros (corte anterior a este registro), 0 errores y 2 advertencias por instantáneas ETP de 143 filas. No es aceptación funcional ni escaneo integral; no se ejecuta por cada cambio de rama documental y no bloquea fusiones. La primera ejecución falló por sintaxis y se corrigió en 48ad8ba6. Ver DEPLOYMENT y SECURITY.

## Validación de continuidad CAM-196.9
[Acta](Pruebas-y-validaciones/Acta-continuidad-CAM-196.9.md) recoge 10 comprobaciones documentales satisfactorias (una con mejora del índice) y dos pendientes: prueba externa y publicación autorizada. Corte previo de 160 registros, 24 decisiones, 12 impactos AC, cinco memorias y 15 referencias de fuentes coincidentes. No nueva CI ni pruebas funcionales; el maestro ahora contiene 161 filas. No implica que otros clientes carguen automáticamente el protocolo.

## Incorporación autorizada — CAM-196.9.1
[Commit](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/6b121a739f906fd60a82c767edb015055023709f) contiene exclusivamente AGENTS.md, CLAUDE.md y ampliación README.md. Comparación de árboles: 162 archivos preexistentes idénticos, 0 eliminaciones, README original íntegro. [Pages](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49485044794): Correcto, commit 6b121a73; ejecución completa exitosa. No se ejecutan nuevas pruebas funcionales ni se amplían permisos. Las referencias históricas al protocolo de la rama de trabajo deben interpretarse como antecedentes; seguir main y HANDOFF global. El validador sigue en rama de trabajo.

## Cierre CAM-196.9.2
15/12/2026 — CAM-196.9.2: cierre documental de implantación. Comparación directa 5383cf54..main: un commit, AGENTS.md +78 líneas, CLAUDE.md +7 y README.md +7, cero eliminaciones. Actions 49485044794: jobs build, report-build-status y deploy completados con éxito, comprobados por identificador; la consulta por SHA/evento push no devolvió ejecuciones. No nueva CI ni aceptación funcional. Prueba externa con Claude u otro cliente pendiente. Sin modificaciones de main, aplicaciones, versiones, datos, workflows o permisos.
Siguiente: prueba externa de continuidad con otro cliente IA en modo lectura; después priorizar T-TFG-01 (PEC4) y T-QA-01, y solicitar autorización específica para correcciones o actualización de respaldo ETP.

## Validación cruzada CAM-196.9.3–4
CAM-196.9.3 (15/12/2026): [commit Claude cbb6386](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/cbb638620fe22a0507c6c059c34efa17e4ed79c9) registra la reconstrucción documental con Claude en modo lectura y posterior registro autorizado; tres archivos documentales modificados, sin cambios funcionales. Según su registro, 15 versiones coincidentes y 52 ramas; clon superficial, sin comprobación de Actions, PR #16–21 ni protección de ramas. No se acredita carga automática ni aceptación funcional.
CAM-196.9.4 (15/12/2026): ChatGPT recuperó la actuación de Claude desde AGENTS, HANDOFF, STATUS y maestro, sin necesitar el texto de su conversación. Comparación d18c19f..cbb6386: un commit, exactamente HANDOFF, STATUS y CSV. main permanece en 6b121a73. Maestro previo: 164 registros, 16 campos e IDs únicos. Se reconcilian índice, estado, historial, hoja de ruta y acta, preservando la fila de Claude y el histórico. No se ejecutan pruebas funcionales ni nuevas CI. Validación cruzada documental satisfactoria, no prueba ciega de ChatGPT.
Siguiente actuación propuesta: T-ETP-01, analizar y preparar la actualización del respaldo ETP (143 frente a 165 registros al cierre; diferencia 22); no publicar ni modificar main sin autorización específica. T-TFG-01 (PEC4) y T-QA-01 siguen prioritarias; correcciones técnicas según riesgo y autorización. Codex y Gemini quedan pendientes, no bloqueantes, para cuando se utilicen.

## Preparación T-ETP-01
CAM-197.1 (15/12/2026): T-ETP-01 preparado en rama cam-197-etp-snapshot, [commit candidato](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/09208ff6e03b617de8b3b3f92af2f39af3f75740). Fuente fijada al [maestro de 165 registros](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/16ed0dc1b3532c6fb6bec5b2cec117ad36eb01c8/Evolucion-del-proyecto/Registro-maestro-de-cambios.csv). Ambos HTML publicados contienen 143 filas idénticas a las correspondientes del maestro; 22 ausentes, ninguna eliminada o alterada. LAB no tiene registro equivalente. Candidato BETA: solo constante EVO_SNAPSHOT y mensaje inicial (165 registros, corte CAM-196.9.4); decodificación JSON idéntica al maestro y resto del HTML idéntico. Sin cambio de versión, almacenamiento, consulta remota o catálogo. Sin publicación ni pruebas de navegador/CI. Maestro ahora 166; candidato 165 (diferencia 1 por trazabilidad de esta actuación); publicados 143 (diferencia 23).
Siguiente: validar candidato aislado y solicitar autorización específica para incorporar exclusivamente ETP-BETA/index.html a main (puede activar Pages). Mantener PRO y LAB intactos; no fusionar documentación histórica. Actualizar respaldo PRO solo con autorización posterior. PEC4 y QA siguen prioritarias.

## Publicación T-ETP-01 — CAM-197.2
CAM-197.2 (15/12/2026): autorizada la actuación BETA mediante conformidad del propietario al siguiente paso. [Commit main](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/e7f7f2f244c2daa0369e0e6e82471656e4446f99) idéntico al candidato 09208ff6e03b617de8b3b3f92af2f39af3f75740; diff exclusivamente ETP-BETA/index.html, dos líneas modificadas. El parser ejecutado coincide textualmente con evoParse del HTML: 165 filas, 16 campos, IDs únicos, coincidencia con maestro y rechazo de CSV incorrecto; 143 registros previos conservados. Consulta remota, almacenamiento, diseño y versión funcional sin cambios. Pages 49572990613 observado in_progress; conclusión pendiente. No se acredita aún despliegue satisfactorio. [Evidencia Pages](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49572990613). No se ha realizado prueba de navegador, red o aceptación funcional. Maestro 167 registros al cierre; respaldo BETA en main 165 (diferencia 2), PRO 143 (diferencia 24); LAB sin registro equivalente.
Siguiente: comprobar Pages si aún pendiente y realizar aceptación manual ETP-BETA (consulta remota y respaldo ante fallo de red, filtros y revisión personal). CAM-197.3: preparar actualización PRO y promover únicamente con autorización expresa. PEC4 y QA siguen prioritarias.

## Confirmación posterior CAM-197.2.1
CAM-197.2.1 (15/12/2026): confirmación posterior de [Pages 49572990613](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49572990613), ejecución completed/success; build, report-build-status y deploy completed/success. main sigue en e7f7f2f244c2daa0369e0e6e82471656e4446f99. Intento de acceso directo desde entorno de prueba sin resolución DNS (curl código 6); no se pudo abrir la aplicación real ni ejecutar pruebas de navegador. No atribuir el fallo de acceso a Pages. P11–P13 y aceptación funcional siguen pendientes; comprobar desde sesión privada del propietario o navegador con acceso. Sin cambios en aplicaciones ni nueva publicación. Maestro 168 tras registrar esta comprobación; respaldo BETA 165, PRO 143.
Siguiente: aceptación manual ETP-BETA: abrir página, confirmar consulta remota, buscar CAM-196.9.4, probar filtro, marcar/revertir revisión de prueba y simular fallo bloqueando solo solicitud del CSV remoto en sesión privada. Criterio: respaldo inicial de 165 registros y mensaje de contingencia. No promover PRO sin aceptación y autorización expresa CAM-197.3.

## Preparación PRO — CAM-197.3
CAM-197.3 (15/12/2026): candidato PRO preparado en rama cam-197-3-etp-pro-snapshot, [commit](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/9693b5279b4b24107cdde672aac40035f2a4ac6f). Instantánea de 168 registros fijada al [maestro](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/baf6dabfda788cd1649e1a6d55a8121f1a658180/Evolucion-del-proyecto/Registro-maestro-de-cambios.csv). 16 campos, IDs únicos, todos los 143 registros PRO y 165 BETA conservados. Decodificación JSON idéntica al maestro de corte. Diff exclusivamente ETP/index.html, constante EVO_SNAPSHOT y mensaje de corte; resto HTML idéntico. Sin cambio de versión, datos locales, diseño o lógica. main permanece en e7f7f2f244c2daa0369e0e6e82471656e4446f99; no se ha publicado PRO ni ejecutado CI o pruebas de navegador. Aceptación BETA no confirmada por el propietario; no se presume superada. Maestro 169 al cierre, candidato 168, PRO publicado 143, BETA 165.
Siguiente: completar aceptación manual BETA (P11–P13 y respaldo ante fallo de red), obtener autorización expresa de publicación PRO y solo entonces incorporar el candidato exclusivamente ETP/index.html a main; comprobar alcance y Pages. No promover por conformidad genérica con el siguiente paso. PEC4 y QA siguen prioritarias.

## Publicación PRO — CAM-197.4
CAM-197.4 (15/12/2026): el propietario comunica «BETA funciona correctamente y autorizo el pase a producción». Aceptación general BETA comunicada, no evidencia individual de P11–P13 ni de desconexión. [Commit PRO](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/2af418e31f75ec5671857cbf4941bdff5ea8889f) idéntico al candidato 9693b5279b4b24107cdde672aac40035f2a4ac6f; solo ETP/index.html, constante EVO_SNAPSHOT y mensaje de corte; resto HTML idéntico. 168 registros, 16 campos, IDs únicos; los 143 previos conservados. Versiones, almacenamiento, diseño, BETA, LAB y restantes aplicaciones intactos. Pages 49574743099: queued; conclusión pendiente. Verificación final pendiente. [Evidencia Pages](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49574743099). No se realiza aceptación funcional independiente en navegador. Maestro 170 registros al cierre; respaldo PRO 168 (diferencia 2), BETA 165 (diferencia 5); instantáneas de contingencia, maestro remoto vigente.
Siguiente: confirmar conclusión final de Pages 49574743099 y cerrar T-ETP-01 técnicamente; mantener aceptación manual detallada pendiente en T-QA-01. Después abordar incidencias técnicas según prioridad, sin desplazar T-TFG-01 (PEC4). No regenerar respaldo por cada registro de trazabilidad.

## Cierre T-ETP-01 — CAM-197.5
CAM-197.5 (15/12/2026): cierre técnico/documental de la actualización de instantáneas T-ETP-01 / AUD-04. [Pages PRO 49574743099](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49574743099) completed/success; build, report-build-status y deploy correctos; main permanece en 2af418e31f75ec5671857cbf4941bdff5ea8889f. PRO 168, BETA 165, maestro 171 al cierre (diferencias 3 y 6); el maestro remoto sigue siendo fuente principal. Aceptación general BETA comunicada por el propietario en CAM-197.4; P11–P13, desconexión y aceptación detallada pendientes en T-QA-01. No se regeneran instantáneas por cada CAM; futuras actualizaciones y revisión de catálogo/referencias quedan como mantenimiento separado sujeto a autorización. Sin cambios en aplicaciones, datos ni main.
Siguiente actuación propuesta: CAM-198, análisis T-CMIS-03 / AUD-23 de persistencia y recuperación de mediciones inválidas, inicialmente BETA y datos ficticios. Contrastar fuentes, reproducir riesgo y definir pruebas antes de implementar; no afirmar pérdida real ni promover PRO sin autorización. Mantener T-TFG-01 (PEC4) y T-QA-01 prioritarias.

## CAM-198.1 — Análisis de protección CMIS
CAM-198.1 (15/12/2026): análisis T-CMIS-03 / AUD-23 sobre [App.tsx BETA](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/2af418e31f75ec5671857cbf4941bdff5ea8889f/CMIS-BETA-src/src/App.tsx), blob 8f6b8252887e17439e056f4d842a12c8b8965e35. Reproducción JS de loadLocalMeasurements contrastada textualmente tras retirar anotaciones TS; almacenamiento ficticio y cabecera reducida year/month/test. Simulado efecto de escritura de montaje. 11 casos: ausencia inicializa; válido conserva; JSON roto, objeto incorrecto, array vacío del servicio principal y fallo transitorio de lectura sustituyen por ejemplos; JSON roto de servicio secundario sustituye por []; vacío secundario conserva; mes decimal y duplicados aceptados; error de cuota lanza excepción sin cambiar valor. Riesgo reproducido en aislamiento, no pérdida real ni ejecución de React/navegador. Vías de escritura: efecto data, saveMeasurement151, applyImport154; lectura previa a try en guardado mensual y reversión de mejor esfuerzo. No se modifica código ni main; maestro 172 al cierre.
Diseño propuesto CAM-198.2: distinguir ausencia de clave, array vacío válido, datos válidos, inválidos y lectura inaccesible; no escribir en montaje ni sustituir contenido inválido; mostrar estado y bloquear las dos operaciones explícitas de escritura mientras exista bloqueo; ofrecer descarga local del original y recuperación voluntaria validada, sin enviar datos al repositorio. Conservar claves/servicio y formato; copia previa con comprobación de cuota, detectar cambios concurrentes antes de guardar, controlar errores y reversión de mediciones/log. Validar cabeceras, números finitos, año, mes entero y unicidad de periodo sin introducir nuevas reglas contractuales ni eliminar filas automáticamente. No mostrar datos de ejemplo como mediciones reales durante bloqueo. Pruebas propuestas: 11 casos reproducidos más recuperación válida/inválida, fallo de copia, fallo de escritura de log, concurrencia, aislamiento PRO/BETA y servicio, recarga y exportación. Compilar fuente BETA y verificar dist antes de publicación; QA visual pendiente. Otras claves no incluidas en esta corrección.
Siguiente: CAM-198.2 implementar protección de mediciones en rama aislada BETA, añadir pruebas reproducibles con datos ficticios, sin modificar PRO, workflows ni datos reales. T-TFG-01 y T-QA-01 siguen prioritarias.

## CAM-198.2 — Protección candidata CMIS
CAM-198.2 (15/12/2026): implementación candidata en [rama aislada](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/tree/cam-198-cmis-measurement-protection) y [commit](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/c055f13e8ac066c7dfe999107a5b7fcc965e7634). Fuente BETA candidata 1.1-dev.14; publicada sigue 1.1-dev.13. Cuatro archivos: App.tsx, measurement-protection.mjs, declaración d.mts y pruebas unitarias. Distingue ausencia, vacío válido, datos inválidos y lectura inaccesible; elimina persistencia automática de mediciones al montar, preserva claves y formato, valida periodo entero y unicidad, unifica edición/importación en función de persistencia con comprobación optimista de cambios, validación de histórico y reversión de mejor esfuerzo. Aviso y bloqueo de escrituras si datos inválidos, lectura inaccesible o recuperación no confirmada. No sustituye inválidos por ejemplos. Los 17 casos de prueba unitarios están escritos, no ejecutados en esta actuación. Inspección y comparación de archivos realizadas; no compilación, ejecución React, navegador, ni publicación. La comprobación de concurrencia no es garantía de atomicidad entre pestañas; las otras claves quedan fuera de alcance. main y datos reales intactos.
Siguiente CAM-198.3: descarga local de original, copia previa y recuperación explícita validada con protección de cuota y servicio; revisar bloqueo de exportaciones/informes durante estado inválido y fallo de reversión. CAM-198.4: ejecutar pruebas, revisar integración y compilar. No publicar hasta validar dist y autorización correspondiente. T-QA-01 y T-TFG-01 prioritarias.
