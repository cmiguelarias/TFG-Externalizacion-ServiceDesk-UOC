# Hoja de ruta · evolución posterior al TFG

14/12/2026. No constituye un cronograma contractual ni modifica el Anexo 01.

| Prioridad | CAM | Actuación | Condición de entrada | Criterio de salida |
| --- | --- | --- | --- | --- |
| 1 | CAM-61 | Mantener registro y documentación de evolución | Revisión del borrador | Aprobación y trazabilidad con anexos |
| 2 | CAM-63 | Separar almacenamiento beta/producción | Autorización; copia de cartera | Prueba de aislamiento y reversión; producción intacta |
| 3 | CAM-64 | Estabilizar 6.0 y pruebas completas | Entorno aislado y datos ficticios | Acta de validación y aprobación de candidato |
| 4 | CAM-62 | Piloto SharePoint/Entra ID 6.1 | Autorización organizativa; sitio privado | Persistencia desde dos equipos, permisos, versiones y concurrencia comprobados |
| 5 | CAM-59 | Adaptación nativa CMIS | Acceso a fuente y autorización Figma | Intercambio probado sin sobrescritura |

Pendientes adicionales: catálogos genéricos de competencias/ANS y evaluación de seguridad. Las fechas se fijarán al aprobar el alcance. No iniciar automáticamente nuevos desarrollos.

## ETP
CAM-68: código 2.1 BETA en main; verificar Pages y navegador. Siguientes incrementos: biblioteca avanzada, mapa del ecosistema y versiones; únicamente con autorización y en preproducción. Anexo 14 en borrador.

CAM-69: biblioteca avanzada implementada en ETP-BETA; validar búsqueda, filtros, fichas, portapapeles, favoritos, exportación, descarga y comprobación HTTP en navegador. Siguiente propuesta: dev.4, mapa del ecosistema.

CAM-70: mapa del ecosistema incorporado en ETP-BETA; validar selección, navegación, referencias, teclado y adaptación móvil. Siguiente propuesta: dev.5, versiones y evolución documental.

CAM-71: centro de evolución implementado en beta. Próximo paso: pruebas integrales de los cinco incrementos, incluyendo lectura CSV, respaldo, filtros, revisión local, enlaces, accesibilidad y móvil; candidato RC1 solo tras validación y autorización.

CAM-72: RC1 desplegada en beta para validación; completar P08–P16 del plan de pruebas ETP antes de autorizar producción 3.0 BETA.

CAM-73: código ETP 3.0 BETA publicado en main por autorización del usuario; conservar RC1. Completar evidencias P08–P16 y revisión documental definitiva sin alterar la entrega original.

## GTC
CAM-74: entorno independiente; próximos incrementos propuestos de diseño, equipos configurables, reglas, planificación mensual, múltiples servicios e informes. Anexo 16 propuesto. Contrastar fuentes contractuales antes de modificar reglas.

CAM-75: calendario mensual implementado en GTC-BETA. Validar navegación, filtros, totales y conservación de semanas. Siguiente propuesta: equipos, perfiles y jornadas configurables, previo contraste de fuentes.

CAM-76: gestión de refuerzos implementada en beta; validar altas, retirada, persistencia, importación de copias anteriores y exportación. Configuración de perfiles arbitrarios y plantilla base alternativa pendientes. Siguiente propuesta: reglas parametrizables, previo contraste documental.

CAM-77: parametrización de validación y guardias en GTC-BETA; pendientes pruebas funcionales y plantillas ordinarias personalizadas. Siguiente propuesta CAM-78: ausencias, sustituciones y ampliación mensual.

CAM-78: ausencias por periodos y candidatos a sustitución implementados en beta. Validar solapamientos, retirada, regeneración, festivos, guardias, JSON y calendario mensual. Siguiente propuesta CAM-79: múltiples servicios e intercambio SCSP.

CAM-79: cartera e informes implementados; adaptador SCSP limitado al modelo de referencia. Pendiente comprobar migración, aislamiento, recuperación, exportación e importación efectiva en SCSP; siguiente RC1 de estabilización.

CAM-80: RC1 en preproducción; plan de pruebas y acta parcial. Pendientes P08-P16 y autorización de promoción. Conservar producción y datos originales.

CAM-81: código GTC 3.0 BETA promovido a main con archivo histórico y claves separadas; pendientes verificación Pages, pruebas funcionales, integración SCSP ampliada y SharePoint.

## EVA
CAM-82: entorno independiente con persistencia local; próximos incrementos propuestos de diseño, cartera y ofertas, criterios configurables, evidencias, comparativa e informes. Anexo 15 borrador. Contrastar PCAP, PPT y oferta antes de alterar reglas de referencia.

