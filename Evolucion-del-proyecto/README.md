# Evolución del proyecto — preproducción documental

## Entrada vigente — CAM-196.9.5 (15/12/2026)

**Protocolo oficial en main:** [AGENTS.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/main/AGENTS.md) · [CLAUDE.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/main/CLAUDE.md) · [README general](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/main/README.md). Consultar [STATUS](STATUS.md) y [HANDOFF](HANDOFF.md) primero; después [DECISIONS](DECISIONS.md), [hoja de ruta](Hoja-de-ruta.md) y [CAM](Registro-maestro-de-cambios.csv). La rama cam-196-knowledge-protocol se conserva como antecedente y para el validador; sus enlaces históricos no son instrucciones vigentes. [Publicación autorizada](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/6b121a739f906fd60a82c767edb015055023709f); únicamente tres archivos. Las fichas y documentos académicos conservan su contenido. CAM-196.9.5: continuidad documental Claude verificada; PEC4 aplazada temporalmente; siguiente CAM-200.1 según HANDOFF, tras prueba CONT-13 pendiente.

---

## Entrada histórica — CAM-196.9 (15/12/2026)

**Para retomar el trabajo:** leer [AGENTS.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/AGENTS.md), [CLAUDE.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/CLAUDE.md), [STATUS.md](STATUS.md) y [HANDOFF.md](HANDOFF.md) antes de consultar el histórico. El HANDOFF global indica la secuencia vigente; las fichas específicas conservan la continuidad local y referencias históricas. Consultar [DECISIONS](DECISIONS.md), [hoja de ruta](Hoja-de-ruta.md) y [registro maestro](Registro-maestro-de-cambios.csv) según alcance. [Acta de continuidad](Pruebas-y-validaciones/Acta-continuidad-CAM-196.9.md). La incorporación del protocolo a main requiere autorización expresa.

**Fuentes por aplicación:** [ETP](Aplicaciones/ETP/README.md) · [SCSP](Aplicaciones/SCSP/README.md) · [EVA](Aplicaciones/EVA/README.md) · [CMIS](Aplicaciones/CMIS/README.md) · [GTC](Aplicaciones/GTC/README.md) · [Comunes](Infraestructura-comun/README.md). [Revisión PEC4](Revision-memoria-CAM-192.8.md). Los apartados siguientes son un histórico de evolución: cifras, versiones, incidencias y siguientes pasos antiguos no son el estado actual. No sustituir documentación original.

---

**Revisión 0.1 · 14/12/2026 · pendiente de aprobación.**

Esta carpeta vive exclusivamente en la rama `desarrollo-scsp-6.0`; no modifica la publicación principal, los 12 anexos originales ni ETP. El Anexo 12 entregado contiene CAM-01–CAM-46. El nuevo registro continúa desde CAM-47; el manual se propone como Anexo 13.

## Documentos
- [Registro maestro (CSV compatible con Excel)](Registro-maestro-de-cambios.csv): 21 registros, CAM-47 a CAM-67; estado, referencias, pruebas, commits y reversión.
- [CHANGELOG](CHANGELOG.md): historial y versiones con enlaces a commits.
- [Anexo 13 propuesto](Anexos-revisados/Anexo-13-Diseno-funcional-manual-y-evolucion-SCSP.md).
- [Adenda propuesta Anexo 10](Anexos-revisados/Adenda-Anexo-10.md).
- [Adenda propuesta Anexo 12 y matriz de impacto](Anexos-revisados/Adenda-Anexo-12.md).
- [Plan de validación](Pruebas-y-validaciones/Plan-de-validacion-SCSP-6.0.md).
- [Informe de publicación 6.0](Informes-de-version/SCSP-6.0.md).
- [Hoja de ruta](Hoja-de-ruta.md).
- [Hoja de ruta ETP 2.1](Hoja-de-ruta-ETP.md).

