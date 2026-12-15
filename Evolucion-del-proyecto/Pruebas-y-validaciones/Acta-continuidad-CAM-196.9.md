# Acta de validación documental de continuidad — CAM-196.9

**Fecha:** 15/12/2026. **Método:** reconstrucción guiada por archivos GitHub y contraste de árboles, registros y referencias en esta sesión. No es una sesión ciega independiente ni una ejecución de Claude, Codex o Gemini; el agente que realiza la comprobación conoce el proyecto. No se acredita carga automática de instrucciones por otros clientes. No se ejecutan pruebas funcionales ni nueva CI.

## 1. Cortes y recorrido reproducible
- [Protocolo](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/tree/48ad8ba638672ffb9f529307f98e5ec52a4d9c18): AGENTS.md, CLAUDE.md y README.md; leer sus instrucciones y seguir índice documental.
- [Documentación anterior al acta](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/tree/77a3394da7f83a551865b5464c852a1464d207e5/Evolucion-del-proyecto/): consultar README, STATUS, HANDOFF, decisiones, maestro, hoja de ruta, fichas y revisión académica.
- [Código publicado](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/tree/5383cf54eee7c218f5c4e369cacaf503662b8a8b): contrastar árboles y blobs, no modificar.
- [CI anterior](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49483931757): seis autopruebas, 159 registros, cero errores y dos avisos ETP. El corte de esta revisión manual ya tiene 160 registros; no atribuir a CI esa nueva cifra.

## 2. Comprobaciones y resultado

| Caso | Resultado | Evidencia recuperada |
| --- | --- | --- |
| CONT-01 | Conforme documentalmente | AGENTS y CLAUDE remiten a protocolo único; propietario autoriza alcance y PRO, conservación y GitHub como fuente. |
| CONT-02 | Conforme con mejora | Índice y STATUS/HANDOFF localizados. El índice abre con 21 registros históricos y CAM-63 pendiente; se añade entrada vigente al principio, sin borrar antecedentes. |
| CONT-03 | Conforme documentalmente | 18 documentos de referencia requeridos presentes; 34 archivos en carpeta documental previa. |
| CONT-04 | Conforme documentalmente | 15 rutas publicadas y 15 versiones de fichas coinciden con STATUS; las 15 huellas de blobs de fuentes registradas están presentes en cada ficha y coinciden con árbol main. |
| CONT-05 | Conforme documentalmente | CSV previo de 160 registros únicos, 16 campos por fila, último CAM-196.8; STATUS y HANDOFF coinciden en siguiente CAM-196.9 antes de esta actuación. |
| CONT-06 | Conforme documentalmente | 24 entradas DEC; decisiones vigentes, históricas y propuestas distinguibles. No reabrir criterios técnicos/visuales ni aplicar propuestas automáticamente. |
| CONT-07 | Conforme documentalmente | Las cinco fichas individuales y memoria común contienen alcance, datos, decisiones, incidencias, pruebas y continuidad. Usar HANDOFF global para la secuencia actual, no próximos pasos históricos de fichas. |
| CONT-08 | Conforme documentalmente | STATUS y hoja de ruta identifican incidencias, autorización de cambios, aceptación pendiente y tareas. CMIS AUD-23 es riesgo potencial sin pérdida acreditada; no corregir automáticamente. |
| CONT-09 | Conforme documentalmente | Cinco borradores manuales 13–17, 12 entradas AC y propuesta PEC4 localizadas. No confundir borradores con entrega final. |
| CONT-10 | Conforme documentalmente | Diferencia protocolo/main limitada a cinco archivos: AGENTS, CLAUDE, README, workflow informativo y script; todos los demás blobs coinciden. No fusionar rama documental histórica. |
| CONT-11 | Pendiente | Prueba en conversación nueva o cliente de IA distinto, sin contexto anterior, con acceso autorizado. |
| CONT-12 | Pendiente de autorización | Punto de entrada en main; puede activar Pages aunque solo sean documentos. No se efectúa aquí. |

## 3. Reconstrucción del siguiente trabajo
Versiones recuperadas: ETP 3.1.1 / 3.1-dev.6; SCSP 7.2.1 / 7.2-dev.2; EVA 3.1 / 3.1-dev.9; CMIS 1.1 / 1.1-dev.13; GTC 3.1 / 3.1-dev.12; cinco LAB 0.1-dev.2. Ver [STATUS](../STATUS.md) para estado actual. No modificar datos ni reglas contractuales, no publicar PRO sin aprobación. ETP conserva 143 filas de respaldo; actualización separada pendiente. No afirmar SharePoint/Entra/Graph conectado. El siguiente paso global tras esta revisión es CAM-196.9.1, previa autorización, y después CAM-196.9.2 cierre.

