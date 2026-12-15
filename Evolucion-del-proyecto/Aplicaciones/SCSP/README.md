# SCSP — Memoria técnica, funcional y continuidad específica

**Corte:** 15/12/2026 · CAM-196.6.2 · [main 5383cf54](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/5383cf54eee7c218f5c4e369cacaf503662b8a8b). Ficha operativa común PRO/BETA/LAB. Inventario estático, no aceptación funcional ni evidencia contractual.

## 1. Entrada y fuentes de referencia
Consultar [AGENTS.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/AGENTS.md), [STATUS](../../STATUS.md), [HANDOFF global](../../HANDOFF.md), [DECISIONS](../../DECISIONS.md), [hoja de ruta](../../Hoja-de-ruta.md), [maestro CAM](../../Registro-maestro-de-cambios.csv) y [CHANGELOG](../../CHANGELOG.md). Reutilizar [manual propuesto Anexo 13](../../Anexos-revisados/Anexo-13-Diseno-funcional-manual-y-evolucion-SCSP.md), [acta SCSP 7](../../Plan-de-pruebas-y-acta-validacion-SCSP-7.md) y [plan SCSP 6](../../Pruebas-y-validaciones/Plan-de-validacion-SCSP-6.0.md). Esta ficha cubre instrucciones específicas, estado, diseño, tareas y HANDOFF; no duplicar los manuales ni el histórico.

## 2. Alcance y entornos
Sistema de Control y Seguimiento del Proyecto: planificación, controles CTL, supervisión de obligaciones, entregables, gobernanza, riesgos, recursos y evidencias. No sustituye a CMIS en medición operativa ni al responsable del contrato en decisiones formales. No acredita ejecución contractual ni implantación corporativa.

