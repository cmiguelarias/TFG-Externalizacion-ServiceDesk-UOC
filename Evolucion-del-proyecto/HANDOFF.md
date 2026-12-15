# HANDOFF — Continuidad global del proyecto

**Fecha:** 15/12/2026. **Última actuación:** CAM-196.2 — estado global y reconciliación documental. **Ámbito:** transversal, documentación. No cambian versiones ni entornos.

## Inicio de la siguiente intervención

1. Leer [AGENTS.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/AGENTS.md) (rama de trabajo; aún no en main); [CLAUDE.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/CLAUDE.md) remite a él.
2. Consultar [STATUS](STATUS.md) para versiones, entornos, despliegues e incidencias; [índice](README.md), [registro CAM](Registro-maestro-de-cambios.csv), [historial](CHANGELOG.md) y [hoja de ruta](Hoja-de-ruta.md). Contrastar ramas y commits actuales.
3. Continuar **CAM-196.3 — decisiones permanentes y planificación/tareas**, sin alterar aplicaciones o publicar PRO.

## Último resultado

- Creado STATUS global, contrastados 15 identificadores de entorno/versión en main 5383cf54; confirmados despliegues CAM-192.7 y CAM-195 y evidencia CI anterior.
- Reconciliados CAM-192.9 (informe de cierre técnico) y CAM-195 (cabecera CMIS en PRO/BETA, conformidad visual comunicada por propietario). Añadido CAM-196.2; maestro de 149 filas, 16 campos y sin IDs repetidos. Histórico preservado. Instantáneas ETP continúan en 143.
- Actualizados índice, CHANGELOG, hoja de ruta y este HANDOFF. Se conserva el HANDOFF anterior mediante historial Git.
- [Protocolo inicial](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/331c2eb9ad788d193730886ee44d4f55ec5affb4) y [documentación CAM-196.1](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/a699bfca72013387311f91272c59fe6517d71d68). No se modifica main, código, almacenamiento, permisos, workflows ni versiones.

## Validación, decisiones y pendientes

- Verificación de estructura CSV y lectura de fuentes; no se ejecutan pruebas funcionales nuevas en una intervención documental. Ver [STATUS](STATUS.md) para evidencia, incidencias y riesgos.
- Mantener documentación operativa en rama existente y referencias al protocolo en rama de trabajo; no fusionar íntegramente rama histórica a main. Incorporación del protocolo a main y actualización de respaldos ETP requieren autorización expresa por riesgo de Pages.
- Pendientes DECISIONS, arquitectura/datos, seguridad/publicación y memorias específicas ETP, SCSP, EVA, CMIS y GTC. Mantener una memoria por aplicación para sus tres entornos; sin duplicar maestro.
- Aceptación visual/funcional global, manual CMIS y revisión académica definitiva pendientes. Las mejoras funcionales siguen sujetas a las indicaciones del propietario.

**Siguiente paso:** CAM-196.3. Identificar decisiones existentes y su justificación, crear DECISIONS.md, revisar hojas de ruta y tareas sin alterar código. Registrar avance y actualizar STATUS/HANDOFF. Consultar hoja de ruta para fases posteriores.
