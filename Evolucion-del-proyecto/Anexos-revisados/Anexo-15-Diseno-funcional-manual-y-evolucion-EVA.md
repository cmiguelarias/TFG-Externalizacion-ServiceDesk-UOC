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
