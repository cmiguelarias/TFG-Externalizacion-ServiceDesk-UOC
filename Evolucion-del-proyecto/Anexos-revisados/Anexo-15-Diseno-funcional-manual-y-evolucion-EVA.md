# Planificación y gestión de la externalización de un Service Desk
## ANEXO 15 — Diseño funcional, manual de usuario y evolución de EVA

Carlos Miguel Arias · UOC · Curso 2026–2027 · Borrador 0.1 · 14/12/2026

### Línea base
EVA 2.0 beta: tres ofertas, 13 subcriterios en tres bloques, ponderaciones 49 técnica y 51 económica, umbral 24,5 y presupuesto de referencia 750.177,74 euros sin IVA, según el código original. Exportación CSV, JSON e impresión. Los valores iniciales A/B y las valoraciones técnicas son simulados; C tiene importe de referencia. No se acredita valoración oficial ni admisibilidad. Referencias PCAP apartado I, pp. 15–18 pendientes de contraste directo para futuras modificaciones.

### CAM-82
EVA 2.1-dev.1: entorno EVA-BETA, rama desarrollo-eva-2.1, guardado automático local mediante EVA-BETA-TFG-v1, recuperación al abrir, bloqueo si copia previa no válida, importación o restauración explícita. Producción sin modificar. Motor de cálculo original conservado. Validación de navegador pendiente. No existe sincronización centralizada.

### Evolución prevista
Navegación, cartera, ofertas y criterios configurables, justificaciones, evidencias, comparativa, informes, exportación y trazabilidad. Proteger caso TFG y contrastar documentación antes de alterar reglas de referencia.

Desarrollo: https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/f442491d7b450a5ef46b0c0adb573bf20a8a6048
Publicación beta: https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/5cf3ef5bb6ac2c0713d994fe74f857661f7ef3ca

### CAM-83 — EVA 2.1-dev.2
Panel ejecutivo ampliado con diferencia entre dos primeras ofertas puntuables, menor importe puntuable, mayor valoración técnica, margen por oferta respecto al umbral y diferencia con primera posición. Accesos directos a vistas y copia JSON; indicador de vista activa, foco visible y adaptación de presentación. Cálculo original idéntico por comparación textual, sin IDs estáticos duplicados; clave beta y producción intactas. No se modifican reglas de adjudicación. Pruebas de navegador pendientes.

### CAM-84 — EVA 2.1-dev.3
Cartera local de hasta 30 procedimientos, con 1–20 ofertas en procedimientos nuevos. Caso CESUS conserva tres ofertas. Migración de la evaluación anterior válida, copias individuales y de cartera, recuperación y comparativa dinámica. Producción sin modificar. Publicación beta: 9b81c55b701ae5709d9e28e44c698a866ab25a0a.

### CAM-85 — EVA 2.1-dev.4
Modelo personalizado por procedimiento: presupuesto, pesos técnico/económico, umbral, bloques y criterios, fórmula lineal de referencia o proporcional inversa como hipótesis académica. Escala 20–100 % conservada. Cambiar estructura o pesos requiere confirmación y reinicia valoraciones. CESUS conserva sus reglas. PCAP localizado con extracción de texto ilegible; no se atribuyen nuevas reglas al pliego. Publicación beta: f153aafd698055f16b0d211ecc8d34ca71f43006.

### CAM-86 — EVA 2.1-dev.5
Justificaciones y referencias por oferta y subcriterio, confirmación de revisión y estado documental, sensibilidad de precio y un subcriterio sin alterar datos guardados. No verifica evidencias automáticamente. Publicación beta: 5ddb731ef6ea2b6c53383082cc479baca00d3aff.

### CAM-87 — EVA 2.1-dev.6
Informes HTML completos e individuales, exportación CSV de resultados y justificaciones, cartera consolidada y hasta diez instantáneas voluntarias por procedimiento, recuperables mediante JSON. Historial local, no auditoría inmutable. Publicación beta: 028ba7d78db9129f47fd1724134970117953f7cd.

### CAM-88 — EVA 2.1-RC1
Refuerzo de recuperación del modelo CESUS, aviso sobre pérdida de justificaciones al cambiar criterios, seis casos de comprobación de cálculo disponibles desde la interfaz. Inspección estática sin identificadores duplicados y motor principal idéntico a dev.6. Valoración general favorable del usuario sobre dev.6, no ejecución formal de todos los casos. Desarrollo 1d7cb7bdf485801b5c4020658b76f8efc7daafcb; publicación beta 6bdd9d85382270125b6960659d708f63f5c0c112. Producción intacta; despliegue y pruebas funcionales RC1 pendientes.

### CAM-89 — EVA 3.0 BETA
Promoción autorizada por el usuario. Archivo EVA-2.0 idéntico al original (blob 74a282b6f7e02664206b5a588903a36a12727f94). Producción con clave EVA-PROD-PORTFOLIO-v1, separada de beta. La versión 2.0 no guardaba automáticamente; admite recuperación de copias JSON previas compatibles. RC1 permanece disponible. Commit archivo b7916a94e2762f62a48db023e02496db901502ec; promoción 7341c5e8841d0aa81a7585d76867db0d6c3c0d0c. Pruebas funcionales formales y comprobación de despliegue pendientes de confirmación.

## CAM-192.8 — Actualización documental del ecosistema (14/12/2026)
Borrador complementario; prevalece sobre referencias históricas de versión de este documento, sin sustituir el PDF original. Las versiones corresponden al código contrastado. Se mantienen los entornos académicos diferenciados y sus mecanismos de persistencia propios. Los estilos comunes, logotipos, etiquetas de entorno y navegación no representan cambios en las reglas contractuales ni sincronización automática. La aceptación visual y funcional en navegador sigue pendiente; no se acredita conformidad WCAG. El último despliegue de consolidación ETP estaba en curso al consultar Actions.

EVA: producción 3.1, preproducción 3.1-dev.9. La cabecera distingue ambos entornos; el menú Ecosistema ETP ofrece acceso al portal correspondiente. Las mejoras de estilo no modifican por sí mismas los criterios PCAP, la ponderación ni el motor de valoración. Se mantienen las limitaciones académicas y las copias locales. La regresión automatizada no equivale a aprobación de ofertas; deben verificarse casos de cálculo, navegación y recuperación en navegador.

[CAM-194](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/e753cf16de7ecc9e794ab62cf0478934bbc28312) · [CAM-192.2](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/faf9552f88acf1d665fcebbe96a17d66a7584e95) · [CI de producción](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400137892) · [Pages de producción](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400266279) · [ETP-BETA anterior](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400917913) · [Consolidación ETP](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/25268725f64ac377bcaaeaaff0b4e6b42bd96634).

## Nota de vigencia — CAM-196.6.3 (15/12/2026)
Consultar [memoria específica EVA](../Aplicaciones/EVA/README.md) para estado actual: PRO 3.1, BETA 3.1-dev.9, LAB 0.1-dev.2. El motor y límites documentados proceden del código; no constituyen nuevo contraste PCAP/PPT/oferta. BETA dispone de exportación ETP v1; PRO la bloquea expresamente. LAB es banco de almacenamiento. Los seis casos de cálculo y la regresión EVA-P01–08 quedan pendientes de ejecución real en versión vigente. Se conserva el borrador histórico sin alterar documentos originales.
