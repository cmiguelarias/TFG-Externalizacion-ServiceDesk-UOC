# Planificación y gestión de la externalización de un Service Desk
## ANEXO 13 — Diseño funcional, manual de usuario y evolución del SCSP

**Carlos Miguel Arias · Grado en Ingeniería Informática · Itinerario de Sistemas de Información · Área de Gestión de Proyectos · Curso 2026–2027**

**Revisión 0.1 · 14/12/2026 · BORRADOR DE EVOLUCIÓN EN PREPRODUCCIÓN**

Documento complementario propuesto a los apartados 5.9.6 y 5.9.7 y al capítulo 7 de la memoria. No forma parte de la entrega original ni modifica su Anexo 12.

## 1. Objeto y alcance
El Sistema de Control y Seguimiento del Proyecto (SCSP) relaciona la planificación con la verificación de actividades, obligaciones y evidencias. La evolución posterior a la línea base amplía la supervisión del jefe de proyecto mediante registros de entregables, gobernanza, riesgos, recursos, mediciones, informes y cartera. El diseño mantiene la independencia de los procesos de contratación y de las decisiones formales del responsable del contrato. No es una implantación corporativa ni una aceptación contractual.

## 2. Evolución y control de versiones
La línea base 5.1 beta permanece accesible en una copia idéntica. La versión 6.0 reúne nueve incrementos de desarrollo, publicados en la ruta principal mediante autorización expresa. La preproducción sigue disponible en SCSP-BETA. El registro CAM-47 a CAM-64 continúa los 46 registros del Anexo 12, sin renumerarlos. Los cambios CAM-62 a CAM-64 constituyen trabajos pendientes, no funcionalidades ejecutadas. El intercambio CMIS (CAM-59) es parcial.

| Entorno | Versión | Acceso |
| --- | --- | --- |
| Producción académica | 6.0 | [SCSP](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/SCSP/) |
| Preproducción | 6.0-dev.9 | [SCSP-BETA](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/SCSP-BETA/) |
| Línea base archivada | 5.1 beta | [SCSP-5.1](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/SCSP-5.1/) |

## 3. Arquitectura funcional y tecnológica
Aplicación web autónoma HTML/CSS/JavaScript, publicada mediante GitHub Pages. No dispone de servidor de aplicación, API corporativa, autenticación ni base de datos centralizada. El navegador conserva los registros en localStorage. La cartera identifica el proyecto activo y utiliza siete bloques de datos separados por proyecto; el proyecto CESUS conserva las claves de 6.0 anteriores. La lógica de cálculo, presentación y validación se ejecuta en cliente. La separación por proyecto no equivale a aislamiento de seguridad entre usuarios.

## 4. Módulos funcionales y trazabilidad

| Módulo | Finalidad / utilización | Referencia |
| --- | --- | --- |
| Panel ejecutivo | Consultar indicadores de avance, alertas y situación actual por ámbito; acceder a los registros. | 5.9.6 · A10 |
| Registro maestro | Filtrar CTL, abrir ficha, completar criterios y evidencias, guardar y validar conforme a condiciones. | 5.9.6 · A01 |
| Cronograma e hitos | Consultar Gantt y dependencias; importar planificación compatible y relacionar controles. | 1.5.2; 5.8 · A01 |
| Hito de transferencia | Revisar controles vinculados al hito y evidencias de aceptación; no sustituye actas. | 5.8.1 · A01 |
| Desviaciones y vencimientos | Identificar estados y plazos que requieren atención. | 5.9.6 |
| Acciones correctivas | Registrar acciones, responsables, plazos y verificación; relacionarlas con CTL. | 5.9.5–5.9.6 |
| Entregables y aprobaciones | Registrar documentos, revisiones, subsanaciones y aceptación independiente. | 5.8.1; 5.8.4 |
| Comités y acuerdos | Planificar reuniones, documentar actas y acuerdos y supervisar plazos. | 5.5 · A05 |
| Riesgos e incumplimientos | Cargar catálogo opcional, evaluar exposición y registrar NC o desviaciones. | 5.9.1–5.9.5 · A09 |
| Recursos y competencias | Comprobar perfiles, niveles C0–C4, autorización, formación y transferencia. | 5.4.5; 5.7 · A04 |
| Contrato y ANS | Registrar obligaciones y datos de medición; conservar observado, aplicable y revisión. | 5.6 · A06 |
| Informes y búsqueda global | Consultar agenda, decisiones, búsquedas, informes HTML y CSV. | 5.9.6 · A10 |
| Proyectos y contratos | Crear, abrir, duplicar, archivar y exportar proyectos y cartera. | Evolución CAM-57 |
| Intercambio GTC / CMIS | Importar cobertura semanal y preparar mediciones mensuales por ficheros. | 5.4.3.1; 5.6 · A04/A06 |