| Entorno | Versión visible | Fuente | Acceso |
| --- | --- | --- | --- |
| PRO | 7.2.1 | [SCSP/index.html](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/SCSP/index.html) | [Abrir](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/SCSP/) |
| BETA | 7.2-dev.2 | [SCSP-BETA/index.html](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/SCSP-BETA/index.html) | [Abrir](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/SCSP-BETA/) |
| LAB | 0.1-dev.2 | [SCSP-LAB/index.html](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/SCSP-LAB/index.html) | [Abrir](https://cmiguelarias.github.io/TFG-Externalizacion-ServiceDesk-UOC/SCSP-LAB/) |

PRO/BETA son HTML/CSS/JavaScript estático en Pages. LAB es banco de pruebas de persistencia, no réplica funcional. Conservar SCSP-5.1 y SCSP-6.0 históricos: SCSP-6.0 conserva registro y claves base de PRO; consultar sin editar datos. SCSP-5.1 usa clave scsp-tfg-v5; no migrarla automáticamente.

## 3. Inventario funcional contrastado
La navegación principal de PRO y BETA contiene las mismas 21 entradas (las pestañas internas de fichas no se cuentan).

| Ámbito | Vistas de navegación compartidas |
| --- | --- |
| Dirección y cartera | Panel ejecutivo; Proyectos y contratos; Alertas y agenda |
| Planificación y control | Registro maestro; Cronograma e hitos; Hito de transferencia; Gestión de cambios |
| Gobernanza y calidad | Entregables y aprobaciones; Comités y acuerdos; Riesgos e incumplimientos; Acciones correctivas; Desviaciones y vencimientos |
| Contrato y recursos | Obligaciones contractuales; Gestión económica; Recursos y competencias |
| Evidencias e información | Centro de evidencias; Informes avanzados; Informes y búsqueda global |
| Administración | Intercambio de datos; Copias y validación; Preferencias |

Conservar CTL, requisitos, evidencias, revisión, históricos y estados independientes. No transformar una medición en aprobación automática ni modificar reglas contractuales, catálogos, fórmulas o umbrales sin contraste PPT/PCAP/oferta y autorización. El manual describe los modelos CESUS y genérico; no confundir catálogos opcionales con registros ejecutados.

### Diferencias de entornos comprobadas
- PRO: cmisPanel95 presenta CMIS como herramienta especializada, declara incorporación consolidada pendiente, enlaza a Figma histórico y deshabilita cmisFile95 para importación de mediciones. Conserva históricos del contrato y cartera.
- BETA: cmisPanel95 muestra «CMIS · Resultados consolidados», enlace CMIS-BETA, importación de resumen JSON, vista previa e histórico local exportable. No recalcula mediciones ni valida obligaciones, controles o penalizaciones. cmisKey157 y validadores son específicos de BETA.
- Ambas fuentes contienen validateEva93 y validateGtc94 con comprobación environment==='beta'; el acta histórica CAM-109 describía adaptadores PRO con environment=production. No asumir que esta discrepancia implica aceptación real de importación en PRO: verificar flujo efectivo, formatos de emisores, destino y confirmación con datos ficticios antes de corregir.
- LAB: formulario ficticio, exportación/importación JSON LAB, fusión por ID y recuperación de versión anterior. Sin Entra/Graph; no contiene las 21 vistas de negocio.

## 4. Identidad visual
Variables --app-* contrastadas en ambas fuentes: primario #087b78, oscuro #065b59, suave #dff2ef. Logo propio embebido; navegación lateral jerárquica, preferencias locales y favoritos (máximo 8 según código), cabecera de entorno/versiones, área de trabajo ampliable. Mantener semáforos y estados funcionales. [UI-Common](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/UI-Common/README.md) proporciona environment, header, sidebar, buttons, forms, preferences, tables, indicators, dialogs, data-actions y accessibility; LAB usa estilo LAB-Common y environment.css. Pruebas visuales y accesibilidad pendientes.

## 5. Datos e integraciones
Fuente única de inventario [DATA_MODEL](../../DATA_MODEL.md), apartado SCSP. [ARCHITECTURE](../../ARCHITECTURE.md) describe dependencias.
- Siete bloques de proyecto: controles, plan, entregables, reuniones, riesgos, recursos, contrato; registro de cartera adicional. CESUS PRO conserva claves históricas sin prefijo extra; otros proyectos PRO usan scsp-v6-project:<id>:<base>. BETA usa scsp-beta-v7:project:<id>:<base>, registro y preferencias propios. Separación de claves no es frontera de seguridad.
- fullKeys66 y serializeFull66 abarcan los siete bloques; restoreFull66 intenta revertir escrituras realizadas ante error. El histórico consolidado CMIS de BETA usa SCSP-BETA:cmis-consolidated-v1:<pjId>, adicional a esos siete bloques. No asumir que una copia integral de siete bloques incluye ese histórico, ni que todas las exportaciones cubren todas las claves: comprobar procedimiento de exportación/recuperación específico y preservar histórico adicional.
- Mantener modelos, IDs, estados, dependencias, línea base de cronograma, datos observados frente a aplicables y evidencias referenciadas. No borrar ni cambiar claves; no utilizar archivos históricos con datos PRO.
- Intercambio manual EVA/GTC/CMIS: [CAM-96](../../Integracion/Estándar-intercambio-ETP-v1.md); validar esquema, entorno, proyecto, vista previa y confirmación. Resúmenes no son copias integrales; no afirmar integración extremo a extremo.
- SharePoint/Entra/Graph [CAM-97](../../Integracion/Diseno-persistencia-SharePoint-CAM-97.md) permanece propuesta no conectada. No subir datos privados al repositorio público.

## 6. Evolución y decisiones específicas
Consultar CAM por producto SCSP. Hitos: CAM-47–60 (6.0, controles, siete bloques, cartera, copias, intercambio); CAM-62–64 (propuestas históricas, no pruebas superadas); CAM-99–109 (aislamiento de claves BETA, panel multiproyecto, economía, cambios, cronograma, alertas, evidencias e informes, promoción 7.0); CAM-110–119 (navegación, preferencias, favoritos, optimización, separación CMIS, publicación 7.2.1); CAM-157/159 (consolidado CMIS según alcance); CAM-192.2/194 (interfaz y entornos). Criterios DEC-004/005/007/010/014/016–021. No reinterpretar decisiones ni promover diferencias de BETA por defecto.

## 7. Pruebas y recuperación
[Acta 7](../../Plan-de-pruebas-y-acta-validacion-SCSP-7.md) documenta comprobación estática e iniciativas aisladas históricas; P01–P15 sin aceptación individual completa. [Plan 6](../../Pruebas-y-validaciones/Plan-de-validacion-SCSP-6.0.md) conserva VAL-SCSP-01–14 como antecedentes, incluidos bloqueos históricos. No considerar cantidades de pruebas simuladas como resultados reales actuales. Priorizar navegación 21 vistas, aislamiento por proyecto y entorno, controles y evidencias, cronograma y dependencias, cartera, economía/cambios, importación/exportación, integridad de copias, accesibilidad y errores de almacenamiento; añadir pruebas de histórico CMIS BETA y de diferencias de validadores de entorno. No ejecutadas en esta actuación. [Pages 49402113419](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49402113419) confirma último despliegue conjunto, no aceptación SCSP.
[DEPLOYMENT](../../DEPLOYMENT.md) y [SECURITY](../../SECURITY.md): copia compatible autorizada, pruebas ficticias en perfil aislado, reversión selectiva de código con autorización y recuperación separada de datos. No editar SCSP-6.0 histórico sobre perfil de PRO.

## 8. Incidencias y tareas abiertas
- AUD-19: título HTML PRO «SCSP 7.2.1 BETA · Producción académica | Control del proyecto» frente a cabecera PRO 7.2.1. Revisar metadatos con autorización.
- AUD-20: discrepancia de etiquetas beta en validadores EVA/GTC PRO respecto al acta CAM-109; enlace CMIS PRO aún Figma. Verificar exposición efectiva, compatibilidad y destino antes de corregir. No importar pruebas en PRO.
- AUD-21: comprobar cobertura del histórico CMIS BETA en copias/recuperación; clave adicional fuera de fullKeys66. No afirmar pérdida de datos: revisar todos los exportadores y probar recuperación.
- T-QA-01: aceptación manual pendiente. Consultar STATUS y hoja de ruta. No reabrir CAM históricos ni corregir código durante esta fase.

## 9. HANDOFF específico SCSP
Fecha 15/12/2026; última tarea CAM-196.6.2: memoria específica, contextualización Anexo 13 y planes 6/7. Versiones sin cambios. Fuentes fijadas a main 5383cf54; blobs PRO 6943e9a09439bd5da644386ee0ad2d47fc8d3267, BETA fbd31905a3120933c1eba21291f7a8b43f92ab97, LAB 5b79e8a6178fb5993d7a7cb255f805e32841b110. Lectura estática, sin acceso a datos privados ni pruebas nuevas. Próximas tareas SCSP: analizar AUD-19–21 y pruebas según autorización; siguiente global CAM-196.6.3 memoria EVA. Actualizar HANDOFF específico tras intervención significativa y referenciar CAM, commits y pruebas.
