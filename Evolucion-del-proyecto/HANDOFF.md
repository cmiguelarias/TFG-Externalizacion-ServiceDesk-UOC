# HANDOFF — Continuidad global del proyecto

**Fecha:** 15/12/2026. **Última actuación:** CAM-196.1, implantación inicial del protocolo de conocimiento. **Ámbito:** transversal, documentación; versiones de aplicaciones sin cambios.

## Cómo continuar
1. Leer [AGENTS.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/AGENTS.md) (rama de trabajo; no está en main). [CLAUDE.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/CLAUDE.md) referencia el mismo protocolo.
2. Consultar [índice](README.md), [registro CAM](Registro-maestro-de-cambios.csv), [historial](CHANGELOG.md), [hoja de ruta](Hoja-de-ruta.md) y verificar ramas/commits vigentes.
3. Continuar CAM-196.2, sin modificar aplicaciones ni publicar en producción.

## Resultado
- Propietario aprueba implantación global y memoria específica de ETP, SCSP, EVA, CMIS, GTC y futuras aplicaciones.
- [Commit de instrucciones](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/331c2eb9ad788d193730886ee44d4f55ec5affb4): AGENTS, CLAUDE y ampliación de README, en rama `cam-196-knowledge-protocol` basada en main `5383cf54eee7c218f5c4e369cacaf503662b8a8b`.
- El índice, CAM, historial y hoja de ruta se amplían en la rama documental existente `desarrollo-scsp-6.0`.
- No se cambia código, versiones funcionales, claves, datos, permisos ni workflows; no se autoriza integración a main en esta fase.

## Últimas versiones verificadas en la auditoría
| Aplicación | PRO | BETA | LAB |
| --- | --- | --- | --- |
| ETP | 3.1.1 | 3.1-dev.6 | 0.1-dev.2 |
| SCSP | 7.2.1 | 7.2-dev.2 | 0.1-dev.2 |
| EVA | 3.1 | 3.1-dev.9 | 0.1-dev.2 |
| GTC | 3.1 | 3.1-dev.12 | 0.1-dev.2 |
| CMIS | 1.1 | 1.1-dev.13 | 0.1-dev.2 |

## Validaciones e incidencias pendientes
- [Informe de cierre técnico CAM-192.9](Informes-de-version/Cierre-homogeneizacion-CAM-192.9.md) existe; aún no registrado en maestro.
- CAM-195: corrección de cabecera CMIS en ambos entornos; último [despliegue correcto](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49402113419), usuario comunica validación visual favorable. Falta registrar CAM y evidencia; no implica regresión funcional completa.
- Maestro anterior 144 filas; con CAM-196.0 y 196.1, 146. Instantáneas ETP: 143; no actualizar sin analizar autorización y Pages.
- Faltan STATUS y DECISIONS; documentar discrepancias de versiones/referencias, saltos CAM, duplicidad de Anexo 11, PR antiguas, workflows limitados a ramas, exportación CMIS-PRO etiquetada beta, claves ETP compartidas, revisión fuente/compilado CAM-195. No resolver automáticamente ni eliminar histórico.
- Validación visual/funcional global y revisión académica definitiva pendientes. Manual específico CMIS pendiente. No inventar resultados de pruebas.

## Siguiente paso recomendado
CAM-196.2: crear STATUS global, ampliar continuidad y reconciliar los CAM omitidos con evidencias; mantener el registro maestro como fuente única. Después decisiones, arquitectura/datos, publicación/seguridad y memoria específica de cada aplicación. Las mejoras funcionales quedan pendientes de indicación del propietario. La incorporación del protocolo a main exige autorización expresa.
