# Planificación y gestión de la externalización de un Service Desk
## ANEXO 14 — Diseño funcional, manual de usuario y evolución del ETP

**Carlos Miguel Arias · Grado en Ingeniería Informática · UOC · Curso 2026–2027**

**Revisión 0.1 · 14/12/2026 · Borrador de evolución**

### 1. Objetivo y alcance
ETP centraliza la navegación a aplicaciones y entregables del TFG. No sincroniza datos, no sustituye GLPI ni constituye una implantación corporativa. Complementa los anexos 10 y 12 sin sustituir la entrega original.

### 2. Arquitectura y versiones
Portal estático HTML/CSS/JavaScript en GitHub Pages. Producción: ETP 2.1 BETA en ETP/index.html; línea base 2.0 archivada en ETP-2.0/index.html; preproducción 2.1-dev.2 en ETP-BETA y rama desarrollo-etp-2.1. Las aplicaciones conservan sus propios datos.

### 3. Funcionalidades y manual
Inicio: panel de cifras y accesos rápidos. Aplicaciones: acceso a SCSP, EVA, GTC y CMIS. Biblioteca: categorías, búsqueda, visualización y descarga de recursos. Versiones y evolución: accesos diferenciados a SCSP y documentación de cambios. El inventario de referencia comprende 70 recursos, 12 anexos, cuatro aplicaciones y cinco logotipos. Los documentos de evolución son borradores separados del catálogo original.

### 4. Evolución y trazabilidad
CAM-66: entorno beta y actualización de catálogo. CAM-67: rediseño visual, navegación, tarjetas y adaptación móvil. CAM-68: promoción autorizada a producción académica, conservación de línea base y documentación. [Commit de publicación](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/6fcd6a3de707466cfceb3805d228db89be3cc3ab). Consultar registro maestro y CHANGELOG.

### 5. Validación y reversión
Constan 15 comprobaciones simuladas previas; no equivalen a aceptación real. Pendiente verificar despliegue Pages, navegación, enlaces, descargas, accesibilidad y visualización móvil en navegador. Reversión: recuperar ETP/index.html desde ETP-2.0/index.html o el commit anterior, sin alterar otras aplicaciones ni anexos. SCSP beta comparte claves locales con producción: evitar pruebas sobre datos reales.

### 6. Hoja de ruta
Biblioteca avanzada, mapa del ecosistema, metadatos de versiones y pruebas reales, sujetos a autorización. SharePoint no desarrollado.

### 7. Impacto documental
Propuesta de actualización de los anexos 10 y 12 y revisión de referencias de la memoria (especialmente 5.9.7 y conclusiones, previa comprobación). Anexo 14 propuesto, no aprobado ni incorporado a la entrega original.

## 8. Evolución 2.1-dev.3 — CAM-69
Biblioteca avanzada en preproducción: 70 recursos originales más dos borradores (Anexos 13 y 14), categoría Evolución, filtros por fase orientativa, apartado y estado, ordenación, lista/tarjetas y fichas. Acciones de copia de visor, descarga y texto Word; favoritos locales y exportación CSV filtrada; comprobación individual HTTP HEAD del archivo, no del visor. Historial por documento pendiente. Producción 2.1 BETA intacta. Pruebas reales y aceptación pendientes; no se acredita cumplimiento contractual.

## 9. Evolución 2.1-dev.4 — CAM-70
Mapa interactivo en preproducción con perspectivas de aplicaciones, ciclo de vida y relaciones. ETP centraliza accesos; EVA apoya contratación; GTC recursos y cobertura; CMIS indicadores; SCSP control transversal. Cada selección enlaza referencias y entregables asociados. Se distingue navegación común de importación de copias GTC y adaptación nativa CMIS pendiente. Las fases y referencias complementarias son orientativas, no sustituyen cronograma ni memoria. Producción y anexos originales intactos; validación en navegador pendiente.