## Procedimiento de mantenimiento
1. Identificar necesidad, CAM siguiente y productos afectados. Distinguir hechos verificados de propuestas.
2. Obtener autorización explícita, conservar copia del código y de datos, definir alcance y reversión.
3. Desarrollar en preproducción con datos ficticios y almacenamiento separado (CAM-63 pendiente).
4. Registrar pruebas y evidencia; actualizar CSV maestro y CHANGELOG en el mismo incremento. Generar/reconciliar Excel cuando se edite. No duplicar IDs.
5. Solicitar aprobación antes de publicar producción; vincular commit, resultado del despliegue y versión.
6. Actualizar adendas/manual, identificar textos y figuras afectados; consolidar anexos o memoria solo tras aprobación. No sobrescribir la entrega académica.

El registro CSV es la fuente versionable del Excel. No contiene datos personales ni información operativa real. Las pruebas declaradas en sesión no se presentan como validación operativa. La creación del proyecto interno de seguimiento en SCSP se efectuará, si se autoriza, en el navegador del usuario; esta carpeta no modifica sus datos locales.


## Protocolo permanente multi-IA — CAM-196 (15/12/2026)

El propietario aprueba la implantación progresiva. [AGENTS.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/AGENTS.md) es el punto de entrada común durante la implantación; [CLAUDE.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/CLAUDE.md) remite a él. El protocolo está guardado en una rama de trabajo; no se ha integrado en main. No autoriza publicaciones de producción ni cambios de permisos o workflows.

- [HANDOFF.md](HANDOFF.md): continuidad operativa inicial, actualizar tras cada intervención significativa.
- Registro maestro: 146 filas de evolución al cerrar CAM-196.1. La cifra anterior de 21 registros corresponde a una etapa histórica, no al estado vigente. Las instantáneas de ETP permanecen sin cambios (143 filas).
- [CHANGELOG](CHANGELOG.md) y [Hoja de ruta](Hoja-de-ruta.md): referencias para historial y planificación. El índice se ampliará a medida que existan STATUS, DECISIONS, ARCHITECTURE, DATA_MODEL, DEPLOYMENT y SECURITY.
- Se prevé una memoria específica de ETP, SCSP, EVA, CMIS y GTC en Aplicaciones/, reutilizando los manuales, planes de pruebas y fuentes existentes. No habrá un maestro CAM alternativo ni una memoria duplicada por entorno.
- Documentos actuales adicionales: [Anexo 14](Anexos-revisados/Anexo-14-Diseno-funcional-manual-y-evolucion-ETP.md), [Anexo 15](Anexos-revisados/Anexo-15-Diseno-funcional-manual-y-evolucion-EVA.md), [Anexo 16](Anexos-revisados/Anexo-16-Diseno-funcional-manual-y-evolucion-GTC.md), [revisión de memoria](Revision-memoria-CAM-192.8.md), [informe de cierre técnico](Informes-de-version/Cierre-homogeneizacion-CAM-192.9.md), [intercambio ETP](Integracion/Estándar-intercambio-ETP-v1.md) y [persistencia SharePoint](Integracion/Diseno-persistencia-SharePoint-CAM-97.md).

## Estado vigente — CAM-196.2 (15/12/2026)

- [STATUS.md](STATUS.md): fuente resumida de versiones, despliegues, incidencias conocidas y limitaciones.
- [HANDOFF.md](HANDOFF.md): continuidad actualizada; siguiente paso CAM-196.3.
- [Registro maestro CAM](Registro-maestro-de-cambios.csv): consultar el CSV para el histórico y STATUS para la cifra de corte. Reconciliados CAM-192.9 y CAM-195. La cifra anterior de 146 corresponde al cierre de CAM-196.1.
- No se modifica main ni se actualizan instantáneas ETP en esta fase. Consultar [hoja de ruta](Hoja-de-ruta.md) para memorias específicas y restantes fases.

## Decisiones y planificación — CAM-196.3 (15/12/2026)