CAM-83: panel ejecutivo y navegación implementados en EVA-BETA; validar visualización, casos de empate, ofertas no puntuables y persistencia. Siguiente propuesta CAM-84: cartera y ofertas configurables.

## Replanificación vigente — 14/12/2026
SCSP 7.0 RC1 en validación; promover solo tras autorización y revisión de pruebas. Después GTC 4.0, EVA 4.0, ETP 4.0, CMIS en Figma al final. ETP-LAB, SharePoint conectado y Entra ID aplazados. Consolidación de anexos y memoria antes de cierre.

## CAM-109 — Promoción SCSP 7.0 BETA (14/12/2026)
Código de producción: https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/6b10ffc70f5b6da2cbd168c9889aa5211e0ef5b6. Archivo histórico exacto SCSP 6.0: https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/673910cd5fcce580e0cb65cc794128947d6fdf9e. Se conservan las claves anteriores de producción; no se copian datos de beta. El archivo histórico comparte las claves de producción y solo debe consultarse, no editarse. Beta conserva su código RC1 y sus claves independientes. Los nuevos adaptadores identificados exigen environment=production; los emisores ampliados EVA/GTC en producción quedan pendientes de promoción; CMIS nativo sigue pendiente. Los importadores nativos anteriores se conservan. Sintaxis JS de producción compilada correctamente; pruebas funcionales P01–P15 no acreditadas, despliegue Pages #198 en curso en la última consulta. Publicación de código autorizada mediante continuación del usuario; no equivale a aceptación formal. Se recomienda exportar copia integral antes de editar. La recuperación de datos depende de las claves y navegador originales; no se ha verificado con datos reales.
Siguiente: GTC 4.0 en preproducción, después EVA, ETP y CMIS Figma. ETP-LAB aplazado.

## CAM-110 — SCSP 7.1-dev.1 (14/12/2026)
Rediseño de navegación: veinte vistas conservadas, agrupadas en siete secciones laterales desplegables, modo contraído de 54 px, selección activa, apertura automática del grupo al navegar, adaptación a pantallas estrechas e impresión sin menú. Sin cambios en claves ni modelo de datos. Sintaxis JavaScript compilada, 205 IDs HTML estáticos sin duplicados y cobertura de las veinte vistas comprobada. Pruebas visuales y de navegación pendientes. Producción 7.0 BETA intacta. GTC 4.0 aplazado por decisión del usuario hasta revisar SCSP. [Commit beta](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/0b0479fcd03d65d2d245e3666791a500f83a5365). Siguientes incrementos: CAM-111 cabecera y acciones; CAM-112 preferencias; CAM-113 favoritos; CAM-114 revisión de módulos; CAM-115 RC1; CAM-116 promoción bajo autorización.

## CAM-111 — SCSP 7.1-dev.2 (14/12/2026)
Cabecera y aviso compactos, selector de proyecto con menor espacio, título contextual, acciones CTL agrupadas en Crear y Exportar y copias parciales e integrales accesibles desde Administración. Se conservan las ocho acciones originales identificadas por ID, veinte vistas y claves de almacenamiento. Sintaxis JavaScript compilada, 212 IDs estáticos sin duplicidades. Pruebas visuales, funcionamiento de acciones y despliegue pendientes. Producción sin cambios. [Commit beta](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/4c532fbe77068be58669ed7a35e18250cf15a5c3). Siguiente CAM-112: preferencias locales de navegación y densidad.

## CAM-112 — SCSP 7.1-dev.3 (14/12/2026)
Preferencias en Administración: recordar menú, grupos y último módulo, modo de inicio y densidad normal, compacta o amplia, restablecimiento. Clave independiente scsp-beta-v7:ui-preferences; no incluida en copias de proyectos ni sincronizada. Sintaxis compilada, 213 IDs estáticos sin duplicidades, 21 vistas, dos casos aislados de normalización ejecutados correctamente (valores inválidos y válidos). Navegación, persistencia real, presentación y despliegue pendientes. Producción sin cambios. [Commit beta](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/6004e3623cf5f4b7f4f7997bbf9593a51dcc7113). Siguiente CAM-113: favoritos y accesos rápidos.

## CAM-113 — SCSP 7.1-dev.4 (14/12/2026)
Favoritos locales y accesos rápidos: hasta ocho vistas, selección desde el módulo activo o preferencias, orden editable, visibilidad y expansión configurables, restablecimiento independiente. Clave scsp-beta-v7:favorites-v1, sin cambios en datos de proyecto ni producción. Se conservan las 21 vistas canónicas; no se duplican botones data-view. Sintaxis JavaScript compilada y 216 IDs estáticos sin duplicados. Pruebas funcionales y despliegue pendientes. [Commit beta](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/8b8274047843464e09d20e6a8a8fa17f5a74248b). Siguiente CAM-114: revisión visual y funcional de módulos.

