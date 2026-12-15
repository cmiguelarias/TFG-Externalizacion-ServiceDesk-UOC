# Infraestructura común — Memoria técnica y continuidad

**Corte:** 15/12/2026 · CAM-196.6.6 · [main 5383cf54](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/5383cf54eee7c218f5c4e369cacaf503662b8a8b). Inventario transversal por lectura estática; no cambia código, versiones, datos ni configuración. No duplica los README técnicos originales: los contextualiza y documenta sus consumidores y precauciones en la rama documental.

## 1. Referencias y alcance
Leer [AGENTS.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/cam-196-knowledge-protocol/AGENTS.md), [STATUS](../STATUS.md), [HANDOFF](../HANDOFF.md), [DECISIONS](../DECISIONS.md), [ARCHITECTURE](../ARCHITECTURE.md), [DATA_MODEL](../DATA_MODEL.md), [DEPLOYMENT](../DEPLOYMENT.md), [SECURITY](../SECURITY.md), [maestro CAM](../Registro-maestro-de-cambios.csv) y [hoja de ruta](../Hoja-de-ruta.md). Fuentes técnicas [UI-Common/README](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/UI-Common/README.md), [LAB-Common/README](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/LAB-Common/README.md). Memorias consumidoras: [ETP](../Aplicaciones/ETP/README.md), [SCSP](../Aplicaciones/SCSP/README.md), [EVA](../Aplicaciones/EVA/README.md), [CMIS](../Aplicaciones/CMIS/README.md), [GTC](../Aplicaciones/GTC/README.md). Esta ficha complementa, no sustituye, el diseño, pruebas e instrucciones existentes. No asignar una versión funcional propia a UI-Common sin decisión expresa; usar commit de referencia.

## 2. UI-Common: inventario y reglas de diseño
Once hojas CSS y README. Los CAM y finalidades proceden del README y de los nombres de archivos contrastados; no se ha realizado inspección exhaustiva de cada selector.

| Hoja | CAM | Función y precaución |
| --- | --- | --- |
| [header.css](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/UI-Common/header.css) | 180 | Cabecera, logo 44 px (36 móvil), título 20 px, min-height 76; estilos de pantalla |
| [sidebar.css](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/UI-Common/sidebar.css) | 181 | Menú 240/58 px escritorio, navegación Ecosistema; conservar contracción propia |
| [buttons.css](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/UI-Common/buttons.css) | 182 | Clases opt-in de acciones principales/secundarias/neutras/destructivas; no cambiar eventos |
| [forms.css](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/UI-Common/forms.css) | 183 | Selector de ámbito activo, conservar IDs y validación |
| [preferences.css](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/UI-Common/preferences.css) | 184 | Preferencias existentes; no añadir funciones ni cambiar claves |
| [tables.css](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/UI-Common/tables.css) | 185 | Tablas y filtros, proteger celdas con clases/estilos y cuadrantes GTC |
| [indicators.css](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/UI-Common/indicators.css) | 186 | Geometría y tipografía de tarjetas, conservar métricas y colores semánticos |
| [dialogs.css](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/UI-Common/dialogs.css) | 187 | Presentación de diálogos; alert/confirm nativos se conservan |
| [data-actions.css](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/UI-Common/data-actions.css) | 188 | Presentación de importación/exportación/copias/impresión, sin nuevos formatos |
| [accessibility.css](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/UI-Common/accessibility.css) | 189 | Foco visible, adaptación, movimiento reducido y colores forzados; no certificación WCAG |
| [environment.css](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/UI-Common/environment.css) | 194 | Identificador explícito ui-env194 y data-env194; PRO verde, BETA ámbar, LAB azul en el punto indicador |

Respetar paletas y logos de cada memoria específica, no utilizar el color de entorno como sustituto del texto. No sustituir colores semánticos de alertas ni reglas de negocio. ETP conserva estructura de portal. Mantener estilos de impresión y componentes propios. El README UI-Common describe etapas inicialmente BETA; CAM-192.2 y 194 promovieron estilos e identificación selectivamente. No inferir el estado actual solo del README histórico.

## 3. Matriz de dependencias verificadas
Lectura de los 15 index.html publicados, sin contar ocurrencias duplicadas. Las referencias externas son relativas a UI-Common; los conteos no equivalen a cobertura visual.

