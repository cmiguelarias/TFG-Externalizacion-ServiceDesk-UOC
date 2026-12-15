# DATA_MODEL — Modelos de datos, almacenamiento e intercambio

**Corte:** 15/12/2026 · CAM-196.4 · [main 5383cf54](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/5383cf54eee7c218f5c4e369cacaf503662b8a8b). Inventario de constantes, modelos y usos de almacenamiento visibles en código; no se han leído valores reales de localStorage del usuario ni ejecutado migraciones. No es un esquema exhaustivo campo a campo. Referencias [ARCHITECTURE](ARCHITECTURE.md), [STATUS](STATUS.md), [DECISIONS](DECISIONS.md).

## 1. Persistencia y segregación

Las aplicaciones usan almacenamiento local de navegador y formatos JSON/CSV de exportación según sus funciones. PRO/BETA/LAB en Pages comparten origen (esquema, host y puerto), por lo que diferenciar rutas no aísla localStorage. La separación depende de claves, código y validaciones; no constituye control de acceso. No borrar claves, cambiar prefijos, restaurar copias o migrar sin autorización, copia compatible y prueba. GitHub guarda código/documentación, no el estado privado de navegador.

## 2. Inventario de claves y modelos

### ETP
Fuentes [PRO](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/ETP/index.html) y [BETA](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/ETP-BETA/index.html).
- Ambas usan `etp-library-favorites-v1` (array de favoritos) y `etp-evolution-reviewed-v1` (array de marcas personales); son claves compartidas entre entornos, AUD-16. No representan aprobaciones ni datos de proyecto sincronizados.
- BETA: `ETP-BETA-INTEGRACION-v1`, objeto `{format:"ETP-correspondencias",version:1,projects:[...]}`; campos id, name, eva, gtc, scsp, cmis. Relaciona identificadores locales por proyecto común; no crea claves externas ni lee datos de otras aplicaciones automáticamente. Validación de formato y bloqueo de estado inválido.
- Maestro remoto CSV con 16 columnas, ID CAM único; respaldo embebido 143 filas por entorno al corte; no confundir respaldo con maestro vigente. Ver STATUS.

### SCSP
Fuentes [PRO](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/SCSP/index.html), [BETA](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/SCSP-BETA/index.html).
- Registro PRO `scsp-v6-dev-project-registry`; BETA `scsp-beta-v7:registry`.
- Función pjKey PRO: para CESUS usa nombre base; otros proyectos `scsp-v6-project:<id>:<base>`. BETA siempre `scsp-beta-v7:project:<id>:<base>`. Los nombres base históricos pueden parecer iguales pero la función genera claves diferentes; no asumir que CAM-63 sigue describiendo el comportamiento actual.
- Siete bloques de fullKeys66: `scsp-tfg-v6-dev` (controles), `scsp-v6-dev-plan` (cronograma), `scsp-v6-dev-deliverables`, `scsp-v6-dev-meetings`, `scsp-v6-dev-risks`, `scsp-v6-dev-resources`, `scsp-v6-dev-contract`, aplicando pjKey. Plan almacena tasks, source, imported. Acciones y entidades se relacionan dentro del proyecto; contrastar cada campo antes de cambiar formato.
- Preferencias y favoritos: PRO `scsp-prod-v7:ui-preferences`, `scsp-prod-v7:favorites-v1`; BETA `scsp-beta-v7:ui-preferences`, `scsp-beta-v7:favorites-v1`.
- BETA: `SCSP-BETA:cmis-consolidated-v1:<pjId>` para datos consolidados CMIS. No asumir que está incluido en la copia integral de siete bloques; comprobar exportador vigente antes de restaurar.
- Mantener copias integrales y parciales nativas y formatos históricos. No se prueba aislamiento real ni restauración en esta actuación.

### EVA
Fuentes [PRO](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/EVA/index.html), [BETA](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/EVA-BETA/index.html).
| Uso | PRO | BETA |
| --- | --- | --- |
| Estado anterior/referencia | EVA-PROD-TFG-v1 | EVA-BETA-TFG-v1 |
| Cartera | EVA-PROD-PORTFOLIO-v1 | EVA-BETA-PORTFOLIO-v1 |
| Preferencias | EVA-PROD-UI-v1 | EVA-BETA-UI-v1 |

Cartera `{format:"EVA-cartera",version:1,active,items:[{id,name,data}]}`. Evaluación nativa `format:"EVA-evaluacion",version:1`, precios y calificaciones, ampliaciones según validadores. Procedimiento activo inicial L1. Conservar reglas y validaciones del motor; no importar valoración de otro entorno sin revisión. Resumen etp-eva-summary no equivale a copia de cartera.