## CAM-114 — SCSP 7.1-dev.5 (14/12/2026)
Homogeneización transversal de tarjetas, filtros, tablas y formularios; ajuste de anchura al área útil; filas alternas y foco visible; modo temporal de trabajo ampliado; anchura adaptable del Gantt y recálculo visual al redimensionar; indicadores CTL globales restringidos al panel ejecutivo. No se modifican los datos de proyecto ni las claves de preferencias. Sintaxis JavaScript compilada, 219 IDs estáticos sin duplicados y 21 vistas conservadas. Usuario confirma funcionamiento de CAM-113; CAM-114 pendiente de comprobación visual, funcional y despliegue. Producción sin cambios. [Commit beta](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/61c57c5b2bb66f9a51972a34d22a790e749e9356). Siguiente CAM-115: estabilización y pruebas RC1.

## CAM-196 — Gestión permanente del conocimiento (15/12/2026)

Implantación aprobada por el propietario; conservar estructura, historia y entornos. La rama de trabajo `cam-196-knowledge-protocol` se prepara desde main; documentación operativa en esta rama existente, sin fusionar íntegramente código histórico a main. Publicación de instrucciones en main requiere autorización expresa por el riesgo de Pages.

| Actuación | Estado | Alcance |
| --- | --- | --- |
| CAM-196.0 | Realizada | Auditoría inicial y propuesta |
| CAM-196.1 | Preparada y guardada | AGENTS, CLAUDE, README, referencias y HANDOFF inicial; main pendiente de autorización |
| CAM-196.2 | Realizada | [STATUS](STATUS.md), [HANDOFF](HANDOFF.md), CAM-192.9 y 195 reconciliados; despliegues y pendientes contrastados |
| CAM-196.3 | Realizada | [DECISIONS](DECISIONS.md) y cola operativa consolidada |
| CAM-196.4 | Realizada | [ARCHITECTURE](ARCHITECTURE.md), [DATA_MODEL](DATA_MODEL.md) e integraciones contextualizadas |
| CAM-196.5 | Realizada | [DEPLOYMENT](DEPLOYMENT.md), [SECURITY](SECURITY.md); procedimientos y límites administrativos documentados |
| CAM-196.6 | Realizada documentalmente | Memorias específicas de ETP, SCSP, EVA, CMIS y GTC, una por aplicación para sus tres entornos; diseño, pruebas y comunes |
| CAM-196.7 | Realizada documentalmente | Trazabilidad académica y referencias |
| CAM-196.8 | Realizada en rama de trabajo | Automatización documental de solo lectura, informativa al principio |
| CAM-196.9 | Realizada documentalmente | [Acta de reconstrucción](Pruebas-y-validaciones/Acta-continuidad-CAM-196.9.md); prueba externa pendiente |
| CAM-196.9.1 | Realizada en main | Incorporación selectiva de AGENTS, CLAUDE y ampliación README a main; sin workflow/script ni aplicaciones |
| CAM-196.9.2 | Siguiente | Cierre de implantación y registro de pendientes |

Cada memoria específica reutilizará sus manuales y fuentes; dividir archivos solo si aporta valor. Registrar pruebas, incidencias, versiones, decisiones y siguientes pasos. No inventar estados ni promover a PRO sin autorización. No aplicar cambios de código derivados de la auditoría sin acuerdo específico. Ver [HANDOFF](HANDOFF.md).

### Cola operativa consolidada — CAM-196.3 (15/12/2026)

Esta sección es el índice de tareas (equivalente TODO); consultar [STATUS](STATUS.md) para el detalle de incidencias y [DECISIONS](DECISIONS.md) para criterios. Las prioridades son orientativas de planificación; no representan autorización de ejecución de correcciones ni fechas comprometidas. La secuencia de CAM-196 continúa según tabla anterior.

