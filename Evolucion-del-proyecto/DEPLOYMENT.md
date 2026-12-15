# DEPLOYMENT — Publicación, validación y reversión técnica

**Corte:** 15/12/2026 · CAM-196.5 · [main 5383cf54](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/5383cf54eee7c218f5c4e369cacaf503662b8a8b). Recoge procedimientos existentes y criterios de control ya aprobados en AGENTS/DECISIONS. No modifica configuración, no autoriza nuevos despliegues ni acredita recuperación probada. [STATUS](STATUS.md) es la referencia de versiones y evidencias actuales; [SECURITY](SECURITY.md) y [DATA_MODEL](DATA_MODEL.md) complementan este documento.

## 1. Publicación actual y alcance
- GitHub Pages sirve aplicaciones estáticas bajo las rutas de main: APP/, APP-BETA/ y APP-LAB/. El despliegue observado de main es conjunto, no una publicación técnicamente independiente de cada carpeta. Un cambio BETA en main puede activar una ejecución de Pages que también sirve PRO. Esto no equivale por sí mismo a una promoción funcional a PRO.
- [Último Pages observado](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49402113419) exitoso para main 5383cf54; varias ejecuciones intermedias canceladas. No se ha consultado la configuración administrativa completa de Pages; no afirmar reglas de exclusión ni ausencia absoluta de efectos.
- Usar ramas de trabajo y revisión selectiva; antes de integrar en main comprobar autorización para el alcance y posible efecto de publicación. La integración documental de AGENTS/CLAUDE/README y actualizaciones de instantáneas ETP requieren autorización expresa. No fusionar íntegramente desarrollo-scsp-6.0 con main.
- Documentación operativa sigue en desarrollo-scsp-6.0/Evolucion-del-proyecto/. Las actuaciones documentales de CAM-196 no modifican main. No incrementar versión funcional por cambios exclusivamente documentales.
- Rutas de salida de ETP/SCSP/EVA/GTC: index.html y recursos correspondientes; no se presupone proceso de build para todo el HTML. CMIS requiere fuentes y compilación coherentes.

## 2. Inventario de workflows existentes (lectura del código)
| Archivo | Activación y alcance | Permiso declarado | Resultado/limitación |
| --- | --- | --- | --- |
| [cmis-beta-build.yml](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/.github/workflows/cmis-beta-build.yml) | push a cam-190-beta-regression con rutas filtradas; workflow_dispatch con job condicionado a esa rama | contents: read | catálogo 57 elementos/24 periodos; regresión CAM-158; sintaxis HTML/JS de cuatro BETA, navegación, CSS, build y artefacto. No publica por sí mismo. |
| [cmis-production-build.yml](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/.github/workflows/cmis-production-build.yml) | push a cam-179-prod-colors con rutas filtradas; workflow_dispatch con job condicionado a esa rama | contents: write | catálogo, claves PRO, build, artefacto; reconstruye carpeta CMIS y escribe commit/push a la rama concreta. No ejecutar/generalizar sin revisar alcance y autorización. |
| [lab-storage-tests.yml](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/.github/workflows/lab-storage-tests.yml) | push a cam-164-lab-storage y workflow_dispatch | contents: read | Node 22, pruebas storage.test.mjs. No despliega. |
| [cam-192-2-production-validation.yml](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/.github/workflows/cam-192-2-production-validation.yml) | push a cam-192-2-production-ui y workflow_dispatch | contents: read | diff contra SHA histórico y lista de rutas permitidas fija; sintaxis, estilos, build CMIS y artefacto. No es regresión genérica para versiones futuras. |

Los cuatro son específicos de actuaciones históricas; no asumir que se ejecutan en todo cambio de main. Un dispatch en otra rama puede omitir jobs o fallar por aserciones históricas. El workflow de producción contiene operaciones de reemplazo de salida estática limitadas a su rama: no reutilizar esas operaciones contra datos ni otras rutas. No se ha ejecutado ni modificado ningún workflow en CAM-196.5.

## 3. Preparación técnica de CMIS
Fuentes [CMIS-src](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS-src/README.md) y [CMIS-BETA-src](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS-BETA-src/README.md). README históricos pueden contener referencias de migración antiguas; revisar package.json, pnpm-lock.yaml y workflows actuales. Node 22 (README BETA indica 22.12+), pnpm 10.34.3. En copia de trabajo aislada, dentro de la carpeta fuente del entorno correcto:
```sh
npx --yes pnpm@10.34.3 install --frozen-lockfile
npx --yes pnpm@10.34.3 build
```
Revisar dist/index.html, assets, logo/favicon, base de rutas, identificador de entorno, referencias a recursos y coherencia de claves. No actualizar dependencias ni lockfile por defecto. Comparar salida con fuentes y con la versión a publicar; no editar solo bundle como sustituto de build. Incorporar dist a CMIS-BETA/ o CMIS/ únicamente en la rama y alcance autorizados, sin reemplazar otras aplicaciones. CAM-195 necesita regresión específica posterior (AUD-17).

