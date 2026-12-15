# ARCHITECTURE — Arquitectura técnica y funcional del ecosistema

**Corte:** 15/12/2026 · CAM-196.4 · [main 5383cf54](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/commit/5383cf54eee7c218f5c4e369cacaf503662b8a8b). Inventario de código, no arquitectura corporativa desplegada ni prueba de ejecución. Versiones vigentes en [STATUS](STATUS.md), decisiones en [DECISIONS](DECISIONS.md), almacenamiento en [DATA_MODEL](DATA_MODEL.md).

## 1. Arquitectura actual

Aplicaciones estáticas publicadas en GitHub Pages, bajo un mismo origen web y rutas separadas. ETP centraliza accesos y documentación, no aloja una base de datos común ni sustituye los otros motores. PRO, BETA y LAB son entornos académicos diferenciados por rutas, código y mecanismos de claves; las rutas por sí solas no son fronteras de seguridad. No se acredita servidor de aplicación, API propia, sincronización entre equipos ni autenticación corporativa.

```mermaid
flowchart TD
  GH[GitHub: código y documentación] --> P[GitHub Pages]
  P --> ETP[ETP: portal y catálogo]
  P --> S[SCSP: seguimiento]
  P --> E[EVA: valoración]
  P --> G[GTC: turnos]
  P --> C[CMIS: medición]
  ETP -->|enlaces| S
  ETP -->|enlaces| E
  ETP -->|enlaces| G
  ETP -->|enlaces| C
  ETP -->|lectura CSV remoto y respaldo| D[Documentación de evolución]
  E -. JSON manual .-> S
  G -. JSON manual .-> S
  C -. JSON manual .-> S
  S -. formato de resultados propuesto .-> C
  P --> LAB[LAB: bancos de prueba locales]
```

Las flechas de intercambio representan formatos y diseño documentado, no una API ni integración extremo a extremo aceptada. Disponibilidad por entorno y validaciones pendientes según sección 4.

## 2. Componentes y fuentes