### GTC
Fuentes [PRO](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/GTC/index.html), [BETA](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/GTC-BETA/index.html).
| Uso | PRO | BETA |
| --- | --- | --- |
| Estado anterior | GTC-TFG-v1 | GTC-BETA-TFG-v1 |
| Cartera | GTC-PROD-PORTFOLIO-v1 | GTC-BETA-PORTFOLIO-v1 |
| Preferencias | GTC-PROD-UI-v1 | GTC-BETA-UI-v1 |

Cartera BETA observada: `{type:"gtc-portfolio",version:1,active,services:[{id,name,state}]}`, S1 inicial; validador 1–20 servicios y IDs únicos. Estado contiene planificación semanal y configuración de recursos, turnos, ausencias y guardias; comprobar esquema completo antes de modificar. Resumen etp-gtc-summary no es copia íntegra. Preservar clave antigua y migración de estado válido (CAM-81,142); no sobrescribir ante incompatibilidad.

### CMIS
Fuentes [PRO](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS-src/src/App.tsx), [BETA](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS-BETA-src/src/App.tsx).
Prefijo `CMIS-PROD:` o `CMIS-BETA:` según entorno. Siete sufijos comprobados:
- `services-v1` registro de servicios (id, name); servicio por defecto service-desk.
- `ui-preferences-v1` preferencias del entorno.
- `service-desk-incumplimientos-v1`, `cmis-acciones-contractuales-v1`, `cmis-mediciones-v2`, `measurement-log-v1`, `cmis-informes-v1`: scope156 conserva clave base para servicio por defecto y añade `:service:<id>` para los demás servicios.

Entidades: servicio, periodo, elemento de catálogo, medición, incumplimiento, acción contractual, registro de mediciones e informe. ActionItem incluye id, deviation, action, owner, due, status; no inventar campos o condiciones de penalización. Catálogo y datos iniciales en catalog.ts/data.ts; resultados académicos, no ejecución real. Exportación etp-cmis-input usa environment beta incluso en fuente PRO (AUD-15). No cambiar etiqueta aislada sin revisar validadores/receptores.

### LAB común
Fuente [storage.js](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/LAB-Common/storage.js), [config.js](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/LAB-Common/config.js), [exchange.js](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/LAB-Common/exchange.js).
- Clave `ETP-LAB:v1:<APP>`; respaldo `:previous`. Objeto `{schema:1,environment:"lab",app,records:[{id,at,text}]}`.
- Validador: máximo 1000 registros, IDs únicos no vacíos de hasta 100 caracteres, texto hasta 200 caracteres, fecha interpretable. Importación de texto de hasta 1.000.000 caracteres, vista previa, fusión por ID, rechazo de conflicto de contenido. Copia anterior y restauración según proveedor. No prometer historial ilimitado ni respaldo remoto.
- Los registros LAB son bancos de prueba, no modelos completos de negocio. No introducir datos reales.

## 3. Relaciones lógicas entre aplicaciones

Proyecto común (ETP-BETA) referencia EVA (procedimiento), GTC (servicio), SCSP (proyecto) y CMIS (servicio/identificador de correspondencia). No hay claves foráneas de base de datos ni integridad referencial automática entre navegadores. Cada aplicación administra entidades locales. En intercambio se comprueba correspondencia y el receptor valida estructura y reglas; no se aprueba un control ni se sobrescribe una medición automáticamente.

## 4. Formatos de intercambio
Fuente única de especificación: [CAM-96](Integracion/Estándar-intercambio-ETP-v1.md). Cabecera schema 1 y environment beta en diseño documentado; projectId común, targetScspId, generated y campos específicos por tipo. Cuatro tipos: etp-eva-summary, etp-gtc-summary, etp-cmis-input, etp-cmis-results. Distinguir exportación de resumen y copia nativa recuperable. Preservar adaptadores históricos y verificar disponibilidad por entorno; no se ha ejecutado intercambio extremo a extremo.

## 5. Protección y evolución
No volcar localStorage ni copias reales a GitHub. Ante modificación de modelo: inventariar claves/formatos y consumidores, exportar copia autorizada, probar migración explícita con ficticios, verificar importación y rollback, conservar historial y actualizar documentación. SharePoint/Entra/Graph son propuesta CAM-97, no almacenamiento central activo. Pendientes: catálogo exhaustivo de campos por aplicación, comprobaciones funcionales de persistencia/recuperación, correspondencia fuente/compilado CMIS y AUD-15/16. No cambiar datos en esta actuación.

## Complemento CMIS — CAM-196.6.4 (15/12/2026)
La exportación beta residual en fuente PRO no se renderiza en App ni se ofrece en la vista publicada inspeccionada; mantener restricción. AUD-23: loadLocalMeasurements retorna datos iniciales o [] ante estado inválido y useEffect persiste data; riesgo potencial de sustitución sin pérdida acreditada. Ver [memoria CMIS](Aplicaciones/CMIS/README.md), apartados 5 y 7; pruebas de recuperación pendientes. No se ha modificado esquema ni almacenamiento.