- [DECISIONS.md](DECISIONS.md): criterios vigentes, históricos y propuestas diferenciadas; referencias a CAM y fuentes.
- [Hoja de ruta](Hoja-de-ruta.md): cola de tareas operativas (equivalente TODO); incidencias detalladas en [STATUS](STATUS.md). [HANDOFF](HANDOFF.md) indica siguiente actuación CAM-196.4.
- Las hojas de ruta antiguas se mantienen como histórico. No se modifican aplicaciones ni entornos.

## Arquitectura y datos — CAM-196.4 (15/12/2026)

- [ARCHITECTURE.md](ARCHITECTURE.md): componentes, entornos, dependencias e integraciones.
- [DATA_MODEL.md](DATA_MODEL.md): claves y modelos de datos, segregación, copias y formatos; inventario estático, no datos del usuario.
- [Intercambio ETP](Integracion/Estándar-intercambio-ETP-v1.md) y [persistencia SharePoint](Integracion/Diseno-persistencia-SharePoint-CAM-97.md): documentos existentes conservados y contextualizados. Siguiente CAM-196.5; ver HANDOFF.

## Publicación y seguridad — CAM-196.5 (15/12/2026)

- [DEPLOYMENT.md](DEPLOYMENT.md): procedimientos de publicación, inventario de workflows, validación y reversión técnica.
- [SECURITY.md](SECURITY.md): permisos observados, protección de datos, integridad entre agentes y límites de auditoría.
- Siguiente CAM-196.6: memorias específicas de las aplicaciones e infraestructura común. No se modifican workflows, permisos, código ni Pages.

## Memorias específicas — CAM-196.6.1 (15/12/2026)

- [ETP — memoria técnica, funcional y continuidad](Aplicaciones/ETP/README.md): PRO, BETA y LAB, diseño propio, referencias de pruebas, decisiones y pendientes.
- Siguiente SCSP, después EVA, CMIS, GTC e infraestructura común. Consultar HANDOFF y hoja de ruta. No se crean manuales duplicados ni se modifica main.

## Memoria SCSP — CAM-196.6.2 (15/12/2026)

- [SCSP — memoria técnica, funcional y continuidad](Aplicaciones/SCSP/README.md): PRO, BETA, LAB, 21 vistas, diferencias CMIS, claves, pruebas y pendientes.
- ETP y SCSP disponibles; siguiente EVA. Ver STATUS, HANDOFF y hoja de ruta. Sin modificaciones de main.

## Memoria EVA — CAM-196.6.3 (15/12/2026)

- [EVA — memoria técnica, funcional y continuidad](Aplicaciones/EVA/README.md): tres entornos, motor, cartera, intercambio, pruebas y pendientes.
- ETP, SCSP y EVA disponibles; siguiente CMIS. Consultar STATUS, HANDOFF y hoja de ruta. Sin modificaciones de main.

## Memoria CMIS — CAM-196.6.4 (15/12/2026)

- [CMIS — memoria técnica, funcional y continuidad](Aplicaciones/CMIS/README.md): catálogo, mediciones, incumplimientos, informes, arquitectura React y compilación, diferencias de intercambio, pruebas y pendientes.
- ETP, SCSP, EVA y CMIS disponibles; siguiente GTC. Manual académico CMIS pendiente. Sin modificaciones de main.

## Memoria GTC — CAM-196.6.5 (15/12/2026)

- [GTC — memoria técnica, funcional y continuidad](Aplicaciones/GTC/README.md): reglas, turnos, cartera, guardias, ausencias, escenarios, intercambio y pruebas pendientes.
- Cinco memorias individuales disponibles. Siguiente infraestructura común UI-Common/LAB-Common. Consultar STATUS, HANDOFF y hoja de ruta. Sin modificaciones de main.

## Infraestructura común — CAM-196.6.6 (15/12/2026)