| Consumidor | PRO | BETA | LAB |
| --- | --- | --- | --- |
| ETP | 8 CSS | 8 CSS | environment.css |
| SCSP | 11 CSS | 11 CSS | environment.css |
| EVA | 11 CSS | 11 CSS | environment.css |
| CMIS | 11 CSS | 7 CSS | environment.css |
| GTC | 11 CSS | 11 CSS | environment.css |

ETP excluye sidebar, forms y preferences en ambos entornos. CMIS-BETA no enlaza externamente header, sidebar, buttons ni forms; CMIS-PRO sí. Los HTML fuente y publicados de CMIS coinciden en esa diferencia de referencias; main.tsx importa index.css y este importa Tailwind; vite.config.ts usa base "./". Los estilos específicos/compilados pueden cubrir parte de los componentes no enlazados. No afirmar carencia visual por contar enlaces. **AUD-25:** comprobar paridad de componentes y orden de carga antes de una nueva compilación de CMIS, no añadir CSS indiscriminadamente. El README común afirma incorporación en compilación, pero existen también referencias externas efectivas en ambos HTML. Preservar esta distinción y verificar dist y navegador.

Los cinco LAB cargan LAB-Common/style.css, storage.js, auth.js, graph.js y UI-Common/environment.css. storage.js importa config.js. exchange.js es un validador básico disponible, no se observó import directo en esos HTML. No suponer que toda función disponible se ejecuta. Los componentes compartidos en main afectan potencialmente PRO/BETA/LAB de forma inmediata al desplegar Pages; los estilos compilados requieren además coherencia con fuente. Para ensayos de comunes usar rama/preview aislado, no editar recursos compartidos de main bajo la suposición de que solo afecta BETA.

## 4. LAB-Common: componentes y estado
Ocho archivos incluido README. Versión config 0.1-dev.2, cinco apps, environment lab, project LAB-DEMO-001, storageProvider local y connected false. Rutas ETP-LAB, SCSP-LAB, EVA-LAB, GTC-LAB y CMIS-LAB son bancos experimentales, no clones de negocio. ETP-LAB añade consola tecnológica. GitHub Pages público: exclusivamente ficticios.

| Archivo | Función verificada |
| --- | --- |
| [config.js](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/LAB-Common/config.js) | Configuración congelada, apps admitidas y proveedor local |
| [storage.js](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/LAB-Common/storage.js) | Validación, proveedor inyectable, lectura/escritura, importación, exportación y recuperación |
| [exchange.js](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/LAB-Common/exchange.js) | validateEnvelope: schema, environment, app y array; no validación completa de registros |
| [auth.js](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/LAB-Common/auth.js) | authenticated:false, modo local |
| [graph.js](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/LAB-Common/graph.js) | connected:false |
| [style.css](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/LAB-Common/style.css) | Estilo del laboratorio |
| [storage.test.mjs](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/LAB-Common/storage.test.mjs) | Pruebas Node con Map como almacenamiento inyectado |
| [README.md](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/LAB-Common/README.md) | Arquitectura y fases históricas CAM-160–163; versión 0.1-dev.1 histórica |

El registro CAM-164 acredita evolución a 0.1-dev.2. No hay integración Microsoft 365 configurada. [Diseño CAM-97](../Integracion/Diseno-persistencia-SharePoint-CAM-97.md) y fases CAM-165–169 son propuestas pendientes, no infraestructura real. No conectar tenant ni solicitar permisos por iniciativa propia.

## 5. Persistencia y protección LAB
[DATA_MODEL](../DATA_MODEL.md) contiene el esquema y límites; no duplicar modelos. Las claves ETP-LAB:v1:<APP> y :previous son específicas por aplicación; rutas del mismo origen no constituyen aislamiento de seguridad. validate verifica schema 1, lab, app exacta, hasta 1000 registros, IDs no vacíos únicos de hasta 100 caracteres, texto hasta 200 caracteres y fecha interpretable; devuelve copia normalizada de id/at/text. No equivale a firma ni autenticación.