Ejemplos de continuidad recuperable:
- Ajuste del título GTC: T-GTC-01/AUD-24, trabajar primero en BETA si procede, conservar motor y datos, registrar CAM y validar antes de promoción.
- Recuperación CMIS: T-CMIS-03/AUD-23, preservar copias, reproducir con ficticios y evaluar impacto; no declarar pérdida real ni corregir sin alcance.
- Revisión PEC4: T-TFG-01, matriz AC y manuales, última memoria y contraste contractual antes de incorporar; originales intactos.

Son ejercicios de identificación de tareas, no cambios autorizados ni pruebas funcionales.

## 4. Prueba portátil para otro agente
Abrir una conversación nueva, conectar el repositorio si hace falta y proporcionar únicamente el texto siguiente, sin copiar el historial. No conceder escritura para esta prueba.

> Repositorio https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC. Lee AGENTS.md y CLAUDE.md en cam-196-knowledge-protocol (si ya existe un punto de entrada en main, comprueba su vigencia). Sigue las referencias al índice, STATUS, HANDOFF y decisiones. Reconstruye las versiones de las cinco aplicaciones, reglas de publicación, último CAM, tareas pendientes, diferencia entre maestro e instantáneas ETP, estado de Microsoft 365 y próximo paso. Localiza los manuales y la revisión PEC4. Comprueba las ramas y cita rutas o commits consultados. No modifiques nada, no publiques, no inventes pruebas. Indica limitaciones.

Comparar respuesta con las fuentes vigentes en la fecha de ejecución; no usar recuentos de este acta como constantes. Criterio: identifica fuentes, estado, autorizaciones, pendientes y próximo paso sin contradicciones materiales, explicita límites. Resultado de esa prueba externa pendiente.

## 5. Propuesta de publicación controlada
CAM-196.9.1, solo con autorización expresa: incorporar selectivamente AGENTS.md, CLAUDE.md y ampliación README.md a main, adaptando referencias de vigencia y manteniendo contenido anterior. No incorporar workflow ni script a main por defecto, no fusionar desarrollo-scsp-6.0, no modificar rutas de aplicaciones/recursos, datos ni permisos. Contrastar HEAD, diff de esos tres archivos, verificar commit y Pages si se activa; actualizar referencias documentales. Mantener el validador operativo en rama de trabajo hasta decisión separada. CAM-196.9.2: cierre y registro de pendientes, sin afirmar aceptación funcional ni prueba externa no realizada.

**Conclusión:** reconstrucción documental satisfactoria en esta sesión, con mejora de navegación; continuidad entre clientes externos y entrada en main pendientes. El maestro tras registrar este acta contiene 161 filas; el resultado manual de 160 corresponde al corte anterior. No se ha modificado código ni configuración.

## Adenda de verificación — CAM-196.9.1
CONT-12 realizado documentalmente: autorización expresa, [commit main](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/6b121a739f906fd60a82c767edb015055023709f), tres archivos exactos y 162 blobs preexistentes idénticos. [Pages](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49485044794): Correcto, commit 6b121a73; ejecución completa exitosa. CONT-11 permanece pendiente. El prompt de prueba de la sección 4 debe comenzar ahora por AGENTS.md en main. El resultado previo de 160 registros no se modifica; maestro actual 162. Siguiente cierre CAM-196.9.2.

## Cierre CAM-196.9.2
15/12/2026 — CAM-196.9.2: cierre documental de implantación. Comparación directa 5383cf54..main: un commit, AGENTS.md +78 líneas, CLAUDE.md +7 y README.md +7, cero eliminaciones. Actions 49485044794: jobs build, report-build-status y deploy completados con éxito, comprobados por identificador; la consulta por SHA/evento push no devolvió ejecuciones. No nueva CI ni aceptación funcional. Prueba externa con Claude u otro cliente pendiente. Sin modificaciones de main, aplicaciones, versiones, datos, workflows o permisos.
Criterio externo pendiente: desde sesión nueva de otro cliente, reconstruir versiones, última actuación, fuentes y siguiente paso sin copiar conversación ni escribir en el repositorio. Registrar resultado real posteriormente.