- [UI-Common y LAB-Common — memoria transversal](Infraestructura-comun/README.md): dependencias de 15 entornos, 11 hojas CSS, proveedor LAB, pruebas y riesgos; reutiliza README técnicos existentes.
- Cinco memorias individuales y comunes disponibles. Siguiente CAM-196.7: trazabilidad académica y referencias. Consultar STATUS, HANDOFF y hoja de ruta. Sin modificaciones de main.

## Documentación académica — CAM-196.7 (15/12/2026)

- [Propuesta acumulativa PEC4 y matriz AC-01–12](Revision-memoria-CAM-192.8.md): textos, referencias, visor, descarga y ScreenTip; pendiente de incorporar a memoria definitiva.
- [Adenda Anexo 10](Anexos-revisados/Adenda-Anexo-10.md) y [Adenda Anexo 12](Anexos-revisados/Adenda-Anexo-12.md) ampliadas.
- [Manual CMIS (Anexo 17 provisional)](Anexos-revisados/Anexo-17-Diseno-funcional-manual-y-evolucion-CMIS.md) creado como borrador; consultar manuales 13–16 y memorias específicas. Sin modificación de originales ni main. Siguiente CAM-196.8.

## Automatización informativa — CAM-196.8 (15/12/2026)
- [Workflow](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/.github/workflows/documentation-validation.yml) · [Script](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/scripts/validate-documentation.mjs) · [Ejecución correcta](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49483931757). 6 autopruebas, 159 registros comprobados, 0 errores y 2 avisos ETP (corte previo a CAM-196.8). Ver DEPLOYMENT/SECURITY para alcance y límites.
- Siguiente CAM-196.9: validación independiente de continuidad. No se instala en main ni se cambia publicación.

## Validación de continuidad — CAM-196.9
[Acta](Pruebas-y-validaciones/Acta-continuidad-CAM-196.9.md): reconstrucción documental satisfactoria, prueba externa pendiente. Siguiente CAM-196.9.1 solo con autorización de entrada en main; después cierre CAM-196.9.2.

## Incorporación autorizada — CAM-196.9.1
[Commit main](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/6b121a739f906fd60a82c767edb015055023709f) y [Pages](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49485044794). Solo tres archivos de entrada; 162 preexistentes idénticos. Ver STATUS y HANDOFF. Siguiente cierre CAM-196.9.2.

## Cierre documental — CAM-196.9.2
15/12/2026 — CAM-196.9.2: cierre documental de implantación. Comparación directa 5383cf54..main: un commit, AGENTS.md +78 líneas, CLAUDE.md +7 y README.md +7, cero eliminaciones. Actions 49485044794: jobs build, report-build-status y deploy completados con éxito, comprobados por identificador; la consulta por SHA/evento push no devolvió ejecuciones. No nueva CI ni aceptación funcional. Prueba externa con Claude u otro cliente pendiente. Sin modificaciones de main, aplicaciones, versiones, datos, workflows o permisos. Consultar [HANDOFF](HANDOFF.md) para continuidad y [STATUS](STATUS.md) para riesgos. Maestro 163 registros; respaldo ETP 143.

## Validación cruzada — CAM-196.9.3–4
CAM-196.9.3 (15/12/2026): [commit Claude cbb6386](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/cbb638620fe22a0507c6c059c34efa17e4ed79c9) registra la reconstrucción documental con Claude en modo lectura y posterior registro autorizado; tres archivos documentales modificados, sin cambios funcionales. Según su registro, 15 versiones coincidentes y 52 ramas; clon superficial, sin comprobación de Actions, PR #16–21 ni protección de ramas. No se acredita carga automática ni aceptación funcional.
CAM-196.9.4 (15/12/2026): ChatGPT recuperó la actuación de Claude desde AGENTS, HANDOFF, STATUS y maestro, sin necesitar el texto de su conversación. Comparación d18c19f..cbb6386: un commit, exactamente HANDOFF, STATUS y CSV. main permanece en 6b121a73. Maestro previo: 164 registros, 16 campos e IDs únicos. Se reconcilian índice, estado, historial, hoja de ruta y acta, preservando la fila de Claude y el histórico. No se ejecutan pruebas funcionales ni nuevas CI. Validación cruzada documental satisfactoria, no prueba ciega de ChatGPT.
Maestro 165 registros; respaldo ETP 143. Siguiente actuación propuesta: T-ETP-01, analizar y preparar la actualización del respaldo ETP (143 frente a 165 registros al cierre; diferencia 22); no publicar ni modificar main sin autorización específica. T-TFG-01 (PEC4) y T-QA-01 siguen prioritarias; correcciones técnicas según riesgo y autorización. Codex y Gemini quedan pendientes, no bloqueantes, para cuando se utilicen.