- read devuelve vacío solo si no existe clave; si existe contenido inválido lanza error. write valida nuevo y anterior antes de almacenar copia anterior y nuevo estado; no sobrescribe intencionadamente un estado previo inválido. Errores de cuota o escrituras parciales requieren pruebas, no afirmar atomicidad.
- append crea UUID/fecha; previewImport admite hasta 1.000.000 caracteres, valida sobre de la misma app y detecta conflictos de ID; applyImport añade solo nuevos registros. Los HTML limitan archivo a 1.000.000 bytes y requieren confirmación. El límite final de 1000 se aplica al escribir; vista previa puede indicar más de 1000 antes de que write rechace. No prometer que toda previsualización se puede guardar.
- restore lee :previous y llama write, que exige validar estado actual. Si actual está corrupto, restore puede fallar aunque anterior sea válido. La recuperación conserva una sola versión anterior y puede intercambiar actual/anterior; no es backup histórico ni recuperación garantizada de corrupción. **AUD-26:** probar recuperación de estado inválido, errores de cuota, límites de fusión y mensajes antes de proponer cambio. No se ha observado pérdida de datos.
- No utilizar validateEnvelope en lugar de validate para persistir. No exportar datos de navegador reales al repositorio ni borrar claves. Copia autorizada y prueba con ficticios antes de cambios de esquema.

## 6. Pruebas y procedimiento de intervención
Workflow histórico [.github/workflows/lab-storage-tests.yml](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/.github/workflows/lab-storage-tests.yml), rama cam-164-lab-storage, dispatch, contents: read, Node 22. Comando existente:
```sh
node --experimental-default-type=module LAB-Common/storage.test.mjs
```
El test comprueba lectura vacía, dos escrituras, aislamiento de claves SCSP/ETP, restauración de un registro, rechazo de entorno, IDs duplicados y app incorrecta. CAM-164 registra CI correcta histórica; no se pudo consultar el listado específico de ejecuciones desde la conexión actual y no se ejecutó el test de nuevo. No acredita pruebas de navegador ni toda la importación.

| Caso | Regresión propuesta, pendiente |
| --- | --- |
| COM-P01 | Matriz de los 15 HTML, referencias CSS y enlaces por entorno; validar dist CMIS y paridad visual |
| COM-P02 | Cabecera, logos, colores, navegación, favoritos y selectores; teclado, zoom, contraste, móvil |
| COM-P03 | Tablas, estados, cuadrantes GTC, diálogos, acciones de datos e impresión sin alterar lógica |
| COM-P04 | Repetir test LAB existente, cinco claves y ausencia de escrituras PRO/BETA con datos ficticios |
| COM-P05 | Importación válida, app/entorno inválidos, duplicados, conflictos, límites y vista previa sin mutación |
| COM-P06 | Recuperación normal, estado actual/anterior inválido, cuota y fallo parcial; conservar copia |
| COM-P07 | Estados desconectados de Entra/Graph; ninguna transmisión de datos a servicios externos |

Antes de intervenir identificar consumidores y dependencias, alcance, CAM y autorización; desarrollar en entorno aislado, comparar diff, validar todos los consumidores afectados y no promover PRO sin autorización. Registrar resultados reales por entorno y versión, actualizar memorias afectadas y referencias globales. Reversión selectiva de CSS/módulos y datos por separado según DEPLOYMENT/SECURITY. No modificar workflows en esta fase.

## 7. Decisiones, incidencias y continuidad
Criterios DEC-004/005/007/015–022/024; CAM-160–164 y CAM-178–190/192.2/194/195. AUD-25: asimetría CSS CMIS; AUD-26: límites de recuperación LAB. AUD-09/11: CI y Pages; T-QA-01: aceptación manual. CAM-196.8 contempla comprobaciones documentales de lectura, no cambios de permisos ni despliegues. Cinco memorias individuales y comunes completadas documentalmente.

**HANDOFF específico:** 15/12/2026, CAM-196.6.6, inventario de 11 CSS, 8 archivos LAB y dependencias de 15 entornos; referencias y pruebas contrastadas estáticamente. Código main 5383cf54 intacto. No nuevas pruebas, compilaciones ni datos privados. Pendiente COM-P01–07, análisis AUD-25/26 y autorización de cambios. Próxima actuación global CAM-196.7: trazabilidad académica, manual CMIS provisional y referencias. Actualizar esta ficha tras intervenciones significativas en comunes y enlazar CAM, commits y pruebas.
