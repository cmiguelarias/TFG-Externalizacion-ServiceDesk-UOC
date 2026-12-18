# DECISIONS — Registro de decisiones permanentes

**Corte:** 15/12/2026 · CAM-196.3. Complementa [AGENTS.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/AGENTS.md), no lo sustituye. Registro de criterios ya documentados, no aprobación automática de nuevas propuestas. El historial de cada actuación reside en [maestro CAM](Registro-maestro-de-cambios.csv). Estado actual en [STATUS](STATUS.md); tareas en [hoja de ruta](Hoja-de-ruta.md).

Clasificación: **vigente** = criterio adoptado; **histórica** = evidencia de una actuación pasada, no garantía de estado actual; **propuesta** = diseño pendiente de autorización, desarrollo o validación. Cada nueva decisión significativa debe incluir identificador, fecha, alcance, decisión, justificación, estado, referencia y consecuencias; registrar su revisión o sustitución sin borrar la anterior.

## 1. Gobierno, versiones y conservación

| ID | Decisión / justificación | Estado y evidencia |
| --- | --- | --- |
| DEC-001 | GitHub es fuente principal de conocimiento; las conversaciones no sustituyen repositorio. Protocolo único AGENTS y referencia CLAUDE; consulta previa y documentación posterior. | Vigente · CAM-196.0–1, aprobación del propietario |
| DEC-002 | Reutilizar Evolucion-del-proyecto en desarrollo-scsp-6.0; no fusionar íntegramente esa rama histórica con main. Referencias entre ramas y mismo CAM. | Vigente · CAM-196.1–2 |
| DEC-003 | Una memoria específica por aplicación (ETP, SCSP, EVA, CMIS y GTC, futuras), para sus tres entornos; reutilizar manuales existentes. | Vigente · implantación documental CAM-196.6 completada |
| DEC-004 | Diferenciar PRO, BETA y LAB; comenzar evoluciones en BETA salvo indicación expresa. No promover PRO ni cambiar permisos/workflows sin autorización. | Vigente · CAM-47,160,196.1 |
| DEC-005 | Conservar versiones históricas, rutas, formatos, datos y mecanismos de reversión; no eliminar ni renumerar. Copia previa cuando afecte datos; validar migración y restauración. | Vigente · CAM-56,63,73,81,89,119,142 |
| DEC-006 | Los cambios documentales en main pueden activar Pages. Protocolo en rama de trabajo y publicación posterior explícita; evitar modificaciones no autorizadas de comunes que afecten PRO. | Vigente · CAM-196.1–2; STATUS AUD-11 |
| DEC-007 | Distinguir inspección de código, compilación, despliegue, conformidad visual y aceptación funcional. No afirmar pruebas sin evidencia. | Vigente · CAM-192.6,192.9,195 |
| DEC-008 | Un maestro CSV de 16 campos, IDs únicos y preservación de CAM-01–46 de línea base. No rellenar saltos sin evidencia; ETP consulta remoto y conserva respaldo. | Vigente · CAM-192.4–7,196.2 |

## 2. Arquitectura y aplicaciones