La línea base incorpora 99 CTL y 74 elementos de planificación. Los catálogos opcionales de 21 riesgos, nueve entregables y ocho obligaciones no son registros de ejecución ni se consideran cumplidos al cargarlos. La matriz CESUS comprende 27 ámbitos y 12 técnicos, con 261 evaluaciones aplicables y el CGP separado. El catálogo de medición contiene 57 elementos: 20 ANS, 6 OLA y 31 KPI.

## 5. Modelo de datos y almacenamiento
| Bloque | Contenido |
| --- | --- |
| Controles | CTL, criterios, evidencias referenciadas, validaciones, histórico, acciones |
| Planificación | Tareas, hitos, dependencias, vínculos y origen del cronograma |
| Entregables | Documentos, versiones, revisión y aprobación |
| Gobernanza | Comités, reuniones y acuerdos |
| Riesgos | Riesgos, desviaciones y no conformidades |
| Recursos | Perfiles, competencias, permisos acreditados, formación y transferencia |
| Contrato | Obligaciones, mediciones y revisiones GTC/CMIS |

El registro de cartera es adicional a los siete bloques. Las referencias a evidencias no constituyen una biblioteca documental. No se transmiten automáticamente datos a GitHub al guardar. Los JSON incorporan identificadores de proyecto y esquema para verificar compatibilidad.

## 6. Gestión de proyectos y contratos
El proyecto inicial CESUS conserva el modelo académico, con prestación de referencia del 01/01/2027 al 31/12/2028 y posible prórroga condicionada de doce meses. La transición de diciembre de 2026 permanece en el cronograma; las fechas de ficha no redefinen el plazo contractual. La cifra de 628.000 € sin IVA es referencia de adjudicación, no ejecución presupuestaria. Se pueden crear proyectos genéricos vacíos, reutilizar CTL sin históricos, partir del modelo CESUS o duplicar registros con confirmación. Los catálogos fijos de competencias y ANS no se aplican al genérico. Archivar no borra información; la importación de cartera crea copias nuevas y no sustituye existentes.

