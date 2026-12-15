# HANDOFF — Continuidad global del proyecto

**Fecha:** 15/12/2026. **Última actuación:** CAM-196.5 — publicación, seguridad y reversión. **Ámbito:** transversal, documentación; versiones y entornos sin cambios.

## Cómo continuar
1. Leer [AGENTS.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/AGENTS.md) y [CLAUDE.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/CLAUDE.md) en rama de trabajo (main aún no autorizada).
2. Consultar [STATUS](STATUS.md), [DECISIONS](DECISIONS.md), [índice](README.md), [registro CAM](Registro-maestro-de-cambios.csv), [historial](CHANGELOG.md) y [hoja de ruta](Hoja-de-ruta.md); contrastar ramas y últimas modificaciones.
3. Continuar **CAM-196.6 — memorias específicas**, empezando por ETP y después SCSP, EVA, CMIS, GTC e infraestructura común. Una memoria por aplicación para sus tres entornos, reutilizar manuales existentes; dividir en subactuaciones verificables. No alterar aplicaciones ni publicar PRO.

## Último resultado
- Creados [DEPLOYMENT](DEPLOYMENT.md) y [SECURITY](SECURITY.md); inventario de cuatro workflows históricos, permisos declarados, alcance, procedimientos de publicación/validación/reversión y límites.
- API: repositorio público, main protected=false, rulesets del repositorio lista vacía; protección detallada 403 y configuración Pages no accesible. Último Pages observado 49402113419 correcto. No se modifica configuración ni se ejecutan workflows.
- Maestro CAM: 152 registros de evolución, 16 campos e IDs únicos; respaldo ETP 143. Actualizados índice, STATUS, hoja de ruta, CHANGELOG y HANDOFF. [Estado anterior](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/47178a61144f1112809d8c5840e1235a83233a70).
- No se cambia main, código, almacenamiento, permisos, workflows ni versiones. No se ha ejecutado escaneo de secretos ni prueba de recuperación/funcional.

## Pendientes
Consultar STATUS para incidencias y hoja de ruta para tareas. No corregir automáticamente AUD-09–11/15–17. Memorias específicas de cinco aplicaciones y comunes, manual CMIS, revisión académica, automatización y aceptación global pendientes. Publicar protocolo en main o actualizar instantáneas ETP solo con autorización expresa.

**Siguiente paso:** CAM-196.6, comenzar memoria ETP. Consultar manual Anexo 14, hoja de ruta ETP, fuentes PRO/BETA/LAB, diseño común, arquitectura, modelo de datos, pruebas y decisiones. Crear ficha operativa específica que enlace fuentes únicas, identifique diferencias de entornos, estado, limitaciones, pruebas y continuidad. Registrar CAM y actualizar documentación global.
