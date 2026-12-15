# Planificación y gestión de la externalización de un Service Desk
## ANEXO 16 — Diseño funcional, manual de usuario y evolución de GTC

Carlos Miguel Arias · UOC · Curso 2026–2027 · Borrador 0.1 · 14/12/2026

### Línea base
GTC 2.0 beta: planificación semanal, 13 recursos de referencia (5 internos y 8 externos, incluido coordinador), turnos, ausencias, guardias, alertas, cobertura y exportación CSV/JSON e impresión. El núcleo y las reglas originales se conservan. Referencias de la aplicación a memoria 5.4.3 y PPT 3.3.2 pendientes de contraste documental para futuras modificaciones.

### CAM-74
GTC 2.1-dev.1: entorno independiente en GTC-BETA, rama desarrollo-gtc-2.1 y clave local GTC-BETA-TFG-v1. No carga automáticamente datos de producción. Importar únicamente copias autorizadas; preferir datos ficticios. Producción GTC-TFG-v1 intacta. Pruebas de navegador, aislamiento y recuperación pendientes.

### Evolución prevista
Configuración de equipos y perfiles, reglas de turnos y cobertura, planificación mensual, ausencias y sustituciones, múltiples servicios e informes. Intercambio JSON con SCSP sujeto a pruebas de compatibilidad. No se acredita ejecución contractual. Numeración 16 propuesta, reservando 15 para EVA.

Desarrollo: https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/ebc58d0ea7e439aae372d3fe24a0f7804b610b0e
Publicación beta: https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/81794a63222e6fafcb8b99ceb2b7b7dabe370e26

### CAM-75 — GTC 2.1-dev.2
Vista mensual de semanas guardadas, navegación de meses, filtro por recurso, indicadores de presencialidad, remoto, ausencias, horas netas y franjas de guardia. Días sin planificación diferenciados de libres y festivos. Seleccionar día abre su cuadrante semanal; consultar mes no genera otras semanas. Núcleo original idéntico al de producción por comparación de código. Pruebas reales y publicación Pages pendientes.

### CAM-76 — GTC 2.1-dev.3
Gestión de refuerzos hasta 100 recursos, manteniendo los 13 originales y sus perfiles protegidos. Altas con perfil existente y jornada editable; modalidad y habilitación de guardia según tipo. Se añaden como libres a semanas guardadas y solo pueden retirarse si carecen de asignaciones y referencias de guardia. Validación estructural reforzada de JSON; compatibilidad en navegador y SCSP pendiente. Núcleo original idéntico por comparación de código; no se modifican reglas contractuales ni producción. El límite 100 es una decisión técnica del prototipo, no contractual.

### CAM-77 — GTC 2.1-dev.4
Modelo TFG protegido y modelo personalizado para pruebas: franjas general/VIP L–J y viernes, crítica, presencia interna y guardia de días no ordinarios; mínimos general/VIP y objetivo de técnicos externos. La configuración afecta a la validación de todas las semanas; no sobrescribe turnos guardados. Generación automática de guardias usa franja activa, mientras los turnos ordinarios conservan plantillas previas. Objetivos configurables son hipótesis operativas, no nuevas condiciones contractuales. Referencia: PPT §3.3.2 y Anexo 03 MC-017 a MC-019 (contraste documental secundario de PCAP y oferta; no nueva revisión integral de ambos originales). Producción intacta; validación funcional e integración pendientes.

### CAM-78 — GTC 2.1-dev.5
Nuevo módulo de ausencias por periodos de días completos: vacaciones, permisos, ausencia planificada y otra ausencia. Máximo técnico 366 días por periodo y 1000 registros. Prevención de solapamientos por recurso. Actualiza cuadrantes, puede generar semanas de ejemplo previa confirmación, conserva ausencias al regenerar e identifica referencias de guardia y alertas diarias. Propone recursos libres del mismo perfil sin garantizar su disponibilidad laboral ni asignarlos automáticamente. Retirada restaura las asignaciones previas que sigan marcadas como ausencia, salvo festivos. Persistencia JSON y protección de recursos referenciados. Núcleo de cálculo igual a dev.4; producción intacta. Pruebas de navegador, recuperación, exportación e integración pendientes.