## 7. Manual de usuario: ciclo de trabajo
1. Abrir la aplicación y comprobar el proyecto activo en el selector. Realizar una copia antes de cambios de versión o pruebas.
2. En Registro maestro, elegir un control, completar criterios, referenciar evidencias y registrar acciones si procede. La validación exige requisitos y evidencias; no deriva de una medición aislada.
3. En Cronograma e hitos, revisar tareas, dependencias y controles asociados. Para el hito de transferencia, contrastar las actas de las partes y las actuaciones pendientes.
4. En Entregables y aprobaciones, cargar el catálogo opcional o crear fichas. Registrar la revisión, subsanación y aprobación con referencias. En Comités y acuerdos, documentar decisiones, responsables, plazos y seguimiento.
5. En Riesgos e incumplimientos, registrar valoración, tratamiento, revisión y evidencia. Diferenciar desviación, no conformidad y eventual incumplimiento contractual; este último exige decisión formal.
6. En Recursos y competencias, seleccionar persona y ámbito. Distinguir C0 evaluado de ausencia de evaluación. Registrar evidencia, evaluador, fecha y autorización independiente. La sustitución archiva el resultado anterior y reinicia competencias y permisos del sustituto.
7. En Contrato y ANS, seleccionar mes, registrar numerador y denominador o dato directo, revisar la muestra y aportar evidencia. Conservar resultado observado y, si existe acuerdo documentado, resultado ajustado. Una muestra no medible validada puede asignar el objetivo ANS sin declarar cumplimiento observado. OLA/KPI sin umbral agregado no generan conformidad automática. El P3 de peticiones conserva interpretación provisional ≥90 %; contrastar con el responsable del contrato. No aplicar penalizaciones automáticas.
8. En Informes y búsqueda global, seleccionar periodo y alcance. Consultar agenda, decisiones y exportar informe HTML imprimible o CSV. Los estados son actuales, no un cierre histórico reconstruido.
9. Finalizar con una copia JSON de proyecto o cartera. Guardarla fuera del navegador en ubicación autorizada.

## 8. Intercambio GTC y CMIS
GTC conserva su autonomía. Seleccionar semana, descargar su copia JSON, importar en Intercambio GTC/CMIS y revisar el resumen recalculado con el núcleo GTC. Confirmar para guardar la revisión y utilizar su identificador como referencia. No se conserva el cuadrante individual ni se acredita asistencia efectiva. Para CMIS, descargar plantilla de entrada para el mes, completar numeradores/denominadores y evidencia, revisar la vista previa y confirmar únicamente como borradores pendientes. Los conflictos no sobrescriben resultados. Exportar resultados JSON o CSV desde SCSP. El formato es propuesto; no se dispone del código fuente o exportación nativa verificada de CMIS y no hay integración automática con CMIS ni GLPI.

## 9. Seguridad, persistencia y recuperación
Usar solo datos académicos o ficticios; no introducir información personal, reservada, credenciales ni datos de producción de la organización. Cerrar el navegador conserva los datos normalmente, pero el borrado del sitio, el cambio de perfil, el modo privado o el cambio de ordenador pueden impedir recuperarlos. La copia JSON es necesaria para trasladar datos.
Desde Informes y búsqueda global, descargar la copia integral del proyecto. Desde Proyectos y contratos, descargar la copia integral de cartera. Restaurar el proyecto correspondiente tras comprobar el ID y confirmar. La copia de cartera se importa como nuevos proyectos. Conservar una copia anterior y probar recuperación. La validación y reversión ante errores de escritura son mecanismos del cliente, no garantía de respaldo corporativo.

**Advertencia de entorno:** SCSP y SCSP-BETA comparten las claves 6.0 en el mismo origen GitHub Pages. Antes de probar cambios nuevos, ejecutar CAM-63 y verificar el aislamiento; no borrar localStorage ni experimentar con datos de producción. La versión 5.1 conserva su espacio anterior, pero sus datos no se migran automáticamente a 6.0.

## 10. Validación y aceptación
Los commits y el despliegue de 6.0 se verifican en GitHub. Los recuentos de pruebas simuladas comunicados durante el desarrollo son evidencia declarada, sin acta reproducible adjunta. No se ha acreditado la validación completa en navegador, accesibilidad, concurrencia, seguridad o uso real. El plan de pruebas complementario define casos, resultados esperados y criterios de aceptación; ejecutar con datos ficticios en un entorno aislado. No se considera versión candidata RC1 ni se declara aptitud profesional hasta documentar y aprobar los resultados.

## 11. Gestión de cambios y documentación
Cada cambio requiere identificación CAM, solicitud, motivación, alcance, autorización, versión, commit, resultado de pruebas, impacto documental y plan de reversión. Actualizar el registro maestro y CHANGELOG durante el desarrollo. Diferenciar publicado, parcial, pendiente y borrador documental. Las revisiones de anexos se proponen en esta rama y solo se consolidan tras aprobación; conservar la memoria original, los doce anexos, ETP y las demás aplicaciones. Consultar las adendas A10/A12 y la hoja de ruta. No transformar resultados académicos en hechos contractuales.