| Componente | Tecnología y responsabilidad | Fuente contrastada |
| --- | --- | --- |
| ETP | HTML/CSS/JavaScript, catálogo, favoritos, versiones y consulta de documentación; correspondencias y prevalidación en BETA | [PRO](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/ETP/index.html), [BETA](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/ETP-BETA/index.html) |
| SCSP | HTML/CSS/JavaScript, control de proyectos, cronograma, entregables, comités, riesgos, recursos y obligaciones | [PRO](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/SCSP/index.html), [BETA](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/SCSP-BETA/index.html) |
| EVA | HTML/CSS/JavaScript, cartera de procedimientos, valoración técnica/económica, informes y evidencias | [PRO](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/EVA/index.html), [BETA](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/EVA-BETA/index.html) |
| GTC | HTML/CSS/JavaScript, cartera de servicios, cobertura, turnos, guardias, ausencias | [PRO](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/GTC/index.html), [BETA](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/GTC-BETA/index.html) |
| CMIS | React/TypeScript/Vite, mediciones, catálogo, acciones, incumplimientos e informes | [PRO App.tsx](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS-src/src/App.tsx), [BETA App.tsx](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/CMIS-BETA-src/src/App.tsx) |
| UI-Common | CSS compartido de interfaz: cabecera, navegación, botones, tablas, formularios, indicadores, accesibilidad | [README](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/UI-Common/README.md); estilos externos o incorporados en compilación según aplicación |
| LAB-Common | Módulos ES: configuración, almacenamiento local, intercambio, marcadores de autenticación y Graph, pruebas | [config](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/LAB-Common/config.js), [storage](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/LAB-Common/storage.js), [README](https://github.com/cmiguelarias/TFG-Externalizacion-ServiceDesk-UOC/blob/5383cf54eee7c218f5c4e369cacaf503662b8a8b/LAB-Common/README.md) |

CMIS mantiene dos árboles fuente (CMIS-src, CMIS-BETA-src) y salidas estáticas (CMIS, CMIS-BETA). package.json de ambos declara React ^19.0.0, Vite ^8.1.7 y Tailwind ^4.0.0; versiones resueltas en pnpm-lock.yaml, no confundir rangos con versiones instaladas. README técnicos indican Node 22 y pnpm 10.34.3; compilación congelada y revisión de dist antes de publicación. Figma permanece antecedente. No modificar bundle aislado sin garantizar correspondencia fuente/salida. CAM-195 necesita regresión específica (AUD-17).

## 3. Entornos y documentación

- Cada aplicación tiene rutas APP/, APP-BETA/ y APP-LAB/ (ver STATUS). LAB comparte proveedor local, no es réplica funcional completa de PRO/BETA.
- Conservar archivos históricos ETP-2.0/2.1/3.0, EVA-2.0, GTC-2.0, SCSP-5.1/6.0 y ramas de respaldo. No publicar desde una rama histórica por inferencia.
- Código y recursos publicados en main; documentación de evolución en desarrollo-scsp-6.0. No fusionar íntegramente esa rama a main. ETP lee el maestro CSV de esa rama y dispone de instantánea local embebida de respaldo.
- Las rutas de anexos, figuras, tablas, recursos y visor se mantienen. El registro CAM y los documentos de memoria son documentación versionada, no datos operativos.

## 4. Integraciones: alcance real y previsto

| Relación | Evidencia actual | Límite |
| --- | --- | --- |
| ETP → GitHub | Lectura del maestro, navegación documental y respaldo embebido | No escribe en GitHub desde portal; marcas personales locales |
| EVA → SCSP | Código de exportación/preparación del formato etp-eva-summary y validación receptora en SCSP-BETA | No afirmar intercambio aceptado en PRO; CAM-131 reserva intercambio a laboratorio, contrastar exposición efectiva |
| GTC → SCSP | Formato etp-gtc-summary y validadores | No implica cálculo automático de cobertura ni aceptación |
| CMIS → SCSP | etp-cmis-input, código emisor y receptor BETA | Exportación PRO etiquetada beta (AUD-15), no corregir sin validar contrato y receptores |
| SCSP → CMIS | Construcción del formato etp-cmis-results en SCSP; especificación CAM-96 | No se ha acreditado recepción nativa completa en CMIS vigente ni prueba extremo a extremo |
| ETP-BETA → correspondencias | Registro local de IDs y prevalidación manual JSON | No sincroniza datos entre aplicaciones; receptor conserva validaciones |
| LAB → SharePoint/Entra/Graph | Diseño CAM-97 y módulos preparatorios; config.connected=false, authStatus authenticated=false, graphStatus connected=false | No conexión activa ni autorización administrativa acreditada |
| GLPI | Herramienta de referencia del caso académico | No se acredita conexión API ni lectura de datos reales |

La referencia normativa de formatos permanece en [Estándar de intercambio ETP v1](Integracion/Estándar-intercambio-ETP-v1.md). El [diseño SharePoint](Integracion/Diseno-persistencia-SharePoint-CAM-97.md) es propuesta: copia manual revisada, piloto aislado, PKCE y permisos mínimos, concurrencia ETag y recuperación; sujeto a autorización y pruebas. No almacenar credenciales ni datos del servicio en repositorio público.

## 5. Dependencias, mantenimiento y pruebas

Cambios en UI-Common pueden afectar varias aplicaciones y PRO; revisar referencias antes de modificar. Cambios en formato o almacenamiento exigen inventario de emisores/receptores, compatibilidad, copias, validación y reversión. Los procedimientos concretos de publicación y seguridad se documentarán en CAM-196.5; no modificarlos en esta actuación. Las memorias específicas reutilizarán manuales y fuentes. Este inventario no verifica ejecución de cada módulo, exposición efectiva de todas las funciones ni todas las dependencias externas de cada HTML; completar selectivamente por aplicación.

## Complemento CMIS — CAM-196.6.4 (15/12/2026)
La vista PRO de intercambio es informativa y no renderiza Exchange157, a diferencia de BETA; bundle publicado confirma diferencia. AUD-15 refiere código residual y riesgo futuro, no exportación PRO acreditada. Ver [memoria CMIS](Aplicaciones/CMIS/README.md) para fuentes y salidas exactas, catálogo y alcance. No se ha ejecutado nueva compilación.

## Complemento de infraestructura común — CAM-196.6.6 (15/12/2026)
Consultar [memoria UI-Common/LAB-Common](Infraestructura-comun/README.md) para matriz exacta de referencias de los 15 HTML. CMIS PRO enlaza 11 CSS externos y BETA 7; fuentes y salida muestran esa diferencia, sin acreditar defecto visual. Distinguir estilos enlazados y compilados; no modificar comunes sin evaluar todos los consumidores. LAB permanece local.