| Tarea | Estado | Dependencia / referencia |
| --- | --- | --- |
| T-196-A | Completada documentalmente | CAM-196.4: arquitectura, datos e integraciones contrastados estáticamente |
| T-196-B | Completada documentalmente | CAM-196.5: procedimientos y riesgos documentados; AUD-09–11 permanecen abiertos |
| T-196-C | Completada documentalmente | CAM-196.6: fichas ETP, SCSP, EVA, CMIS, GTC y comunes; una por aplicación, tres entornos; AUD-01/14 |
| T-196-D | Borradores preparados | CAM-196.7: manual CMIS, referencias académicas, adendas y contraste de memoria; AUD-02,12,13 |
| T-196-E | Completada en rama de trabajo | CAM-196.8: comprobaciones documentales de lectura; no generalizar workflows de escritura |
| T-196-F | Cerrada documentalmente para ChatGPT–Claude | CAM-196.9.1–4; Codex/Gemini pendientes no bloqueantes |
| T-ETP-01 | Cierre técnico de instantáneas CAM-197.5 | AUD-04 resuelta para este incremento; catálogo/referencias y mantenimiento futuro sujetos a autorización; QA detallada pendiente |
| T-ETP-02 | Pendiente de análisis | Segregación de favoritos y revisión documental; AUD-16; preservar compatibilidad |
| T-ETP-03 | Pendiente de autorización | Revisar title HTML PRO; AUD-18; no cambiar código en implantación documental |
| T-SCSP-01 | Pendiente de autorización | Metadatos de título PRO; AUD-19 |
| T-SCSP-02 | Pendiente de análisis | Validadores EVA/GTC y enlace CMIS PRO; AUD-20; contrastar emisores y receptores |
| T-SCSP-03 | Pendiente de análisis/pruebas | Cobertura de copia y recuperación del histórico CMIS BETA adicional; AUD-21 |
| T-EVA-01 | Pendiente de autorización | Metadatos de título PRO; AUD-22 |
| T-CMIS-01 | Pendiente de análisis | Función exportadora PRO residual no renderizada; AUD-15; mantener restricción y revisar receptores |
| T-CMIS-02 | Pendiente de autorización/pruebas | Correspondencia fuente/compilado CAM-195 y regresión; AUD-17 |
| T-CMIS-03 | Artefacto verificado CAM-198.4.3 | AUD-23; candidato local con CSS común restaurado; transferencia, publicación y QA pendientes |
| T-GTC-01 | Pendiente de autorización | Metadatos de título PRO; AUD-24 |
| T-COM-01 | Pendiente de análisis/pruebas | Paridad CSS CMIS y consumidores; AUD-25 |
| T-COM-02 | Pendiente de análisis/pruebas | Recuperación LAB, corrupción, cuota y límite de fusión; AUD-26 |
| T-REG-01 | Pendiente | Reconciliar saltos CAM con evidencia; inventario de ramas y PR #16–21; AUD-06–08; no borrar ni cerrar automáticamente |
| T-QA-01 | Pendiente | Aceptación manual global: navegación, persistencia, recuperación, importación/exportación, móvil y accesibilidad; informe CAM-192.9 |
| T-LAB-01 | Propuesta no implantada | CAM-97,165–169: SharePoint, Entra y Graph; requiere permisos, autorización y pruebas, sin secretos |
| T-TFG-01 | Pendiente | Revisar memoria, anexos 10/12 y manuales propuestos 13–16/CMIS, figuras/tablas, visor/descarga y ScreenTips; no sustituir entregables sin autorización |

**Completadas en esta fase:** auditoría, protocolo en rama de trabajo, estado global, continuidad inicial, reconciliación CAM-192.9/195 y registro de decisiones. Las hojas de ruta y tareas históricas se conservan; su estado histórico no equivale a prioridad actual. No iniciar mejoras funcionales hasta indicación del propietario.


### Desglose de CAM-196.6 — memorias específicas (orden operativo)

| Componente | Estado | Fuente a reutilizar |
| --- | --- | --- |
| ETP | Realizada · CAM-196.6.1 | [Memoria específica](Aplicaciones/ETP/README.md), manual y plan existentes |
| SCSP | Realizada · CAM-196.6.2 | [Memoria específica](Aplicaciones/SCSP/README.md), manual y planes existentes |
| EVA | Realizada · CAM-196.6.3 | [Memoria específica](Aplicaciones/EVA/README.md), Anexo 15 y casos pendientes |
| CMIS | Realizada · CAM-196.6.4 | [Memoria específica](Aplicaciones/CMIS/README.md), fuentes y pruebas propuestas; [manual provisional](Anexos-revisados/Anexo-17-Diseno-funcional-manual-y-evolucion-CMIS.md) creado |
| GTC | Realizada · CAM-196.6.5 | [Memoria específica](Aplicaciones/GTC/README.md), Anexo 16 y acta |
| UI-Common / LAB-Common | Realizada · CAM-196.6.6 | [Memoria de infraestructura común](Infraestructura-comun/README.md), README y pruebas existentes |

Cada ficha se creará de forma incremental, con referencias a fuentes únicas y sin duplicar maestro CAM ni documentación global. No se asignan todavía nuevos identificadores CAM a subactuaciones sin comprobar disponibilidad.

### Continuidad académica CAM-196.7
Borradores y [matriz AC-01–12](Revision-memoria-CAM-192.8.md) preparados; T-TFG-01 sigue pendiente de incorporación real a la PEC4, numeración final y aprobación. No sustituir originales. Siguiente CAM-196.8.

### Evidencia CAM-196.8
[Validación informativa](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49483931757) correcta tras corrección de sintaxis; avisos ETP pendientes. No se integra workflow en main ni se cambia protección. Siguiente CAM-196.9: validación de continuidad independiente; autorización de entrada en main y cierre posteriores.