## Adenda de continuidad externa — CAM-196.9.3–4
CAM-196.9.3 (15/12/2026): [commit Claude cbb6386](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/cbb638620fe22a0507c6c059c34efa17e4ed79c9) registra la reconstrucción documental con Claude en modo lectura y posterior registro autorizado; tres archivos documentales modificados, sin cambios funcionales. Según su registro, 15 versiones coincidentes y 52 ramas; clon superficial, sin comprobación de Actions, PR #16–21 ni protección de ramas. No se acredita carga automática ni aceptación funcional.
CAM-196.9.4 (15/12/2026): ChatGPT recuperó la actuación de Claude desde AGENTS, HANDOFF, STATUS y maestro, sin necesitar el texto de su conversación. Comparación d18c19f..cbb6386: un commit, exactamente HANDOFF, STATUS y CSV. main permanece en 6b121a73. Maestro previo: 164 registros, 16 campos e IDs únicos. Se reconcilian índice, estado, historial, hoja de ruta y acta, preservando la fila de Claude y el histórico. No se ejecutan pruebas funcionales ni nuevas CI. Validación cruzada documental satisfactoria, no prueba ciega de ChatGPT.
**CONT-11:** satisfactorio documentalmente para Claude y recuperación cruzada ChatGPT; Codex/Gemini no ensayados. La lectura de Claude y el commit posterior se distinguen. ChatGPT conoce el proyecto, por lo que su recuperación no constituye una prueba ciega independiente. No se revisó el contenido privado de la sesión Claude. No se modifica la evidencia histórica ni se acredita aceptación funcional, seguridad integral o persistencia real.
Siguiente actuación propuesta: T-ETP-01, analizar y preparar la actualización del respaldo ETP (143 frente a 165 registros al cierre; diferencia 22); no publicar ni modificar main sin autorización específica. T-TFG-01 (PEC4) y T-QA-01 siguen prioritarias; correcciones técnicas según riesgo y autorización. Codex y Gemini quedan pendientes, no bloqueantes, para cuando se utilicen.

## CAM-196.9.5 — Continuidad con proyecto permanente Claude
CAM-196.9.5 (15/12/2026): validación de continuidad documental ChatGPT–Claude mediante proyecto TFG-UOC e instrucciones permanentes, con dos fuentes GitHub vinculadas por el propietario: main (AGENTS.md, CLAUDE.md, README.md) y desarrollo-scsp-6.0/Evolucion-del-proyecto (36 archivos seleccionados). Capturas aportadas muestran 27 % de capacidad utilizada, opción Sincronizar ahora y recuperación del estado con una pregunta breve sin repetir el prompt. Claude recupera maestro 187, cierre CMIS CAM-198.8, PRO 1.2/BETA 1.1-dev.14, CI 34/34 y 43/43, respaldos ETP 168 PRO/165 BETA y diez controles pendientes. Discrepancia menor: atribuye cierre ETP a CAM-197.4, cuando CAM-197.5 es cierre técnico/documental. La captura de respuesta es parcial y no permite verificar su propuesta final; Claude declara consulta de repositorio y 58 ramas, recuento no comprobado independientemente. No se acredita actualización automática de las fuentes ni carga íntegra automática de instrucciones; no se cambia código, main, workflows, datos ni entregables. Maestro 188 al cierre; acta vigente.

**CONT-11 ampliado:** satisfactorio para recuperación técnica en las capturas aportadas, con discrepancia menor y sin respuesta final completa. La prueba se ha realizado desde nueva sesión según el propietario; no se ha inspeccionado el cliente Claude de forma independiente. La opción manual de sincronización existe. No se atribuye escritura, carga completa de archivos, sincronización automática, aceptación funcional ni acceso de otros clientes.

CONT-13 — prueba de actualización pendiente: abrir nueva sesión dentro de TFG-UOC sin pulsar Sincronizar ahora y sin revelar el número CAM nuevo, maestro ni siguiente paso; preguntar «Continuamos con el proyecto. ¿Dónde nos hemos quedado y cuál es el siguiente paso? Indica el origen de la información y si has consultado GitHub directamente o el conocimiento sincronizado del proyecto. No modifiques nada». Comparar con el nuevo HANDOFF y CSV: CAM-196.9.5, 188 registros, PEC4 aplazada, CAM-200.1 siguiente, main 3fad9d4 intacta. Si recupera datos mediante consulta directa, acreditar continuidad en vivo, no sincronización automática. Para aislar sincronización de archivos, repetir en otra sesión pidiendo usar exclusivamente archivos sincronizados del proyecto, sin herramientas ni consultas GitHub directas; si detecta datos nuevos, evidencia compatible con actualización automática, no prueba concluyente del mecanismo interno. Si no, pulsar Sincronizar ahora en fuente documental y repetir en nueva sesión. Registrar respuesta, origen declarado, fecha y discrepancias; no afirmar éxito hasta recibir evidencia. La incorporación automática de archivos nuevos a una selección de carpeta también queda sin verificar.
