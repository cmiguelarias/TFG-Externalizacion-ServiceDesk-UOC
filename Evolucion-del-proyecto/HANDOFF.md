# HANDOFF — Continuidad global del proyecto

**Fecha:** 15/12/2026. **Última actuación:** CAM-196.4 — arquitectura, modelos de datos e integraciones. **Ámbito:** transversal, documentación; versiones y entornos sin cambios.

## Cómo continuar
1. Leer [AGENTS.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/AGENTS.md) y [CLAUDE.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/CLAUDE.md) en rama de trabajo (main aún no autorizada).
2. Consultar [STATUS](STATUS.md), [DECISIONS](DECISIONS.md), [índice](README.md), [registro CAM](Registro-maestro-de-cambios.csv), [historial](CHANGELOG.md) y [hoja de ruta](Hoja-de-ruta.md); contrastar últimas modificaciones y ramas.
3. Continuar **CAM-196.5 — publicación, seguridad y reversión**, sin cambiar aplicaciones, datos ni publicar PRO.

## Último resultado
- Creados [ARCHITECTURE](ARCHITECTURE.md) y [DATA_MODEL](DATA_MODEL.md), inventario de código en main 5383cf54, fuentes, claves PRO/BETA/LAB y relaciones; referencias a especificación CAM-96 y diseño CAM-97 ampliadas.
- Confirmado mediante lectura: ETP comparte claves de favoritos/revisión; SCSP genera claves BETA con prefijo específico, no confundir referencias históricas CAM-63/97 con estado actual; CMIS tiene claves por entorno y servicio; LAB no está conectado a Entra/Graph. No se ha leído almacenamiento real ni se han ejecutado pruebas.
- Maestro CAM: 151 registros de evolución, 16 campos e IDs únicos; respaldo ETP 143. Actualizados índice, STATUS, hoja de ruta, CHANGELOG y HANDOFF. [Estado anterior](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/9d675e5a7eada16c5616e0f6118fda588cc81a49).
- No se cambia main, código, almacenamiento, workflows, permisos ni versiones. No se declara integración extremo a extremo ni aislamiento probado.

## Pendientes
Consultar STATUS para incidencias y hoja de ruta para tareas. No corregir automáticamente AUD-15/16, ni cambiar claves o formatos. Memorias específicas de las cinco aplicaciones, infraestructura común, manual CMIS, revisión académica, automatización y aceptación global pendientes. Incorporación del protocolo a main o respaldos ETP solo con autorización expresa.

**Siguiente paso:** CAM-196.5. Documentar DEPLOYMENT.md y SECURITY.md, contrastar workflows, alcance, permisos disponibles, publicación, validación y reversión; no modificar configuración ni realizar despliegue.