| ID | Decisión / justificación | Estado y evidencia |
| --- | --- | --- |
| DEC-009 | Cinco aplicaciones independientes, ETP como portal de acceso, catálogo y documentación; enlaces no implican integración ni sincronización. | Vigente · CAM-73,122,192.7; README principal |
| DEC-010 | SCSP destinado al control de planificación y seguimiento; mantener copias, controles y datos históricos; segregación de claves debe verificarse por versión. | Vigente · CAM-56,63,119; Anexo 13 propuesto |
| DEC-011 | EVA conserva criterios y motor de valoración; no alterar criterios contractuales sin contraste documental; proteger cartera de producción. Intercambio reservado a laboratorio según CAM-131, validar situación de código antes de tocarlo. | Vigente como criterio; CAM-89,131; Anexo 15 |
| DEC-012 | GTC conserva reglas de turnos/cobertura, cartera, migración y separación de entornos; no sustituir reglas por cambios visuales. | Vigente · CAM-81,142; Anexo 16 |
| DEC-013 | CMIS migrado a GitHub manteniendo Figma original como antecedente. Fuentes React/TypeScript/Vite y salidas estáticas separadas por entorno; validar compilación y correspondencia. | Vigente · CAM-144,159,195; README técnicos |
| DEC-014 | Intercambio consolidado CMIS reservado a BETA según CAM-159; mantener claves PRO. No corregir automáticamente exportación PRO marcada beta: AUD-15 exige revisar alcance, receptores y compatibilidad. | Criterio histórico de promoción; verificación/corrección pendiente |
| DEC-015 | LAB independiente con datos ficticios y proveedor local; no usar datos operativos reales. | Vigente · CAM-160,164; LAB-Common/README |

## 3. Identidad visual

| ID | Decisión / justificación | Estado y evidencia |
| --- | --- | --- |
| DEC-016 | Conservar logotipos propios, paleta de cada aplicación y estados semánticos; armonizar interfaz, no homogenizar colores corporativos entre productos. | Vigente · CAM-179,180,185,186,192.2 |
| DEC-017 | Navegación Ecosistema ETP hacia aplicaciones del mismo entorno; mantener controles propios, favoritos y comportamiento móvil. | Vigente · CAM-178,181,188 |
| DEC-018 | Cabecera común: logo, identificación visible de entorno y versión; CMIS identificador a la derecha según corrección aceptada por propietario. | Vigente · CAM-180,194,195 |
| DEC-019 | Componentes comunes para tablas, botones, formularios, diálogos y accesibilidad; no alterar lógica, datos, cuadrantes GTC ni semáforos. No declarar WCAG sin pruebas. | Vigente · CAM-182–189,192.2; UI-Common/README |

### Paleta contrastada con código publicado
Fuente técnica: [main 5383cf54](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/5383cf54eee7c218f5c4e369cacaf503662b8a8b), variables CSS de los index.html y CSS compilado CMIS; coinciden con CAM-179.

| Aplicación | Primario | Oscuro | Suave |
| --- | --- | --- | --- |
| EVA | #28649a | #19466e | #e5eff8 |
| GTC | #26734c | #194b33 | #e5f2e9 |
| CMIS | #69479c | #49316d | #eee8f6 |
| SCSP | #087b78 | #065b59 | #dff2ef |

ETP conserva diseño de portal; no se ha localizado la misma familia de variables --app-* en su index.html. No asignar colores nuevos por inferencia: contrastar su CSS en CAM-196.6. Referencia de diseño: [UI-Common/README](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/main/UI-Common/README.md). Códigos aquí son registro de la decisión y corte verificado, no autorización para recolorear.

## 4. Datos e integraciones

| ID | Decisión / justificación | Estado y evidencia |
| --- | --- | --- |
| DEC-020 | Intercambio manual JSON, versionado, vista previa, validación de receptor y confirmación; conservar adaptadores nativos y no sobrescribir mediciones automáticamente. | Diseño documentado CAM-96; [estándar](Integracion/Estándar-intercambio-ETP-v1.md); validación extremo a extremo pendiente |
| DEC-021 | Piloto SharePoint/Entra/Graph: comenzar por laboratorio, permisos mínimos, sin secretos cliente, concurrencia y recuperación. No afirmar conexión ni sincronización. | Propuesta · CAM-97,164; [diseño](Integracion/Diseno-persistencia-SharePoint-CAM-97.md). Requiere autorización y pruebas |
| DEC-022 | Repositorio público solo para conocimiento y recursos académicos autorizados; no credenciales, datos reales o copias privadas. | Vigente · AGENTS, CAM-160 |

## 5. Documentación académica y automatización