## CAM-198.8 — Cierre técnico/documental CMIS
CAM-198.8 (15/12/2026): cierre técnico/documental del incremento T-CMIS-03 / AUD-23, PRO 1.2 y BETA 1.1-dev.14 publicadas, LAB intacto. Pages PRO 49585350320 confirmado nuevamente, tres jobs correctos. CI BETA 34/34 y PRO 43/43; aceptación parcial BETA comunicada, aceptación PRO y recuperación en navegador pendientes. [Acta de cierre](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/desarrollo-scsp-6.0/Evolucion-del-proyecto/Pruebas-y-validaciones/Acta-cierre-CAM-198-CMIS.md) con diez controles pendientes y riesgos; actualizados manual CMIS provisional, adendas 10/12 y propuesta PEC4. Sin cambios en main, aplicaciones, workflows, datos ni entregables originales. Maestro 187 al cierre.
Siguiente: priorizar T-TFG-01 (PEC4), contrastar memoria real, consolidar anexos y enlaces; T-QA-01 conserva pruebas pendientes. Otras correcciones técnicas según prioridad y autorización, sin regenerar instantáneas ETP por cada CAM.

## CAM-196.9.5 — Continuidad y planificación
CAM-196.9.5 (15/12/2026): validación de continuidad documental ChatGPT–Claude mediante proyecto TFG-UOC e instrucciones permanentes, con dos fuentes GitHub vinculadas por el propietario: main (AGENTS.md, CLAUDE.md, README.md) y desarrollo-scsp-6.0/Evolucion-del-proyecto (36 archivos seleccionados). Capturas aportadas muestran 27 % de capacidad utilizada, opción Sincronizar ahora y recuperación del estado con una pregunta breve sin repetir el prompt. Claude recupera maestro 187, cierre CMIS CAM-198.8, PRO 1.2/BETA 1.1-dev.14, CI 34/34 y 43/43, respaldos ETP 168 PRO/165 BETA y diez controles pendientes. Discrepancia menor: atribuye cierre ETP a CAM-197.4, cuando CAM-197.5 es cierre técnico/documental. La captura de respuesta es parcial y no permite verificar su propuesta final; Claude declara consulta de repositorio y 58 ramas, recuento no comprobado independientemente. No se acredita actualización automática de las fuentes ni carga íntegra automática de instrucciones; no se cambia código, main, workflows, datos ni entregables. Maestro 188 al cierre; [acta](Pruebas-y-validaciones/Acta-continuidad-CAM-196.9.md).
Decisión vigente del propietario: aplazar temporalmente revisión académica CAM-199/T-TFG-01 (no cancelada); preservar plazo académico y retomar con memoria definitiva cuando indique. Priorizar CAM-200.1, análisis de aislamiento de preferencias/favoritos ETP PRO/BETA sin modificar producción; primero lectura y comprobación de claves, compatibilidad y riesgos. CAM-200 a CAM-209 son identificadores propuestos/reservados en planificación, no actuaciones ejecutadas ni autorización de publicación. T-QA-01 sigue abierto. Antes de continuar, efectuar prueba de actualización de conocimiento en Claude sin sincronización manual; si no detecta cambio, sincronizar fuente documental y repetir. No regenerar instantáneas ETP por cada CAM.