## 12. Propuesta de integración SharePoint (no desarrollada)
El piloto 6.1 se plantea en un sitio privado autorizado de SharePoint Online, con una aplicación SPFx y autenticación Entra ID. Primer alcance: almacenamiento centralizado de los siete bloques JSON en una biblioteca con versionado, comprobación de permisos, ETags y prueba de acceso desde dos equipos. La migración a listas normalizadas y biblioteca de evidencias es una fase posterior. No se han creado sitio, registro de aplicación, permisos, paquete SPFx ni conexión. Exigir autorización de la organización, evaluación de seguridad, segregación de entornos, recuperación, pruebas y control de concurrencia antes de uso real.

## 13. Hoja de ruta
Prioridad 1: aislamiento de almacenamiento beta/producción (CAM-63) y prueba de restauración. Prioridad 2: estabilización y pruebas funcionales en navegador (CAM-64). Prioridad 3: piloto privado de SharePoint (CAM-62) tras autorización. Después, configuración genérica de recursos/ANS y eventual adaptación CMIS, sujetas a nueva solicitud. Las fechas y responsables se definirán en la planificación del desarrollo, sin imputarlos al contrato original.

## 14. Fuentes y referencias
- [Anexo 10 original](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/27344e225f14f034ae7a42344b82ab974bb40ad7/Anexos/Anexo-10-Ecosistema-tecnologico-herramientas-y-control-de-versiones-del-proyecto.pdf), §§5, 8, 9 y 10.
- [Anexo 12 original](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/27344e225f14f034ae7a42344b82ab974bb40ad7/Anexos/Anexo-12-Registro-de-cambios-consolidado-del-proyecto.pdf), CAM-01–CAM-46.
- Anexos 01, 04, 05, 06, 08 y 09; referencias de modelo de gestión en el TFG. Los documentos contractuales prevalecen para las obligaciones aplicables.
- [Código 6.0 publicado](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/b72d280e725babb2b1990bef0d4efd170aad93b6/SCSP/index.html), [código beta](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/6ddafd306fe151480ada102c378f82279e325f5e/SCSP/index.html) y [despliegue de producción](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49260841492).
- Registro maestro de evolución, CHANGELOG, adendas y plan de validación de esta carpeta.

## 15. Segunda evolución SCSP 7.0 (CAM-99 a CAM-108)
- CAM-99 · 7.0-dev.1: Aislamiento de claves sin migración automática. [Código](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/4db60115d3d35fd7db8c50a1a0267c78871363ee).
- CAM-100 · 7.0-dev.2: Panel ejecutivo multiproyecto. [Código](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/d1ed8bd3691adf28cd88fafac3a9f06278f74b9e).
- CAM-101 · 7.0-dev.3: Gestión económica mensual y anual. [Código](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/31097b71abc2a7e091427da78d89e9e74f8d31e7).
- CAM-102 · 7.0-dev.4: Gestión de cambios y transiciones. [Código](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/26f3b00b2f0d4fb2995db0dc9be93305645b10eb).
- CAM-103 · 7.0-dev.5: Dependencias y seguimiento temporal. [Código](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/5b0f4a117a7a88ce12a290aecdcd83d17e65f7ba).
- CAM-104 · 7.0-dev.6: Alertas y agenda local. [Código](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/a1e54e33ba71dae7f50ed17c53d8a21781b37144).
- CAM-105 · 7.0-dev.7: Registro de evidencias y asociaciones. [Código](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/144ccfc78c616b595bb92cda989f393f8df40326).
- CAM-106 · 7.0-dev.8: Índice de intercambios y metadatos CMIS. [Código](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/7360abc76b2418eb330883a5c532df31ee73f9f8).
- CAM-107 · 7.0-dev.9: Nueve informes HTML imprimibles. [Código](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/0fffd037a9331c369b01a6bbeb7addbd6ac0f12d).
- CAM-108 · 7.0-RC1: Estabilización y comprobaciones aisladas. [Código](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/a81d9de7f2742a111daba8b63a3fc134d6786917).