## 10. Evolución 2.1-dev.5 — CAM-71
Centro de versiones y evolución documental: consulta de solo lectura del registro maestro CSV en GitHub con actualización manual y respaldo incorporado hasta CAM-70. Filtros por producto, estado y texto, ficha con impacto en memoria y anexos, referencias a commits, copia de resumen y exportación CSV. Marcas personales de revisión persistentes únicamente en el navegador; no equivalen a aprobación ni escritura en GitHub. Producción y anexos originales intactos. Validación real pendiente antes de RC1.

## 11. Estabilización — CAM-72
RC1 en preproducción, respaldo CAM-71 actualizado y fase AS-IS seleccionable. Revisión estructural favorable (70 recursos, 2 borradores, 5 logotipos, CSV de 25 CAM); usuario comunica funcionamiento favorable de dev.5. Consultar plan de pruebas y acta parcial ETP. Pruebas reales de RC1 y promoción pendientes.

## 12. Publicación de ETP 3.0 BETA — CAM-73
Promoción autorizada de RC1 a producción académica, con etiquetas de entorno adaptadas y respaldo CAM-72. Versiones 2.0 y 2.1 archivadas; RC1 conservada. Las cinco mejoras funcionales quedan incorporadas en código. La valoración general favorable de dev.5 no sustituye las pruebas individuales P08–P16; pendientes evidencias y verificación de Pages. El anexo permanece en borrador de evolución, sin alterar la entrega original.

## CAM-192.8 — Actualización documental del ecosistema (14/12/2026)
Borrador complementario; prevalece sobre referencias históricas de versión de este documento, sin sustituir el PDF original. Las versiones corresponden al código contrastado. Se mantienen los entornos académicos diferenciados y sus mecanismos de persistencia propios. Los estilos comunes, logotipos, etiquetas de entorno y navegación no representan cambios en las reglas contractuales ni sincronización automática. La aceptación visual y funcional en navegador sigue pendiente; no se acredita conformidad WCAG. El último despliegue de consolidación ETP estaba en curso al consultar Actions.

ETP: producción 3.1.1, preproducción 3.1-dev.6. En «Versiones y evolución del proyecto» se consultan los diez entornos de cinco aplicaciones, enlaces de acceso, histórico y borradores. El centro documental permite consultar el CSV de GitHub, filtrar y exportar; el respaldo consolidado en CAM-192.7 contiene 143 registros. Las marcas personales de revisión son locales, no aprobaciones. Si falla la consulta remota, la instantánea puede quedar desactualizada. Se conservan las versiones históricas y las funciones diferenciadas de ambos entornos; no se sincronizan los datos de las aplicaciones.

| Aplicación | Producción | Preproducción |
| --- | --- | --- |
| ETP | 3.1.1 | 3.1-dev.6 |
| SCSP | 7.2.1 | 7.2-dev.2 |
| CMIS | 1.1 | 1.1-dev.13 |
| EVA | 3.1 | 3.1-dev.9 |
| GTC | 3.1 | 3.1-dev.12 |

[CAM-194](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/e753cf16de7ecc9e794ab62cf0478934bbc28312) · [CAM-192.2](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/faf9552f88acf1d665fcebbe96a17d66a7584e95) · [CI de producción](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400137892) · [Pages de producción](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400266279) · [ETP-BETA anterior](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400917913) · [Consolidación ETP](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/25268725f64ac377bcaaeaaff0b4e6b42bd96634).

## Nota de vigencia — CAM-196.6.1 (15/12/2026)
Consultar [memoria específica ETP](../Aplicaciones/ETP/README.md) para estado de código y alcance vigentes. PRO 3.1.1, BETA 3.1-dev.6 y LAB 0.1-dev.2; Pages de CAM-192.7 confirmado. No confundir afirmaciones históricas con estado actual. No se acredita aceptación funcional nueva, sincronización ni aislamiento completo. Se conserva el documento original como borrador académico.