| ID | Decisión / justificación | Estado y evidencia |
| --- | --- | --- |
| DEC-023 | Conservar doce anexos de línea base, adendas y manuales propuestos separados; registrar impacto acumulativo en memoria, anexos, figuras, tablas, visor/descarga y ScreenTip cuando proceda. Contrastar PPT, PCAP y oferta para criterios contractuales; no inventar resultados. | Vigente · AGENTS, CAM-192.8; [revisión de memoria](Revision-memoria-CAM-192.8.md) |
| DEC-024 | Automatización documental inicialmente informativa, permisos de lectura, sin commits ni despliegues automáticos. Protección obligatoria y cambios administrativos solo con autorización. | Implantada en rama de trabajo CAM-196.8; no obligatoria ni instalada en main |

## 6. Mantenimiento
Consultar este registro antes de intervenir. Añadir decisiones nuevas con su justificación y evidencia, marcar las sustituidas mediante referencias y mantener detalles específicos en la memoria de cada aplicación. No convertir una opción, un requisito futuro o una prioridad de auditoría en una decisión técnica implantada. No modificar código por el mero registro de una decisión.

## Complemento de contraste ETP — CAM-196.6.1 (15/12/2026)
Paleta propia verificada en :root de ETP e ETP-BETA en main 5383cf54: [memoria ETP, diseño](Aplicaciones/ETP/README.md#4-diseño-propio-del-portal). Completa el contraste pendiente de DEC-016, sin cambiar la decisión ni introducir colores nuevos. La tabla anterior conserva su corte histórico.

## Contraste de DEC-011 — CAM-196.6.3 (15/12/2026)
En main 5383cf54, la vista de intercambio EVA existe en PRO pero evaIntPayload130 lanza error explícito antes de generar payload; BETA contiene exportación etp-eva-summary con validación y confirmación. LAB es banco de almacenamiento, no motor EVA. La mención histórica de reserva a laboratorio (CAM-131) no autoriza promoción ni demuestra exportación LAB. Se conserva el bloqueo PRO y el criterio de contraste contractual; ver [memoria EVA](Aplicaciones/EVA/README.md). No se introduce nueva decisión funcional.

## Contraste DEC-013/014 — CAM-196.6.4 (15/12/2026)
App.tsx PRO conserva función Exchange157 con environment beta, pero no la renderiza; bundle PRO confirma vista informativa y restricción. BETA sí renderiza exportación consolidada. Precisión de AUD-15, no nueva decisión funcional. Conservar bloqueo PRO y correspondencia fuente/compilado; ver [memoria CMIS](Aplicaciones/CMIS/README.md). README técnicos CAM-144 se conservan como antecedentes.

## Contraste DEC-012 — CAM-196.6.5 (15/12/2026)
El núcleo GTC PRO/BETA en main 5383cf54 es idéntico por comparación textual; se preservan plantilla, reglas y claves. El adaptador histórico exportSCSP es distinto de etp-gtc-summary CAM-141, que PRO bloquea expresamente y BETA prepara con validación y confirmación. Ver [memoria GTC](Aplicaciones/GTC/README.md). No constituye nueva decisión contractual ni prueba de ejecución.

## Contraste de componentes comunes — CAM-196.6.6 (15/12/2026)
[Memoria de infraestructura común](Infraestructura-comun/README.md) complementa DEC-015–019/021. 11 CSS, referencias directas y fuentes compiladas CMIS diferenciadas; LAB local 0.1-dev.2, copia anterior única y conexión Microsoft 365 desactivada. No se introduce nueva decisión funcional. Cualquier ensayo de comunes debe evitar afectar PRO; AUD-25/26 requieren análisis y pruebas autorizadas.

## Evidencia DEC-024 — CAM-196.8 (15/12/2026)
[Workflow](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/.github/workflows/documentation-validation.yml) informativo, permisos de lectura, activación limitada. [Ejecución correcta](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49483931757) y limitaciones en DEPLOYMENT/SECURITY. No establece protección obligatoria ni autorización automática.

## Evidencia DEC-001/002/004 — CAM-196.9.1
Autorización expresa del propietario para tres entradas en main y posible Pages documental. [AGENTS vigente](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/main/AGENTS.md), [CLAUDE](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/main/CLAUDE.md) y [README](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/main/README.md), [commit](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/6b121a739f906fd60a82c767edb015055023709f). No se amplía autorización funcional ni se modifica DEC-024: validador en rama de trabajo. Las referencias previas a protocolo pendiente de publicar son históricas.

## DEC-025 — Continuidad mediante proyecto permanente Claude (15/12/2026)
Vigente para este proyecto: instrucciones permanentes y selección de fuentes de GitHub como configuración complementaria de AGENTS; recuperar contexto antes de intervenir. Justificación: reducir dependencia de prompts largos y conversaciones. Evidencia CAM-196.9.5, capturas del propietario; sincronización automática no verificada. GitHub en vivo prevalece sobre instantáneas; si no hay acceso actualizado, declarar limitación. No amplía permisos ni sustituye autorización.

## DEC-026 — Secuencia de trabajo temporal (15/12/2026)
Vigente por decisión del propietario: Decisión vigente del propietario: aplazar temporalmente revisión académica CAM-199/T-TFG-01 (no cancelada); preservar plazo académico y retomar con memoria definitiva cuando indique. Priorizar CAM-200.1, análisis de aislamiento de preferencias/favoritos ETP PRO/BETA sin modificar producción; primero lectura y comprobación de claves, compatibilidad y riesgos. CAM-200 a CAM-209 son identificadores propuestos/reservados en planificación, no actuaciones ejecutadas ni autorización de publicación. T-QA-01 sigue abierto. Antes de continuar, efectuar prueba de actualización de conocimiento en Claude sin sincronización manual; si no detecta cambio, sincronizar fuente documental y repetir. No regenerar instantáneas ETP por cada CAM.
Referencia: CAM-196.9.5 y hoja de ruta. No modifica plazos UOC ni entrega previa, ni aprueba automáticamente desarrollos o publicaciones.

## DEC-027 — Numeración de cambios por aplicación y entorno (18/12/2026)
Vigente por decisión del propietario: los cambios nuevos se identifican como CAM-APP-ENTORNO-NNN, con contador propio por aplicación y entorno (CAM-ETP-PRO-001, CAM-ETP-BETA-001, CAM-SCSP-PRO-001…); CAM-GEN-NNN para cambios transversales o documentales. Motivo: CAM-197.N agrupaba 294 registros bajo un mismo número y era difícil de leer. Los 476 registros anteriores conservan su identificador (DEC-005). Cada cambio de producción indica los de preproducción que incluye. Tras cada paso a producción, la preproducción pasa a la versión siguiente con dev.1 y el dev coincide con el contador del CAM de BETA. No hay línea cronológica global única; el orden entre aplicaciones se ve por la fecha. Último identificador antiguo: CAM-197.293. CAM-199 a CAM-209 de DEC-026 siguen siendo planificación reservada. Registro: CAM-GEN-001. No modifica main ni ninguna aplicación.

### DEC-027 · ampliación — Nomenclatura de versiones por entorno (18/12/2026)
Solo existen producción y preproducción (BETA). Producción: sin sufijo (3.61). BETA: número de la siguiente versión de producción con -beta.N (3.61-beta.1…), con N igual al contador del CAM de BETA. Candidata final: -rc.1 en BETA, solo cuando se enseña al propietario antes de pasar a producción, con el mismo contenido funcional que se publicará. Pruebas locales internas: -dev.N, nunca publicadas. Tras publicar, BETA arranca en la versión siguiente con -beta.1. Versiones antiguas con -dev: historial, sin renombrar. Limitación: cada app es un HTML editado a mano; producción se construye desde BETA cambiando textos de versión y comentarios, por lo que el RC es equivalente funcional, no idéntico byte a byte. Registro: CAM-GEN-002. No modifica main ni ninguna aplicación.