## Complemento LAB — CAM-196.6.6 (15/12/2026)
[Memoria común](Infraestructura-comun/README.md) precisa límites del proveedor: restore llama write y valida estado actual; puede fallar si está corrupto incluso con copia anterior válida. La fusión previsualizada puede superar 1000 registros y ser rechazada al escribir. AUD-26, pruebas pendientes; no pérdida acreditada ni cambio de esquema. No usar validateEnvelope como validador completo.

## CAM-198.4.2 — Refuerzo de recuperación CMIS
CAM-198.4.2 (15/12/2026): [commit candidato](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/def93c58fd49b9f25a2d1f0c9d702066583119f1) modifica exclusivamente cuatro rutas CMIS-BETA-src. Marcador persistente :pending-v1 previo a escrituras y verificación de ambos bloques; recuperación explícita elimina marcador si éxito, conserva bloqueo ante interrupción; validación del histórico al inicio; copia válida anterior preservada con original corrupto en :quarantine-v1, sin sobrescribir cuarentena distinta. Límite compartido 12 MiB para copia preventiva e importación; descarga del original sigue disponible. [Actions 49579453512](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49579453512) completed/success, job 152666695211: 34/34 pruebas nativas, 9 adicionales; regresión CAM-158, catálogo, compilación Vite y comprobación estática correctas. Artefacto 16899920093, 145535 bytes, sha256:38388c0f3a0713d4f51c9a35e7a05ccb7edc4b0526c0cfaab98e7aa30568b783, caducidad 2026-12-29T15:42:58Z. No descargado ni incorporado a salida publicada. Cuarentena ocupada por un original distinto bloquea recuperación hasta gestión explícita (no se implementa borrado); cuota local puede impedir guardar, concurrencia optimista no atómica; no prueba de navegador. Sin cambios de workflows, main, otras aplicaciones ni datos reales. Maestro 177 al cierre.
Siguiente CAM-198.4.3: obtener y verificar ZIP de artefacto 16899920093, comprobar correspondencia de fuentes/salida y preparar candidato de publicación exclusivamente BETA, sin incluir workflow en main. Si no se puede extraer el artefacto mediante conector, registrar bloqueo y utilizar transferencia verificable; no reconstruir bundles manualmente. CAM-198.5 publicación solo con autorización correspondiente. QA visual y funcional y revisión de gestión de cuarentena pendientes. PEC4 prioritaria.

## CAM-198.7.2 — Aislamiento PRO
CAM-198.7.2 (15/12/2026): inspección estática candidato PRO confirma siete claves base exactas, scope156 conserva sufijo :service:<id>, datos y catálogo sin cambios, 105 columnas CSV y 12 filas base numéricas completas; fuente genera otros 12 periodos 2028 (ejecución pendiente). Se conserva diferencia PRO: Exchange157 definido pero no renderizado, sin habilitar intercambio; exportación principal e importación bloqueadas ante fallo. [Commit 2a406a1b044b118d3310d382dcfe18e2a3aa2d70](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/2a406a1b044b118d3310d382dcfe18e2a3aa2d70) añade únicamente CMIS-src/tests/production-isolation.test.mjs, nueve casos adicionales (43 previstos en total) sobre esquema académico real, datos históricos ficticios, arrays vacíos, aislamiento PRO/BETA/servicios, recuperación cruzada rechazada, conservación de informes/preferencias, marcador y guardas. No ejecutados aún; no prueba de navegador ni acceso a datos reales. Comparación acumulada cinco rutas CMIS-src, cuatro añadidas y una modificada; main y salidas publicadas intactas. Limitación heredada: si registro de servicios o parámetro de servicio es inválido, selector vuelve al servicio por defecto; no modificar en esta promoción, registrar riesgo para evolución BETA posterior. Conservación de cuarentena y concurrencia no atómica siguen pendientes de prueba funcional. Maestro 183 al cierre.
Siguiente CAM-198.7.3: solicitar autorización para nuevo workflow independiente de validación PRO de solo lectura en cam-198-cmis-pro-1.2; ejecutar node --experimental-strip-types --test tests/measurement-protection.test.mjs tests/production-isolation.test.mjs, regresión existente si procede, dependencias congeladas, Vite, verificar salida y restaurar/comprobar exactamente 11 referencias UI-Common antes de archivar. No modificar workflow histórico ni publicar. CAM-198.7.4 preparar rama candidata, CAM-198.7.5 requiere autorización específica; recuperación en navegador sigue pendiente.
