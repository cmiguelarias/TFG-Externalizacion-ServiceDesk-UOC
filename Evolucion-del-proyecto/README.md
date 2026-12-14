# Evolución del proyecto — preproducción documental

**Revisión 0.1 · 14/12/2026 · pendiente de aprobación.**

Esta carpeta vive exclusivamente en la rama `desarrollo-scsp-6.0`; no modifica la publicación principal, los 12 anexos originales ni ETP. El Anexo 12 entregado contiene CAM-01–CAM-46. El nuevo registro continúa desde CAM-47; el manual se propone como Anexo 13.

## Documentos
- [Registro maestro (CSV compatible con Excel)](Registro-maestro-de-cambios.csv): 21 registros, CAM-47 a CAM-67; estado, referencias, pruebas, commits y reversión.
- [CHANGELOG](CHANGELOG.md): historial y versiones con enlaces a commits.
- [Anexo 13 propuesto](Anexos-revisados/Anexo-13-Diseno-funcional-manual-y-evolucion-SCSP.md).
- [Adenda propuesta Anexo 10](Anexos-revisados/Adenda-Anexo-10.md).
- [Adenda propuesta Anexo 12 y matriz de impacto](Anexos-revisados/Adenda-Anexo-12.md).
- [Plan de validación](Pruebas-y-validaciones/Plan-de-validacion-SCSP-6.0.md).
- [Informe de publicación 6.0](Informes-de-version/SCSP-6.0.md).
- [Hoja de ruta](Hoja-de-ruta.md).
- [Hoja de ruta ETP 2.1](Hoja-de-ruta-ETP.md).

## Procedimiento de mantenimiento
1. Identificar necesidad, CAM siguiente y productos afectados. Distinguir hechos verificados de propuestas.
2. Obtener autorización explícita, conservar copia del código y de datos, definir alcance y reversión.
3. Desarrollar en preproducción con datos ficticios y almacenamiento separado (CAM-63 pendiente).
4. Registrar pruebas y evidencia; actualizar CSV maestro y CHANGELOG en el mismo incremento. Generar/reconciliar Excel cuando se edite. No duplicar IDs.
5. Solicitar aprobación antes de publicar producción; vincular commit, resultado del despliegue y versión.
6. Actualizar adendas/manual, identificar textos y figuras afectados; consolidar anexos o memoria solo tras aprobación. No sobrescribir la entrega académica.

El registro CSV es la fuente versionable del Excel. No contiene datos personales ni información operativa real. Las pruebas declaradas en sesión no se presentan como validación operativa. La creación del proyecto interno de seguimiento en SCSP se efectuará, si se autoriza, en el navegador del usuario; esta carpeta no modifica sus datos locales.