### CAM-79 — GTC 2.1-dev.6
Cartera local de hasta 20 servicios independientes, iniciados con plantilla académica de 13 recursos. Migración de estado beta previo válido al primer servicio; clave nueva GTC-BETA-PORTFOLIO-v1 y conservación de la clave anterior. Copias de servicio y cartera, informes semanales CSV sin generar semanas de otros servicios. Exportación manual de semana nativa para SCSP 6.0, con IDs en vez de nombres y sin observaciones, restringida a plantilla original y reglas de referencia, conforme a inspección de su importador. Compatibilidad funcional extremo a extremo pendiente. Sin persistencia SharePoint, sin modificación de SCSP ni producción GTC. Límite 20 decidido para el prototipo. RC1 deberá comprobar recuperación y aislamiento.

### CAM-80 — GTC 2.1-RC1
Refuerzo de validación de importaciones, solapamientos, objetivos enteros, formato compatible SCSP y bloqueo de guardado de cartera inválida. Inspección estática sin IDs duplicados y núcleo idéntico a dev.6. Valoración general favorable del usuario sobre dev.6, no ejecución individual de pruebas. Plan de pruebas y acta parcial separados; pruebas P08-P16 pendientes. Producción original intacta.

### CAM-81 — GTC 3.0 BETA
Promoción a producción autorizada por el usuario. Archivo GTC-2.0 idéntico al original (blob d0af121b1111075faa24f9c831adeb52a5ac0cc5). Producción nueva usa GTC-PROD-PORTFOLIO-v1; migra estado válido de GTC-TFG-v1 y conserva la clave anterior. Preproducción RC1 conserva su propia cartera. Bloqueo de escritura si estado anterior inválido. El archivo histórico utiliza la clave antigua, por lo que se recomienda solo consulta y no editarlo tras migración. No hay sincronización entre navegadores. Commit archivo 83a3d0345672de63ccc7090d735991d47dbf84cd; promoción e097002d9b38ca4682dae6679680cd8db5a3b681. Pruebas de navegador e integración formal pendientes.

## CAM-192.8 — Actualización documental del ecosistema (14/12/2026)
Borrador complementario; prevalece sobre referencias históricas de versión de este documento, sin sustituir el PDF original. Las versiones corresponden al código contrastado. Se mantienen los entornos académicos diferenciados y sus mecanismos de persistencia propios. Los estilos comunes, logotipos, etiquetas de entorno y navegación no representan cambios en las reglas contractuales ni sincronización automática. La aceptación visual y funcional en navegador sigue pendiente; no se acredita conformidad WCAG. El último despliegue de consolidación ETP estaba en curso al consultar Actions.

GTC: producción 3.1, preproducción 3.1-dev.12. La identificación de entorno y el acceso al ecosistema se incorporan a la interfaz; los estilos comunes preservan el significado de cuadrantes y alertas. No se modifican por esta actuación las reglas de cobertura, turnos ni condiciones del PPT. Comprobar guardado, restauración, exportación y cobertura con datos académicos antes de aceptación funcional.

[CAM-194](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/e753cf16de7ecc9e794ab62cf0478934bbc28312) · [CAM-192.2](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/faf9552f88acf1d665fcebbe96a17d66a7584e95) · [CI de producción](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400137892) · [Pages de producción](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400266279) · [ETP-BETA anterior](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49400917913) · [Consolidación ETP](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/25268725f64ac377bcaaeaaff0b4e6b42bd96634).

## Nota de vigencia — CAM-196.6.5 (15/12/2026)
Consultar [memoria específica GTC](../Aplicaciones/GTC/README.md) para estado actual: PRO 3.1, BETA 3.1-dev.12, LAB 0.1-dev.2. Núcleo PRO/BETA idéntico por comparación textual. El intercambio histórico SCSP 6.0 es distinto del resumen ampliado BETA, bloqueado en PRO. Los parámetros y límites del código no constituyen nuevo contraste PPT/PCAP/oferta. Se conserva el borrador histórico; pruebas de navegador y recuperación pendientes.