El espacio beta usa prefijo scsp-beta-v7 y no migra automáticamente datos antiguos. Las nuevas extensiones económicas, cambios, seguimiento y evidencias se guardan en el bloque contractual de la copia integral. Los informes son fotografías actuales. No hay sincronización automática ni conexión SharePoint; CMIS nativo pendiente. Los nuevos campos no certifican obligaciones. Pruebas aisladas: 10 correctas, 1 pendiente por ausencia de API URL. Pruebas funcionales y despliegue pendientes. La memoria y anexos originales no se modifican. Consultar plan de validación RC1.

## CAM-109 — Promoción SCSP 7.0 BETA (14/12/2026)
Código de producción: https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/6b10ffc70f5b6da2cbd168c9889aa5211e0ef5b6. Archivo histórico exacto SCSP 6.0: https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/673910cd5fcce580e0cb65cc794128947d6fdf9e. Se conservan las claves anteriores de producción; no se copian datos de beta. El archivo histórico comparte las claves de producción y solo debe consultarse, no editarse. Beta conserva su código RC1 y sus claves independientes. Los nuevos adaptadores identificados exigen environment=production; los emisores ampliados EVA/GTC en producción quedan pendientes de promoción; CMIS nativo sigue pendiente. Los importadores nativos anteriores se conservan. Sintaxis JS de producción compilada correctamente; pruebas funcionales P01–P15 no acreditadas, despliegue Pages #198 en curso en la última consulta. Publicación de código autorizada mediante continuación del usuario; no equivale a aceptación formal. Se recomienda exportar copia integral antes de editar. La recuperación de datos depende de las claves y navegador originales; no se ha verificado con datos reales.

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

## CAM-192.8 — Actualización documental del ecosistema (14/12/2026)
Borrador complementario; prevalece sobre referencias históricas de versión de este documento, sin sustituir el PDF original. Las versiones corresponden al código contrastado. Se mantienen los entornos académicos diferenciados y sus mecanismos de persistencia propios. Los estilos comunes, logotipos, etiquetas de entorno y navegación no representan cambios en las reglas contractuales ni sincronización automática. La aceptación visual y funcional en navegador sigue pendiente; no se acredita conformidad WCAG. El último despliegue de consolidación ETP estaba en curso al consultar Actions.

SCSP: producción 7.2.1, preproducción 7.2-dev.2; línea base 5.1 conservada. El usuario identifica el entorno en la cabecera y utiliza el menú Ecosistema ETP para acceder al portal correspondiente. La actuación transversal afecta a la presentación, no acredita nuevos controles contractuales ni cambios en cálculos. Las pruebas manuales de vistas, persistencia, importación y exportación deben documentarse individualmente.

[CAM-194](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/e753cf16de7ecc9e794ab62cf0478934bbc28312) · [CAM-192.2](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/faf9552f88acf1d665fcebbe96a17d66a7584e95) · [CI de producción](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400137892) · [Pages de producción](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400266279) · [ETP-BETA anterior](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400917913) · [Consolidación ETP](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/25268725f64ac377bcaaeaaff0b4e6b42bd96634).

## Nota de vigencia — CAM-196.6.2 (15/12/2026)
Consultar [memoria específica SCSP](../Aplicaciones/SCSP/README.md) para estado actual: PRO 7.2.1, BETA 7.2-dev.2, LAB 0.1-dev.2. La separación funcional de CMIS se conserva; BETA incorpora histórico consolidado separado, PRO mantiene incorporación pendiente. Las referencias históricas a versiones, claves y pruebas no describen necesariamente el código vigente. No se acredita aceptación funcional, integración extremo a extremo ni aislamiento probado. No se altera el contenido académico original.