### Evidencia CAM-196.9
[Acta](Pruebas-y-validaciones/Acta-continuidad-CAM-196.9.md) y entrada vigente del índice. No se ha probado otro cliente IA ni publicado el protocolo en main. Siguiente CAM-196.9.1 previa autorización expresa, después CAM-196.9.2.

### Evidencia CAM-196.9.1
[Commit main](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/6b121a739f906fd60a82c767edb015055023709f) autorizado y verificado; [Pages](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49485044794): Correcto, commit 6b121a73; ejecución completa exitosa. Solo tres archivos; sin cambios funcionales ni administrativos. Siguiente CAM-196.9.2.

### Cierre CAM-196.9.2
15/12/2026 — CAM-196.9.2: cierre documental de implantación. Comparación directa 5383cf54..main: un commit, AGENTS.md +78 líneas, CLAUDE.md +7 y README.md +7, cero eliminaciones. Actions 49485044794: jobs build, report-build-status y deploy completados con éxito, comprobados por identificador; la consulta por SHA/evento push no devolvió ejecuciones. No nueva CI ni aceptación funcional. Prueba externa con Claude u otro cliente pendiente. Sin modificaciones de main, aplicaciones, versiones, datos, workflows o permisos.
Siguiente: prueba externa de continuidad con otro cliente IA en modo lectura; después priorizar T-TFG-01 (PEC4) y T-QA-01, y solicitar autorización específica para correcciones o actualización de respaldo ETP.

### Evidencia CAM-196.9.3–4
CAM-196.9.3 (15/12/2026): [commit Claude cbb6386](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/cbb638620fe22a0507c6c059c34efa17e4ed79c9) registra la reconstrucción documental con Claude en modo lectura y posterior registro autorizado; tres archivos documentales modificados, sin cambios funcionales. Según su registro, 15 versiones coincidentes y 52 ramas; clon superficial, sin comprobación de Actions, PR #16–21 ni protección de ramas. No se acredita carga automática ni aceptación funcional.
CAM-196.9.4 (15/12/2026): ChatGPT recuperó la actuación de Claude desde AGENTS, HANDOFF, STATUS y maestro, sin necesitar el texto de su conversación. Comparación d18c19f..cbb6386: un commit, exactamente HANDOFF, STATUS y CSV. main permanece en 6b121a73. Maestro previo: 164 registros, 16 campos e IDs únicos. Se reconcilian índice, estado, historial, hoja de ruta y acta, preservando la fila de Claude y el histórico. No se ejecutan pruebas funcionales ni nuevas CI. Validación cruzada documental satisfactoria, no prueba ciega de ChatGPT.
Siguiente actuación propuesta: T-ETP-01, analizar y preparar la actualización del respaldo ETP (143 frente a 165 registros al cierre; diferencia 22); no publicar ni modificar main sin autorización específica. T-TFG-01 (PEC4) y T-QA-01 siguen prioritarias; correcciones técnicas según riesgo y autorización. Codex y Gemini quedan pendientes, no bloqueantes, para cuando se utilicen.

### T-ETP-01 — preparación CAM-197.1
CAM-197.1 (15/12/2026): T-ETP-01 preparado en rama cam-197-etp-snapshot, [commit candidato](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/09208ff6e03b617de8b3b3f92af2f39af3f75740). Fuente fijada al [maestro de 165 registros](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/16ed0dc1b3532c6fb6bec5b2cec117ad36eb01c8/Evolucion-del-proyecto/Registro-maestro-de-cambios.csv). Ambos HTML publicados contienen 143 filas idénticas a las correspondientes del maestro; 22 ausentes, ninguna eliminada o alterada. LAB no tiene registro equivalente. Candidato BETA: solo constante EVO_SNAPSHOT y mensaje inicial (165 registros, corte CAM-196.9.4); decodificación JSON idéntica al maestro y resto del HTML idéntico. Sin cambio de versión, almacenamiento, consulta remota o catálogo. Sin publicación ni pruebas de navegador/CI. Maestro ahora 166; candidato 165 (diferencia 1 por trazabilidad de esta actuación); publicados 143 (diferencia 23).
Siguiente: validar candidato aislado y solicitar autorización específica para incorporar exclusivamente ETP-BETA/index.html a main (puede activar Pages). Mantener PRO y LAB intactos; no fusionar documentación histórica. Actualizar respaldo PRO solo con autorización posterior. PEC4 y QA siguen prioritarias.

### T-ETP-01 — CAM-197.2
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