## 4. Control antes y después de cada publicación
1. Leer AGENTS, STATUS, HANDOFF, DECISIONS, CAM y memoria específica; verificar rama, SHA, estado concurrente y alcance.
2. Identificar versión anterior, versión objetivo, rutas, dependencias comunes y datos afectados; obtener copia compatible cuando proceda. No acceder al almacenamiento privado sin autorización.
3. Preparar cambio en BETA salvo indicación expresa. Revisar diff completo, pruebas estáticas, build cuando corresponda y regresión específica con datos ficticios. El alcance permitido debe excluir rutas PRO y dependencias que las alteren si no están autorizadas.
4. Registrar resultados y limitaciones, CAM y commit de desarrollo. Solicitar autorización expresa para promoción PRO y para incorporación documental que active Pages cuando corresponda.
5. Integrar exclusivamente el cambio aprobado, comprobando HEAD/SHAs y sin force push. Preferir commits coherentes y acotados para no dejar fuentes/salidas intermedias inconsistentes. No sustituir toda una rama histórica.
6. Comprobar commit en GitHub, ejecución Pages vinculada a SHA, jobs y conclusión; una cancelación intermedia no es éxito. Si no hay ejecución o no se puede comprobar, dejar pendiente; no inferir disponibilidad real.
7. Validar enlaces, versión, identidad, navegación, persistencia, copias, importación/exportación y regresión afectada en navegador. Diferenciar evidencia automatizada, visual y funcional; registrar fecha, entorno, resultado y evidencia. [Acta pendiente](Informes-de-version/Cierre-homogeneizacion-CAM-192.9.md).
8. Actualizar CAM, STATUS, HANDOFF, CHANGELOG, decisiones/tareas y documentación afectada. Actualizar catálogo/instantánea ETP conforme a autorización. Si falla algo, no promover más cambios hasta evaluar recuperación.

## 5. Reversión técnica y recuperación de datos
La reversión técnica de código es distinta de la devolución del servicio de la documentación contractual (Anexo 08). No confundir revertir un commit con recuperar datos locales de navegador.

| Caso | Actuación documentada |
| --- | --- |
| Error antes de promoción | Mantener PRO; conservar rama, diff y evidencia; corregir BETA o preparar reversión autorizada. |
| Error tras publicación | Identificar commit causante y última versión válida comprobada. Preparar reversión selectiva como nuevo commit/PR, preservar cambios ajenos posteriores y solicitar autorización. Verificar diff, pruebas y Pages tras reversión. |
| CMIS inconsistente | Recuperar fuente y salida compatibles del mismo punto o reconstruir con dependencias bloqueadas, validar antes de incorporar. |
| Datos incompatibles | No borrar claves ni restablecer navegador; preservar copia nativa, verificar esquema/entorno, previsualizar y restaurar solo con autorización. No confundir resumen de intercambio con copia integral. |
| LAB | Recuperación de versión anterior según proveedor local; una versión anterior no equivale a backup histórico ilimitado. |

Mantener SHA de origen/destino, evidencia, resultado, decisión y seguimiento en CAM. No reset destructivo, force push, borrado de ramas históricas, restauración masiva ni cambio de permisos. No afirmar reversión probada sin evidencia. Los planes previos y actas permanecen en la documentación de evolución; no sustituirlos.

## 6. Automatización futura
CAM-196.8 contempla comprobaciones documentales informativas y de solo lectura. Revisar seguridad y compatibilidad antes de incorporar un workflow nuevo. No cambiar disparadores, protección de ramas, configuración de Pages ni permisos en esta actuación. Referencias: [SECURITY](SECURITY.md), [hoja de ruta](Hoja-de-ruta.md) y [STATUS](STATUS.md).

## CAM-196.8 — Validación documental informativa (15/12/2026)
[Workflow](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/.github/workflows/documentation-validation.yml) y [script](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/scripts/validate-documentation.mjs), commit 48ad8ba638672ffb9f529307f98e5ec52a4d9c18. Activación exclusivamente por push de las rutas indicadas en cam-196-knowledge-protocol; no se instala en main ni se cambia protección o permisos del repositorio. contents: read, checkout sin persistir credenciales, sin despliegue ni escritura de referencias. Lee protocolo, rama documental y main en árboles separados, registra SHA, compara alcance y conserva línea base documental f19d811cec54b121dc5bcd515db071ca753b9f3e. No se ejecuta automáticamente por cambios exclusivos de desarrollo-scsp-6.0; generalización requiere autorización.
Primera ejecución [49483900446](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49483900446) falló en el script por escape excesivo de expresiones regulares; corregido en 48ad8ba638672ffb9f529307f98e5ec52a4d9c18. [Ejecución 49483931757](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49483931757) correcta: 6 autopruebas, 159 registros, cero errores y dos advertencias por ETP-PRO/BETA. Se comprobó código publicado en 5383cf54eee7c218f5c4e369cacaf503662b8a8b; el maestro probado era f19d811cec54b121dc5bcd515db071ca753b9f3e, anterior a CAM-196.8. Las advertencias/errores de auditoría se imprimen sin bloquear; un fallo del ejecutor sí falla el job. No es una aprobación de publicación, prueba funcional, revisión semántica ni requisito de rama. Para repetir, utilizar el comando node del workflow con tres árboles de trabajo y la línea base accesible; --self-test ejecuta solo casos sintéticos. No provocar commits vacíos ni integrar a main por iniciativa propia.

## CAM-196.9.1 — Publicación documental autorizada (15/12/2026)
El propietario autoriza explícitamente incorporar exclusivamente AGENTS.md, CLAUDE.md y ampliación README.md a main, incluido posible Pages documental. [Commit](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/6b121a739f906fd60a82c767edb015055023709f), padre 5383cf54eee7c218f5c4e369cacaf503662b8a8b; verificación de árboles antes de actualizar referencia y lectura posterior: tres rutas, dos añadidas y README ampliado, 162 blobs anteriores idénticos. Sin force push ni fusión de rama documental, sin workflows nuevos en main. [Pages](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/actions/runs/49485044794): Correcto, commit 6b121a73; ejecución completa exitosa. La fuente técnica de las aplicaciones permanece idéntica al corte anterior. Reversión únicamente selectiva de los tres archivos y previa autorización; no revertir cambios posteriores ajenos. El validador permanece en su rama; sus diferencias con las entradas vigentes de main se deben al histórico, no a cambios funcionales. No se acredita prueba funcional nueva.