## CAM-197.5 — Cierre de instantáneas ETP
CAM-197.5 (15/12/2026): cierre técnico/documental de la actualización de instantáneas T-ETP-01 / AUD-04. [Pages PRO 49574743099](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49574743099) completed/success; build, report-build-status y deploy correctos; main permanece en 2af418e31f75ec5671857cbf4941bdff5ea8889f. PRO 168, BETA 165, maestro 171 al cierre (diferencias 3 y 6); el maestro remoto sigue siendo fuente principal. Aceptación general BETA comunicada por el propietario en CAM-197.4; P11–P13, desconexión y aceptación detallada pendientes en T-QA-01. No se regeneran instantáneas por cada CAM; futuras actualizaciones y revisión de catálogo/referencias quedan como mantenimiento separado sujeto a autorización. Sin cambios en aplicaciones, datos ni main.
Siguiente actuación propuesta: CAM-198, análisis T-CMIS-03 / AUD-23 de persistencia y recuperación de mediciones inválidas, inicialmente BETA y datos ficticios. Contrastar fuentes, reproducir riesgo y definir pruebas antes de implementar; no afirmar pérdida real ni promover PRO sin autorización. Mantener T-TFG-01 (PEC4) y T-QA-01 prioritarias.

## CAM-198.1 — Análisis de protección CMIS
CAM-198.1 (15/12/2026): análisis T-CMIS-03 / AUD-23 sobre [App.tsx BETA](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/2af418e31f75ec5671857cbf4941bdff5ea8889f/CMIS-BETA-src/src/App.tsx), blob 8f6b8252887e17439e056f4d842a12c8b8965e35. Reproducción JS de loadLocalMeasurements contrastada textualmente tras retirar anotaciones TS; almacenamiento ficticio y cabecera reducida year/month/test. Simulado efecto de escritura de montaje. 11 casos: ausencia inicializa; válido conserva; JSON roto, objeto incorrecto, array vacío del servicio principal y fallo transitorio de lectura sustituyen por ejemplos; JSON roto de servicio secundario sustituye por []; vacío secundario conserva; mes decimal y duplicados aceptados; error de cuota lanza excepción sin cambiar valor. Riesgo reproducido en aislamiento, no pérdida real ni ejecución de React/navegador. Vías de escritura: efecto data, saveMeasurement151, applyImport154; lectura previa a try en guardado mensual y reversión de mejor esfuerzo. No se modifica código ni main; maestro 172 al cierre.
Diseño propuesto CAM-198.2: distinguir ausencia de clave, array vacío válido, datos válidos, inválidos y lectura inaccesible; no escribir en montaje ni sustituir contenido inválido; mostrar estado y bloquear las dos operaciones explícitas de escritura mientras exista bloqueo; ofrecer descarga local del original y recuperación voluntaria validada, sin enviar datos al repositorio. Conservar claves/servicio y formato; copia previa con comprobación de cuota, detectar cambios concurrentes antes de guardar, controlar errores y reversión de mediciones/log. Validar cabeceras, números finitos, año, mes entero y unicidad de periodo sin introducir nuevas reglas contractuales ni eliminar filas automáticamente. No mostrar datos de ejemplo como mediciones reales durante bloqueo. Pruebas propuestas: 11 casos reproducidos más recuperación válida/inválida, fallo de copia, fallo de escritura de log, concurrencia, aislamiento PRO/BETA y servicio, recarga y exportación. Compilar fuente BETA y verificar dist antes de publicación; QA visual pendiente. Otras claves no incluidas en esta corrección.
Siguiente: CAM-198.2 implementar protección de mediciones en rama aislada BETA, añadir pruebas reproducibles con datos ficticios, sin modificar PRO, workflows ni datos reales. T-TFG-01 y T-QA-01 siguen prioritarias.

## CAM-198.2 — Protección candidata CMIS
CAM-198.2 (15/12/2026): implementación candidata en [rama aislada](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/tree/cam-198-cmis-measurement-protection) y [commit](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/c055f13e8ac066c7dfe999107a5b7fcc965e7634). Fuente BETA candidata 1.1-dev.14; publicada sigue 1.1-dev.13. Cuatro archivos: App.tsx, measurement-protection.mjs, declaración d.mts y pruebas unitarias. Distingue ausencia, vacío válido, datos inválidos y lectura inaccesible; elimina persistencia automática de mediciones al montar, preserva claves y formato, valida periodo entero y unicidad, unifica edición/importación en función de persistencia con comprobación optimista de cambios, validación de histórico y reversión de mejor esfuerzo. Aviso y bloqueo de escrituras si datos inválidos, lectura inaccesible o recuperación no confirmada. No sustituye inválidos por ejemplos. Los 17 casos de prueba unitarios están escritos, no ejecutados en esta actuación. Inspección y comparación de archivos realizadas; no compilación, ejecución React, navegador, ni publicación. La comprobación de concurrencia no es garantía de atomicidad entre pestañas; las otras claves quedan fuera de alcance. main y datos reales intactos.
Siguiente CAM-198.3: descarga local de original, copia previa y recuperación explícita validada con protección de cuota y servicio; revisar bloqueo de exportaciones/informes durante estado inválido y fallo de reversión. CAM-198.4: ejecutar pruebas, revisar integración y compilar. No publicar hasta validar dist y autorización correspondiente. T-QA-01 y T-TFG-01 prioritarias.

## CAM-198.3 — Copias y recuperación CMIS
CAM-198.3 (15/12/2026): candidato 1.1-dev.14 ampliado en [rama aislada](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/tree/cam-198-cmis-measurement-protection), [commit](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/62859f096af76dcc4de95319546cd8da57694759). Cuatro archivos fuente/pruebas modificados. Descarga local de original y copia anterior, formato JSON CMIS-measurements-backup v1 con claves de entorno/servicio y contenido bruto de mediciones e histórico; una copia preventiva por servicio antes de guardar/restaurar, verificación de lectura y bloqueo si falla; selección de archivo hasta 5 MB, validación de estructura/periodos/histórico y claves, previsualización de recuentos, confirmación explícita, comprobación optimista de concurrencia, reversión de mejor esfuerzo. Panel de recuperación visible y suspensión de vistas de medición, informes, exportaciones e intercambio mientras existe bloqueo; sin cambios de otras claves. 25 casos unitarios escritos (17 previos + 8 nuevos), pendientes de ejecución. Inspección y comparación de cuatro rutas realizadas; sin compilación, navegador ni despliegue. Copia local única no equivale a backup integral; puede sobrescribirse en la siguiente operación, no es almacenamiento remoto ni garantiza atomicidad. No se han leído datos reales. main y versiones publicadas intactos.
Siguiente CAM-198.4: ejecutar pruebas unitarias, revisar fallos de cuota y reversión, concurrencia, compatibilidad del esquema real, tipos e integración React; compilar BETA y validar dist antes de publicación. Revisar límite 5 MB respecto a copias generadas, recuperación con histórico inválido y alcance de suspensión. No promover sin evidencia y autorización. PEC4 y QA siguen prioritarias.

## CAM-198.4 — Pruebas parciales CMIS
CAM-198.4 (15/12/2026): ejecución aislada de 25 casos JS con las seis funciones textualmente idénticas a los exports del módulo candidato 62859f0, almacenamiento ficticio y aserciones reproducidas; 24 correctos y 1 fallo en simulación de reversión que contaba también escritura de copia preventiva. Caso corregido y repetido individualmente con éxito, comprobando copia original. [Commit de corrección de prueba](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/4ddc1ac5c45d93845fc0debe4cf522c850242f03). No se ejecutó node --test directamente sobre checkout ni suite completa posterior a corrección; no es prueba de React. Intento git ls-remote en entorno local: error 128, DNS github.com; Node 22.16.0 disponible, pnpm no instalado. Compilación Vite, verificación dist y pruebas de integración pendientes. No se modifica lógica de aplicación ni main. Revisar además límite de 5 MB frente a copia generada, persistencia de bloqueo tras recarga, verificación de ambas escrituras y concurrencia no atómica antes de publicar. Maestro 175 al cierre.
Siguiente CAM-198.4.1: resolver ejecución nativa de suite y build con entorno conectado (Node 22.12+ y pnpm 10.34.3), revisar casos límite citados y guardar evidencia. CAM-198.5 publicación BETA bloqueada hasta compilación y revisión satisfactorias; PRO intacta. PEC4 y QA prioritarias.

## CAM-198.4.1 — CI y compilación CMIS
CAM-198.4.1 (15/12/2026): autorización expresa del propietario para crear y ejecutar workflow independiente en rama de desarrollo, sin modificar main, workflows existentes ni publicar. [Commit](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/52dba595eab87305271b81e32f475966ce2ccf46) añade exclusivamente .github/workflows/cmis-beta-validation.yml (91 líneas); permisos contents: read, checkout sin persistir credenciales, push filtrado y job restringido a cam-198-cmis-measurement-protection, sin escritura de ramas ni Pages. [Actions 49578727741](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49578727741) completed/success; job 152663906234; Node 22.23.5, 25/25 pruebas nativas, dependencias congeladas pnpm 10.34.3, 57 indicadores y 24 periodos compatibles, regresión CAM-158 correcta, Vite y verificación de salida correctas. Artefacto 16897713902, 145125 bytes, SHA256 5448007ed47acc1527bef7643011dade80c75309fa5a609e3fb6dfca9c500f0d, caducidad 29/12/2026 15:39:28 UTC. No se ha descargado ni incorporado a CMIS-BETA publicado. Aviso no bloqueante: actions v4 originalmente Node 20 ejecutadas bajo Node 24; revisar actualización futura previa autorización. main intacta. No es validación visual ni garantía de atomicidad. Maestro 176 al cierre.
Siguiente CAM-198.4.2: revisar y resolver casos límite de recuperación (bloqueo tras recarga, verificación de ambas escrituras, tamaño de copia y conservación de copia válida), ampliar pruebas si procede y repetir CI; verificar artefacto y preparar candidato de publicación exclusivamente BETA, conservar CSS comunes, logo y rutas. CAM-198.5 solo tras revisión satisfactoria y autorización correspondiente; PRO intacta. PEC4 y QA prioritarias.

## CAM-198.4.2 — Refuerzo de recuperación CMIS
CAM-198.4.2 (15/12/2026): [commit candidato](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/def93c58fd49b9f25a2d1f0c9d702066583119f1) modifica exclusivamente cuatro rutas CMIS-BETA-src. Marcador persistente :pending-v1 previo a escrituras y verificación de ambos bloques; recuperación explícita elimina marcador si éxito, conserva bloqueo ante interrupción; validación del histórico al inicio; copia válida anterior preservada con original corrupto en :quarantine-v1, sin sobrescribir cuarentena distinta. Límite compartido 12 MiB para copia preventiva e importación; descarga del original sigue disponible. [Actions 49579453512](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49579453512) completed/success, job 152666695211: 34/34 pruebas nativas, 9 adicionales; regresión CAM-158, catálogo, compilación Vite y comprobación estática correctas. Artefacto 16899920093, 145535 bytes, sha256:38388c0f3a0713d4f51c9a35e7a05ccb7edc4b0526c0cfaab98e7aa30568b783, caducidad 2026-12-29T15:42:58Z. No descargado ni incorporado a salida publicada. Cuarentena ocupada por un original distinto bloquea recuperación hasta gestión explícita (no se implementa borrado); cuota local puede impedir guardar, concurrencia optimista no atómica; no prueba de navegador. Sin cambios de workflows, main, otras aplicaciones ni datos reales. Maestro 177 al cierre.
Siguiente CAM-198.4.3: obtener y verificar ZIP de artefacto 16899920093, comprobar correspondencia de fuentes/salida y preparar candidato de publicación exclusivamente BETA, sin incluir workflow en main. Si no se puede extraer el artefacto mediante conector, registrar bloqueo y utilizar transferencia verificable; no reconstruir bundles manualmente. CAM-198.5 publicación solo con autorización correspondiente. QA visual y funcional y revisión de gestión de cuarentena pendientes. PEC4 prioritaria.

## CAM-198.4.3 — Verificación y candidato local CMIS
CAM-198.4.3 (15/12/2026): artefacto 16899920093 de Actions 49579453512 descargado al entorno local, 145535 bytes, SHA256 38388c0f3a0713d4f51c9a35e7a05ccb7edc4b0526c0cfaab98e7aa30568b783 coincide con GitHub; CRC ZIP correcto, cinco archivos. JS contiene versión 1.1-dev.14 y claves previstas. Logo y favicon idénticos a main. Hallazgo: dist/index.html omite las siete referencias UI-Common presentes en fuente y HTML publicado; comprobación CI anterior era vacua si no aparecían enlaces. Se prepara localmente candidato ZIP con las siete referencias restauradas, sin editar bundles ni iconos; SHA256 1075345f46717542477c5fd10a5aa824ea2448e25de9d620276a27e6b4ddf4d7. Blobs Git esperados: assets/index-Clu9ynVS.js 8f0db1ff327ee5cdde62a9f852fb03a1d7b14a27; assets/index-DRzwaSaW.css 84da78ffe6d0adf7e5f53ab6240c68b9bfe6a410; index.html 81a2e3982dbf52b032f08df1cb83bc9ea1d3cab0; cmis-logo.svg 40a3a7ac23fd9b1e3080e45aab34ffafdda682b1; favicon.png 17f27cecf94254123fac028d1e7e76e01cdedbf6. Candidato local no subido: git ls-remote falla DNS; conector no admite transferencia directa de archivo de contenedor a blobs. No se crea rama incompleta ni se afirma candidato GitHub listo. main y rama técnica intactas. Maestro 178 al cierre.
Siguiente CAM-198.4.4: resolver transferencia verificable con entorno Git conectado o workflow independiente de preparación de rama con permiso de escritura, únicamente previa autorización específica; recuperar artefacto exacto, restaurar siete enlaces, verificar hashes, incorporar cuatro fuentes/pruebas del commit def93c58 y salida BETA exclusivamente en rama candidata basada en main, conservar activos anteriores y excluir workflows. Reforzar comprobación CI de las siete referencias con autorización si se modifica workflow. No publicar hasta revisión y autorización. PEC4 prioritaria.
